import catchAsync from "@/utils/catchAsync";
import { Request, Response } from "express";
import { AuthRequest, forgetPasswordDto, LoginDto, refreshDto, resetPasswordDto } from "../dtos/auth.dto";
import { authService } from "../services/auth.service";
import { tokenService } from "../services/token.service";
import { prisma } from "@/config/database/db";
import { userService } from "@/modules/user/services/user.service";


const login = catchAsync(async (req: Request<{}, {}, LoginDto>, res: Response) => {
    const { email, password } = req.body;
    const user = await authService.login({ email, password }, req);
    const { password: _, ...rest } = user;
    const userWithoutPassword = { ...rest, phone_number: user.phone_number.toString() };
    const roles = user.roleUsers.map((ru) => ru.role.name);
    const { access, refresh, permissions } = await tokenService.generateTokens(user, roles);
    res.status(200).json({ user: userWithoutPassword, tokens: { access, refresh }, permissions });
});

const forgetPassword = catchAsync(async (req: Request<{}, {}, forgetPasswordDto>, res: Response) => {
    const { email } = req.body;
    await authService.forgetPassword({ email }, req);
    res.status(200).json({
        message: " an OTP has been sent",
    });

});


const changePassword = catchAsync(async (req: AuthRequest, res: Response) => {
    const { current_password, new_password } = req.body;
    if (!req.user?.id) {
        throw new Error("User not authenticated");
    }
    await authService.changePassword(current_password, new_password, req.user.id,);
    res.status(200).json({ message: "Password changed successfully" })
});

const resetPassword = catchAsync(async (req: Request<{}, {}, resetPasswordDto>, res: Response) => {
    const { email, otp, password } = req.body;
    await authService.resetPassword(email, otp, password);
    res.status(201).json({ message: "Password reset successful" })
});

const refreshToken = catchAsync(async (req: AuthRequest, res: Response) => {
    const { refreshToken } = req.body;
  
    const data = await authService.refreshAuthToken({ refreshToken });
  
    const { password, ...rest } = data.user;
    const userWithoutPassword = {...rest,phone_number: data.user.phone_number.toString(),};
  
    res.status(200).json({user: userWithoutPassword,tokens: data.tokens,permissions: data.permissions});
  });

const logout = catchAsync(async (req: AuthRequest, res: Response) => {
    await prisma.token.updateMany({
        where: {
            token: req.token,
        },
        data: {
            blacklisted: true,
        },
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
});



export const authController = {
    login,
    refreshToken,
    logout,
    forgetPassword,
    resetPassword,
    changePassword
};
