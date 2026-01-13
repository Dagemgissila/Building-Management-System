import { Request, Response, NextFunction } from "express";
import { env } from "@/environments/env";
import ApiError from "@/utils/apiError";

const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    let statusCode = 500;
    let message = "Internal Server Error";

    if (err instanceof ApiError) {
        statusCode = err.statusCode;
        message = err.message;
    }
    res.locals.errorMessage = message;

    const response = {
        success: false,
        status: statusCode,
        message,
        ...(env.nodeEnv === "development" && { stack: err.stack }),
    };

    res.status(statusCode).json(response);
};

export default errorHandler;
