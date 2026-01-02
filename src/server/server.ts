import { env } from "@/environments/env"
import app from "./app";
import http, { Server } from "http";

const httpServer: Server = http.createServer(app);

const startServer = async () => {
    try {
        const server: Server = httpServer.listen(env.port, () => {
            console.log(`🚀 App running at http://localhost:${env.port}`);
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
            console.error("Unexpected error:", error);
            exitHandler();
        };

        process.on("uncaughtException", unExpectedErrorHandler);
        process.on("unhandledRejection", unExpectedErrorHandler);
        process.on("SIGTERM", () => {
            if (server) {
                server.close(() => {
                    console.log("SIGTERM received, server closed");
                });
            }
        });

    } catch (error: any) {
        console.error("❌ Failed to start the server:", error.message);
        process.exit(1);
    }
};

startServer();
