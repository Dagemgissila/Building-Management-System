import aj from "@/config/arcjet";
import { AuthRequest } from "@/modules/auth/dtos/auth.dto";
import { ArcjetNodeRequest, slidingWindow } from "@arcjet/node";
import { Response, NextFunction } from "express";

export const securityMiddleware = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        let limit = 60;
        let message = " request limit exceeded (60 per minute)";
        const client = aj.withRule(
            slidingWindow({
                mode: "LIVE",
                interval: '1m',
                max: limit
            })
        )
        const arcjetRequest: ArcjetNodeRequest = {
            headers: req.headers,
            method: req.method,
            url: req.url || req.originalUrl,
            socket: { remoteAddress: req.socket.remoteAddress ?? req.ip ?? "0.0.0.0" }

        }

        const decision = await client.protect(arcjetRequest);
        if (decision.isDenied() && decision.reason.isBot()) {
            return res.status(403).json({ error: "Forbidden", message: "Automated request are not allowed" })
        }
        if (decision.isDenied() && decision.reason.isShield()) {
            return res.status(403).json({ error: "Forbidden", message: "Request Block by security policy" })
        } if (decision.isDenied() && decision.reason.isRateLimit()) {
            return res.status(429).json({ error: "Too many requests", message })
        }
        next();
    } catch (e) {
        console.error("Security middleware error:", e);
        res.status(500).json({
            success: false,
            message: "Something went wrong with security middleware",
            data: null,
        });
    }
};
