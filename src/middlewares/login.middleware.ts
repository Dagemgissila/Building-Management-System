import redis from "@/config/database/redis";
import { getFingerprint } from "@/utils/utils";
import { Request, Response, NextFunction } from "express";
import { formatWaitTime } from "@/utils/utils";

const ATTEMPTS_PER_STAGE = 5;
const BASE_TIMES = [300, 600, 1200, 3600, 7200, 14400, 28800, 86400]; // 5m → 10m → 20m → 1h → 2h → 4h → 8h → 24h
const MAX_JITTER = 600; // max additional random seconds (~10 minutes) – larger for longer blocks to keep timing unpredictable
const BUFFER_SECONDS = 1800; // 30 minute buffer (increased for very long blocks)



export async function loginRateLimiter(req: Request, res: Response, next: NextFunction) {
    const fingerprint = getFingerprint(req);
    const key = `login:${fingerprint}`;

    const data = await redis.hgetall(key);

    let count = parseInt(data.count || "0");
    let stage = parseInt(data.stage || "0");
    let blockedUntil = parseInt(data.blockedUntil || "0");

    const now = Date.now();

    console.log("📊 Current State:", { count, stage, blockedUntil });

    // ⛔ If currently blocked
    if (blockedUntil > now) {
        const secondsLeft = Math.ceil((blockedUntil - now) / 1000);
        console.log("⛔ BLOCKED:", secondsLeft, "seconds left");

        await redis.expire(key, secondsLeft + BUFFER_SECONDS);

        return res.status(429).json({
            message: `Too many attempts. Try again in ${formatWaitTime(secondsLeft)}.`,
        });
    }

    // ✅ Increase attempt count
    count++;

    console.log("⚙️ Attempt:", count, "/", ATTEMPTS_PER_STAGE);

    let waitTime: number | null = null;

    // ❌ If exceeded attempts for current stage
    if (count > ATTEMPTS_PER_STAGE) {
        const blockIndex = Math.min(stage, BASE_TIMES.length - 1);
        let baseTime = BASE_TIMES[blockIndex];

        // Random jitter to prevent precise timing attacks
        const jitter = Math.floor(Math.random() * (MAX_JITTER + 1));
        waitTime = baseTime + jitter;

        blockedUntil = now + waitTime * 1000;

        count = 0; // fresh attempts after waiting
        stage++;   // escalate

        console.log("🚨 Stage Increased:", stage);
        console.log("⏳ Wait Time (with jitter):", waitTime, "seconds (base:", baseTime, "+ jitter:", jitter, ")");

        await redis.hmset(key, {
            count,
            stage,
            blockedUntil,
        });

        await redis.expire(key, waitTime + BUFFER_SECONDS);
    } else {
        await redis.hmset(key, {
            count,
            stage,
            blockedUntil: 0,
        });

        const currentBase = BASE_TIMES[Math.min(stage, BASE_TIMES.length - 1)] || 300;
        const ttl = currentBase;
        await redis.expire(key, ttl);

        console.log("✅ Updated State:", { count, stage, ttl });
    }

    if (waitTime !== null) {
        return res.status(429).json({
            message: `Too many attempts. Try again in ${formatWaitTime(waitTime)}.`,
        });
    }

    next();
}