import "dotenv/config";
import { envSchema } from "../validations/env.validation";
import { ZodError } from "zod";

let parsed;

try {
    parsed = envSchema.parse(process.env);
} catch (error) {
    if (error instanceof ZodError) {
        console.error("❌ Environment validation failed:");
        console.error(error.format());
    } else {
        console.error(error);
    }
    process.exit(1);
}

export const env = {
    nodeEnv: parsed.NODE_ENV,
    port: parsed.PORT,

    database: {
        url: parsed.DATABASE_URL,
    },
    arcjet: {
        key: parsed.ARCJET_KEY,
        env: parsed.ARCJET_ENV
    },
    redis: {
        host: parsed.REDIS_HOST,
        port: parsed.REDIS_PORT
    },

    jwt: {
        accessSecret: parsed.JWT_ACCESS_SECRET,
        refreshSecret: parsed.JWT_REFRESH_SECRET,
        accessExpirationMinutes: parsed.JWT_ACCESS_EXPIRATION_MINUTES,
        refreshExpirationDays: parsed.JWT_REFRESH_EXPIRATION_DAYS,
    },

    cloudinary: {
        cloudName: parsed.CLOUDINARY_CLOUD_NAME,
        apiKey: parsed.CLOUDINARY_API_KEY,
        apiSecret: parsed.CLOUDINARY_API_SECRET,
    },
    email: {
        host: parsed.MAIL_HOST,
        port: parsed.MAIL_PORT,
        user: parsed.MAIL_USER,
        password: parsed.MAIL_PASSWORD
    }
};
