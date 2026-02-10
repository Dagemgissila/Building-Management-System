import dayjs from "dayjs";
import jwt from "jsonwebtoken";
import { env } from "@/environments/env";
import { TokenType } from "@/generated/prisma/client";
import { prisma } from "@/config/database/db";
import ApiError from "@/utils/apiError";
import { TokenPayload } from "../dtos/auth.dto";
import { userService } from "@/modules/user/services/user.service";
const getJwtSecret = (tokenType: TokenType): string => {
    return tokenType === TokenType.ACCESS_TOKEN
        ? env.jwt.accessSecret
        : env.jwt.refreshSecret;
};



export const generateToken = (userId: number, expires: dayjs.Dayjs, tokenType: TokenType, permissions?: string[], role?: string[]): string => {
    const payload: TokenPayload = {
        id: userId,
        iat: dayjs().unix(),
        exp: expires.unix(),
        tokenType,
        permissions,
        role
    };

    return jwt.sign(payload, getJwtSecret(tokenType));
};


export const generateTokens = async (user: { id: number }, roles?: string[]) => {
    const accessExpires = dayjs().add(env.jwt.accessExpirationMinutes, "minutes");
    const refreshExpires = dayjs().add(env.jwt.refreshExpirationDays, "days");
    const permissions = await userService.getUserPermissions(user.id);
    const accessToken = generateToken(user.id, accessExpires, TokenType.ACCESS_TOKEN, permissions, roles);
    const refreshToken = generateToken(user.id, refreshExpires, TokenType.REFRESH_TOKEN, permissions, roles);

    // Save tokens in DB
    await prisma.token.createMany({
        data: [
            {
                token: accessToken,
                userId: user.id,
                expires: accessExpires.toDate(),
                tokenType: TokenType.ACCESS_TOKEN,
                blacklisted: false,
            },
            {
                token: refreshToken,
                userId: user.id,
                expires: refreshExpires.toDate(),
                tokenType: TokenType.REFRESH_TOKEN,
                blacklisted: false,
            },
        ],
    });

    return {
        access: { token: accessToken, expires: accessExpires.toDate() },
        refresh: { token: refreshToken, expires: refreshExpires.toDate() },
        permissions
    };
};


const verifyToken = async (token: string, tokenType: TokenType) => {
    let payload: TokenPayload;

    try {
        payload = jwt.verify(token,
            getJwtSecret(tokenType)
        ) as TokenPayload;
    } catch {
        throw new ApiError(401, "Invalid or expired token");
    }

    if (payload.tokenType !== tokenType) {
        throw new ApiError(401, "Invalid token type");
    }

    const tokenRecord = await prisma.token.findFirst({
        where: {
            token,
            userId: payload.id,
            tokenType,
            blacklisted: false,
        },
    });

    if (!tokenRecord) {
        throw new ApiError(401, "Invalid token");
    }

    return payload; // 👈 return ONLY payload

};


export const tokenService = {
    generateTokens,
    generateToken,
    verifyToken,
};
