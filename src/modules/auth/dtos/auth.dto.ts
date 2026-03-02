import { Request } from "express";
import { TokenType } from "@/generated/prisma/client";

import z from "zod";

export const loginSchema = z.object({
    email: z.email({ message: "Invalid email address" }).max(25),
    password: z.string("password should be string").min(1, { message: "Password Field is Required" }).max(25)
})

export const forgetPasswordSchema = z.object({
    email: z.email({ message: "Invalid email address" }).max(25),
});

export const changePasswordSchema = z
    .object({
        current_password: z.string("current password field required").nonempty("Current password field is required"),
        new_password: z.string("new password field is required").min(8, { message: "New password must be at least 8 characters" }),
        confirm_password: z.string().min(8, { message: "Confirm password must be at least 8 characters" }),
    })
    .refine((data) => data.new_password === data.confirm_password, {
        message: "Passwords do not match",
        path: ["confirm_password"],
    });


export const tokenSchema = z.object({
    refreshToken: z.string("refresh token is required"),
});

export const resetPasswordSchema = z.object({
    email: z.string().email(),
    otp: z.string().length(6),
    password: z.string().min(8),
    confirm_password: z.string().min(8),
}).refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
});

export interface TokenPayload {
    id: number;
    iat: number;
    exp: number;
    tokenType: TokenType;
    permissions?: string[];
    role?: string[];
}


export interface AuthRequest extends Request {
    user?: {
        id: number;
    };
    permissions?: string[];
    token?: string;
    role?: string[];
}


export type LoginDto = z.infer<typeof loginSchema>;
export type refreshDto = z.infer<typeof tokenSchema>;
export type forgetPasswordDto = z.infer<typeof forgetPasswordSchema>;
export type resetPasswordDto = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordDto = z.infer<typeof changePasswordSchema>;

