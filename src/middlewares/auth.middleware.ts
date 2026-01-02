import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "@/environments/env";

export interface AuthRequest extends Request {
    user?: JwtPayload | string;
}

// declare global {
//     namespace Express {
//         interface Request {
//             user?: {
//                 id: number;
//                 permissions?: string[]; // Adjust based on your User model (e.g., role: string if using roles)
//             };
//         }
//     }
// }

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
        }

        const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
        }
        const decoded = jwt.verify(token, env.jwt.accessSecret);

        req.user = decoded;
        next();
    } catch (err: any) {
        return res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
    }
};



/**
 * Permission checker middleware factory
 * Usage: requirePermissions('create_post', 'edit_post') → must have ALL
 */
// export const requirePermissions = (...requiredPermissions: string[]) => {
//     return (req: Request, res: Response, next: NextFunction) => {
//         if (!req.user) {
//             return res.status(401).json({ message: "Unauthorized" });
//         }

//         if (!req.user.permissions) {
//             return res.status(403).json({ message: "Forbidden: No permissions assigned" });
//         }

//         const hasAllPermissions = requiredPermissions.every((perm) =>
//             req.user!.permissions!.includes(perm)
//         );

//         if (!hasAllPermissions) {
//             return res.status(403).json({ message: "Insufficient permissions" });
//         }

//         next();
//     };
// };

// /**
//  * Alternative: Require ANY of the permissions
//  */
// export const requireAnyPermission = (...allowedPermissions: string[]) => {
//     return (req: Request, res: Response, next: NextFunction) => {
//         if (!req.user || !req.user.permissions) {
//             return res.status(403).json({ message: "Forbidden" });
//         }

//         const hasPermission = allowedPermissions.some((perm) =>
//             req.user!.permissions!.includes(perm)
//         );

//         if (!hasPermission) {
//             return res.status(403).json({ message: "Insufficient permissions" });
//         }

//         next();
//     };
// };