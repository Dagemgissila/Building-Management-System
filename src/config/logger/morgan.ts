import morgan from "morgan";
import { Request, Response } from "express";
import logger from "./logger";
import { env } from "@/environments/env";
/**
 * Custom token for error message
 */
morgan.token("message", (_req: Request, res: Response) => {
    return res.locals.errorMessage || "";
});

/**
 * Show IP only in production
 */
const getIPFormat = (): string =>
    env.nodeEnv === "production" ? ":remote-addr - " : "";

/**
 * SUCCESS REQUESTS (2xx, 3xx)
 */
export const successHandler = morgan(
    `${getIPFormat()}:method :url :status :response-time ms :user-agent`,
    {
        skip: (_req: Request, res: Response) => res.statusCode >= 400,
        stream: {
            write: (message: string) => {
                logger.info(message.trim());
            },
        },
    }
);

/**
 * ERROR REQUESTS (4xx, 5xx)
 */
export const errorHandler = morgan(
    `${getIPFormat()}:method :url :status :response-time ms :user-agent - error: :message`,
    {
        skip: (_req: Request, res: Response) => res.statusCode < 400,
        stream: {
            write: (message: string) => {
                logger.error(message.trim());
            },
        },
    }
);
