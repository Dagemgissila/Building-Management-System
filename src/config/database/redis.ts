import { env } from "@/environments/env";
import Redis from "ioredis";

const redis = new Redis({
    host: "127.0.0.1",
    port: env.redis.port,
});

export default redis;
