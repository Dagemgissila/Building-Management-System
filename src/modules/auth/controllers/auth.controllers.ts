import catchAsync from "@/utils/catchAsync";
import { Request, Response } from "express";
import { AuthRequest, LoginDto, refreshDto } from "../dtos/auth.dto";
import { authService } from "../services/auth.service";
import { tokenService } from "../services/token.service";
import { prisma } from "@/config/database/db";

const login = catchAsync(async (req: Request<{}, {}, LoginDto>, res: Response) => {
    const { email, password } = req.body;
    const user = await authService.login({ email, password });
    const { password: _, ...rest } = user;
    const userWithoutPassword = { ...rest, phone_number: user.phone_number.toString() };
    const { access, refresh, permissions } = await tokenService.generateTokens(user);
    res.status(200).json({ user: userWithoutPassword, tokens: { access, refresh }, permissions });
});

const refreshToken = catchAsync(async (req: Request<{}, {}, refreshDto>, res: Response) => {
    const { refreshToken } = req.body;
    const tokens = await authService.refreshAuthToken({ refreshToken })
    res.status(200).json({ tokens })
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
    logout
};
