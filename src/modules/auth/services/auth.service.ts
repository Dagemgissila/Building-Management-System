import ApiError from "@/utils/apiError";
import { LoginDto, forgetPasswordDto } from "../dtos/auth.dto";
import { prisma } from "@/config/database/db";
import bcrypt from "bcryptjs";
import { refreshDto } from "../dtos/auth.dto";
import { tokenService } from "./token.service";
import { userService } from "../../user/services/user.service";
import { PASSWORD_RESET_OTP_EXPIRES_IN_MS } from "@/constants/auth.constants";
import crypto from "crypto";
import { Request } from "express";
import { sendEmail } from "@/utils/mailer";
import { TokenType } from "@/generated/prisma/client";
const login = async ({ email, password }: LoginDto, req: Request<{}, {}, LoginDto>) => {
    const user = await userService.getUserByEmail(email);
    if (!user) {
        throw new ApiError(401, "Invalid email or password");
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid email or password");
    }


    return user;
};

const forgetPassword = async ({ email }: forgetPasswordDto, req: Request) => {
    const user = await userService.getUserByEmail(email);
    if (!user) {
        throw new ApiError(401, "Invalid email address");
    }
    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    // Hash OTP before saving
    const otpHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + PASSWORD_RESET_OTP_EXPIRES_IN_MS);
    await prisma.passwordReset.deleteMany({
        where: {
            userId: user.id,
            usedAt: null
        }
    });

    await prisma.passwordReset.create({
        data: {
            userId: user.id,
            otpHash,
            expiresAt,
            ipAddress: req.ip,
            userAgent: req.headers["user-agent"],
        },
    });
    await sendEmail({
        to: user.email,
        subject: "Your Password Reset OTP",
        html: `
          <p>Your password reset OTP is:</p>
          <h2>${otp}</h2>
          <p>This OTP expires in ${PASSWORD_RESET_OTP_EXPIRES_IN_MS / 60000} minutes</p>
        `,
    });
};

const changePassword = async (current_password: string, new_password: string, id: number) => {
    const user = await userService.getUserById(id);
    if (!user) {
        throw new ApiError(401, "user not found");
    }
    const isMatch = await bcrypt.compare(current_password, user.password);
    if (!isMatch) {
        throw new ApiError(400, "Current password is incorrect");
    }
    const hashedPassword = await bcrypt.hash(new_password, 12);
    await prisma.user.update({
        where: { id: user.id },
        data: {
            password: hashedPassword
        }
    });
}

const resetPassword = async (email: string, otp: string, password: string) => {
    const user = await userService.getUserByEmail(email);
    if (!user) {
        throw new ApiError(401, "Invalid email address");
    }
    const resetRecord = await prisma.passwordReset.findFirst({
        where: {
            userId: user.id,
            usedAt: null,
            expiresAt: { gt: new Date() }
        },
        orderBy: { createdAt: 'desc' }
    })
    if (!resetRecord) {
        throw new ApiError(400, "OTP expired or invalid");
    }
    const isValidOtp = await bcrypt.compare(otp, resetRecord.otpHash);

    if (!isValidOtp) {
        throw new ApiError(400, "Invalid OTP");
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    await prisma.$transaction([
        prisma.user.update({
            where: { id: user.id },
            data: { password: hashedPassword }
        }),
        prisma.passwordReset.update({
            where: { id: resetRecord.id },
            data: { usedAt: new Date() }
        })
    ])
    await sendEmail({
        to: user.email,
        subject: "Your Password Has Been Reset",
        html: `
      <p>Hello ${user.full_name},</p>
      <p>Your password has been successfully updated.</p>
      <p>If you did not perform this action, please contact support immediately.</p>
    `,
    });

}


const refreshAuthToken = async ({ refreshToken }: refreshDto) => {

    const payload = await tokenService.verifyToken(
        refreshToken,
        TokenType.REFRESH_TOKEN
    );

    const user = await userService.getUserById(payload.id);
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Invalidate old refresh token
    await prisma.token.updateMany({
        where: {
            token: refreshToken,
            userId: payload.id,
            tokenType: TokenType.REFRESH_TOKEN,
            blacklisted: false,
        },
        data: {
            blacklisted: true,
        },
    });

    const {access,refresh,permissions}=await tokenService.generateTokens({ id: user.id }, payload.role);

    return {
        user,
        tokens: { access, refresh },
        permissions,
      };
    
};



export const authService = {
    login,
    refreshAuthToken,
    forgetPassword,
    resetPassword,
    changePassword
};
