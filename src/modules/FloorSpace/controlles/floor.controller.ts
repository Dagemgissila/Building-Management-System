import catchAsync from "@/utils/catchAsync";
import { NextFunction, Request, Response } from "express";
const createFloor = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

});

const getFloor = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

});

const getFloors = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

});

const updateFloor = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

});

const deleteFloor = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

});

export const floorSpaceController = {
    createFloor,
    getFloor,
    getFloors,
    updateFloor,
    deleteFloor
}