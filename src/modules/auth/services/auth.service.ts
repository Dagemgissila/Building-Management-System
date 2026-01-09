import ApiError from "@/utils/apiError";
import { LoginDto } from "../dtos/auth.dto";
import { prisma } from "@/config/database/db";
import bcrypt from "bcryptjs"; // assuming passwords are hashed
import { refreshDto } from "../dtos/auth.dto";
import { tokenService } from "./token.service";
import { TokenType } from "@/generated/prisma/enums";
import { userService } from "../user/services/user.service";

const login = async ({ email, password }: LoginDto) => {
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

    return tokenService.generateTokens({ id: user.id });
};



export const authService = {
    login,
    refreshAuthToken
};
