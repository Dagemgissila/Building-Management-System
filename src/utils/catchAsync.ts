import { Request, Response, NextFunction } from "express";

/**
 * catchAsync is a helper to wrap async route handlers
 * so you don't need to manually write try/catch in every controller.
 */
const catchAsync = <
    P = {},       // Type for req.params
    ResBody = any, // Type for res.json body
    ReqBody = any, // Type for req.body
    ReqQuery = {}  // Type for req.query
>(
    fn: (
        req: Request<P, ResBody, ReqBody, ReqQuery>,
        res: Response<ResBody>,
        next: NextFunction
    ) => Promise<any>
) => {
    return (
        req: Request<P, ResBody, ReqBody, ReqQuery>,
        res: Response<ResBody>,
        next: NextFunction
    ) => {
        // Call the async function and catch any error
        fn(req, res, next).catch(next);
    };
};

export default catchAsync;



// type AsyncController = (
//     req: Request,
//     res: Response,
//     next: NextFunction
// ) => Promise<any>;

// const catchAsync = (fn: AsyncController) => (req: Request, res: Response, next: NextFunction) => {
//     fn(req, res, next).catch(next);
// };

// export default catchAsync;
