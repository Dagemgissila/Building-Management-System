import { Request, Response, NextFunction } from "express";
import { env } from "@/environments/env";
import ApiError from "@/utils/apiError";

const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    let statusCode = 500;
    let message = "Internal Server Error";
    let errors=undefined;

    if (err instanceof ApiError) {
        statusCode = err.statusCode;
        message = err.message;
        errors=err.errors;
    }
    res.locals.errorMessage = message;

    const response = {
        success: false,
        status: statusCode,
        message,
        ...(errors && { errors }),
        ...(env.nodeEnv === "development" && { stack: err.stack }),
    };

    res.status(statusCode).json(response);
};

export default errorHandler;
