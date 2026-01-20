import catchAsync from "@/utils/catchAsync";
import { Request, Response, NextFunction } from "express";

const getSpace = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

})
const getSpaces = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

});


const updateSpace = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

})

const deleteSpace = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

})

export const SpaceController = {
    getSpaces,
    deleteSpace,
    updateSpace,
    getSpace
}