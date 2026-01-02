import dayjs from "dayjs";
import jwt from "jsonwebtoken";
import { env } from "@/environments/env";
import { TokenType } from "@/generated/prisma/enums";
import { prisma } from "@/config/database/db";
import ApiError from "@/utils/apiError";

interface TokenPayload {
    id: number;
    iat: number;
    exp: number;
    tokenType: TokenType;
}

const getJwtSecret = (tokenType: TokenType): string => {
    return tokenType === TokenType.ACCESS_TOKEN
        ? env.jwt.accessSecret
        : env.jwt.refreshSecret;
};

export const generateToken = (userId: number, expires: dayjs.Dayjs, tokenType: TokenType): string => {
    const payload: TokenPayload = {
        id: userId,
        iat: dayjs().unix(),
        exp: expires.unix(),
        tokenType,
    };

    return jwt.sign(payload, getJwtSecret(tokenType));
};


export const generateTokens = async (user: { id: number }) => {
    const accessExpires = dayjs().add(env.jwt.accessExpirationMinutes, "minutes");
    const refreshExpires = dayjs().add(env.jwt.refreshExpirationDays, "days");

    const accessToken = generateToken(user.id, accessExpires, TokenType.ACCESS_TOKEN);
    const refreshToken = generateToken(user.id, refreshExpires, TokenType.REFRESH_TOKEN);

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

    // 🔒 Important: token type mismatch protection
    if (payload.tokenType !== tokenType) {
        throw new ApiError(401, "Invalid token type");
    }

    const tokenInDb = await prisma.token.findFirst({
        where: {
            token,
            userId: payload.id,
            tokenType,
            blacklisted: false,
        },
    });

    if (!tokenInDb) {
        throw new ApiError(404, "Invalid token");
    }

    return { userId: tokenInDb.userId, payload };
};


export const tokenService = {
    generateTokens,
    generateToken,
    verifyToken,
};