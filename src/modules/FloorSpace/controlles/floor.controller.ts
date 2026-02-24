import catchAsync from "@/utils/catchAsync";
import { Request, Response, NextFunction } from "express";
import { FloorDto, UpdateFloorDto } from "../dtos/floorSpace.dto";
import { floorService } from "../services/floor.services";

const createFloor = catchAsync(
    async (req: Request<{}, {}, FloorDto>, res: Response, next: NextFunction) => {
        const floor = await floorService.create(req.body);

        res.status(201).json({
            success: true,
            message: "Floor created successfully",
            data: floor,
        });
    }
);

const getFloorById = catchAsync(
    async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const floorId = Number(req.params.id);
        const floor = await floorService.findById(floorId);

        res.status(200).json({
            success: true,
            message: "Floor fetched successfully",
            data: floor,
        });
    }
);

const getFloors = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const floors = await floorService.findAll(req.query);

        res.status(200).json({
            success: true,
            message: "Floors fetched successfully",
            ...floors,
        });
    }
);

const updateFloor = catchAsync(
    async (
        req: Request<{ id: string }, {}, UpdateFloorDto>,
        res: Response,
        next: NextFunction
    ) => {
        const floorId = Number(req.params.id);
        const floor = await floorService.update(floorId, req.body);

        res.status(200).json({
            success: true,
            message: "Floor updated successfully",
            data: floor,
        });
    }
);

const deleteFloor = catchAsync(
    async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const floorId = Number(req.params.id);
        await floorService.remove(floorId);

        res.status(200).json({
            success: true,
            message: "Floor deleted successfully",
            data: null,
        });
    }
);

export const floorController = {
    createFloor,
    getFloorById,
    getFloors,
    updateFloor,
    deleteFloor,
};
