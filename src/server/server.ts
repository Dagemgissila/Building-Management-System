import app from "./app";
import http, { Server } from "http";
import logger from "@/config/logger/logger";
import { prisma } from "@/config/database/db";
import { env } from "@/environments/env";
const httpServer: Server = http.createServer(app);

const startServer = async () => {
    try {
        const server: Server = httpServer.listen(env.port, () => {
            logger.info(`🚀 App running at http://localhost:${env.port}`);
        });

        const exitHandler = () => {
            if (server) {
                server.close(() => {
                    process.exit(1);
                });
            } else {
                process.exit(1);
            }
        };

        const unExpectedErrorHandler = (error: unknown) => {
            logger.error("Unexpected error:", error);
            exitHandler();
        };

        process.on("uncaughtException", unExpectedErrorHandler);
        process.on("unhandledRejection", unExpectedErrorHandler);
        process.on("SIGTERM", async () => {
            await prisma.$disconnect();
            if (server) {
                server.close(() => {
                    logger.info("SIGTERM received, server closed");
                });
            }
        });

    } catch (error: any) {
        logger.error("❌ Failed to start the server:", error.message);
        process.exit(1);
    }
};

startServer();
