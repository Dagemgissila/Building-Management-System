import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import path from "path";

const logFormat = winston.format.printf(
    ({ level, message, timestamp, stack }) =>
        `${timestamp} : ${level} : ${stack ?? message}`
);

const logsDir = path.join(process.cwd(), "logs"); // project root

// Access logs (daily)
const accessTransport = new DailyRotateFile({
    filename: path.join(logsDir, "access", "access-%DATE%.log"),
    datePattern: "YYYY-MM-DD",
    zippedArchive: true,
    maxSize: "20m",
    maxFiles: "14d",
    level: "info",
});

// Error logs (daily)
const errorTransport = new DailyRotateFile({
    filename: path.join(logsDir, "error", "error-%DATE%.log"),
    datePattern: "YYYY-MM-DD",
    zippedArchive: true,
    maxSize: "20m",
    maxFiles: "30d",
    level: "error",
});

const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.timestamp(),
        logFormat
    ),
    transports: [
        new winston.transports.Console(),
        accessTransport,
        errorTransport,
    ],
});

export default logger;
