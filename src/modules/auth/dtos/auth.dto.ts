import { TokenType } from "@/generated/prisma/enums";
import { Request } from "express";
import z from "zod";

export const loginSchema = z.object({
    email: z.email({ message: "Invalid email address" }).max(25),
    password: z.string("password should be string").min(1, { message: "Password Field is Required" }).max(25)
})

export const tokenSchema = z.object({
    refreshToken: z.string("refresh token is required")
});


export interface TokenPayload {
    id: number;
    iat: number;
    exp: number;
    tokenType: TokenType;
    permissions?: string[];
}


export interface AuthRequest extends Request {
    user?: {
        id: number;
    };
    permissions?: string[];
    token?: string;
}


export type LoginDto = z.infer<typeof loginSchema>;
export type refreshDto = z.infer<typeof tokenSchema>;