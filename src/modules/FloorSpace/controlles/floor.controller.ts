import catchAsync from "@/utils/catchAsync";
import { Request, Response } from "express";
import { FloorDto, UpdateFloorDto } from "../dtos/floorSpace.dto";
import { floorService } from "../services/floor.services";

const createFloor = catchAsync(
    async (req: Request<{}, {}, FloorDto>, res: Response) => {
        const floor = await floorService.create(req.body);
        res.status(201).json({
            message: "Floor created successfully",
            data: floor,
        });
    }
);

const getFloorById = catchAsync(
    async (req: Request<{ id: string }>, res: Response) => {
        const floor = await floorService.findById(Number(req.params.id));
        res.status(200).json({ data: floor });
    }
);

const getFloors = catchAsync(async (_req: Request, res: Response) => {
    const floors = await floorService.findAll();
    res.status(200).json({ data: floors });
});

const updateFloor = catchAsync(
    async (
        req: Request<{ id: string }, {}, UpdateFloorDto>,
        res: Response
    ) => {
        const floor = await floorService.update(
            Number(req.params.id),
            req.body
        );
        res.status(200).json({
            message: "Floor updated successfully",
            data: floor,
        });
    }
);

const deleteFloor = catchAsync(
    async (req: Request<{ id: string }>, res: Response) => {
        await floorService.remove(Number(req.params.id));
        res.status(204).send();
    }
);

export const floorController = {
    createFloor,
    getFloorById,
    getFloors,
    updateFloor,
    deleteFloor,
};
