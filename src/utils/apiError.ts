class ApiError extends Error {
    statusCode: number;
    isOperational: boolean;
    errors?: { field: string; message: string }[];

    constructor(statusCode: number, message: string,errors?: { field: string; message: string }[], isOperational = true, stack = '') {
        super(message);
        if (stack) {
            this.stack = stack;
        } else {
            Error.captureStackTrace(this, this.constructor);
        }
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.errors=errors;
    }
}

export default ApiError;
