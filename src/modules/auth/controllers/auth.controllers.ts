import catchAsync from "@/utils/catchAsync";
import { Request, Response } from "express";
import { LoginDto } from "../dtos/auth.dto";
import { authService } from "../services/auth.service";
import { tokenService } from "../services/token.service";

const login = catchAsync(async (req: Request<{}, {}, LoginDto>, res: Response) => {
    const { email, password } = req.body;
    const user = await authService.login({ email, password });
    const { password: _, ...rest } = user;
    const userWithoutPassword = { ...rest, phone_number: user.phone_number.toString() };
    const tokens = await tokenService.generateTokens(user);
    res.status(200).json({ user: userWithoutPassword, tokens });
});

export const authController = {
    login,
};
