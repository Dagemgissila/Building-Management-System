import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "@/environments/env";
import { authService } from "@/modules/auth/services/auth.service";
import { tokenService } from "@/modules/auth/services/token.service";
import { TokenType } from "@/generated/prisma/enums";
import { AuthRequest } from "@/modules/auth/dtos/auth.dto";
import ApiError from "@/utils/apiError";

type PermissionMode = "ALL" | "ANY";

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: No token provided",
            });
        }

        const token = authHeader.split(" ")[1];

        const payload = await tokenService.verifyToken(
            token,
            TokenType.ACCESS_TOKEN
        );

        req.user = {
            id: payload.id,
        };

        req.permissions = payload.permissions;
        req.token = token;

        next();
    } catch (error: any) {
        return res.status(401).json({
            success: false,
            message: error.message || "Unauthorized: Invalid token",
        });
    }
};



export const requirePermissions = (permissions: string[], mode: PermissionMode = "ALL") =>
    (req: AuthRequest, _: Response, next: NextFunction) => {
        if (!req.user) {
            throw new ApiError(401, "Unauthorized");
        }
        if (!req.permissions || req.permissions.length === 0) {
            throw new ApiError(403, "No permissions assigned");
        }

        const hasPermission =
            mode === "ALL"
                ? permissions.every(p => req.permissions?.includes(p))
                : permissions.some(p => req.permissions?.includes(p));

        if (!hasPermission) {
            throw new ApiError(403, `Forbidden: Requires ${mode} of [${permissions.join(", ")}]`
            );
        }

        next();
    };


