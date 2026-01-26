import crypto from "crypto";
import { Request } from "express";

export function getFingerprint(req: Request) {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const userAgent = req.headers["user-agent"] || "unknown";

    return crypto
        .createHash("sha256")
        .update(ip + userAgent)
        .digest("hex");
}


export const formatWaitTime = (seconds: number): string => {
    if (seconds < 60) return `${seconds} second${seconds !== 1 ? "s" : ""}`;

    if (seconds < 3600) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        let msg = `${minutes} minute${minutes !== 1 ? "s" : ""}`;
        if (secs > 0) msg += ` ${secs} second${secs !== 1 ? "s" : ""}`;
        return msg;
    }

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    let msg = `${hours} hour${hours !== 1 ? "s" : ""}`;
    if (minutes > 0) msg += ` ${minutes} minute${minutes !== 1 ? "s" : ""}`;
    return msg;
};