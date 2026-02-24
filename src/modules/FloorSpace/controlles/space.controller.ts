import catchAsync from "@/utils/catchAsync";
import { Request, Response, NextFunction } from "express";
import { spaceService } from "../services/space.services";
import { SpaceDto, UpdateSpaceDto } from "../dtos/floorSpace.dto";

const createSpace = catchAsync(
    async (req: Request<{}, {}, SpaceDto>, res: Response, next: NextFunction) => {
        const space = await spaceService.create(req.body);

        res.status(201).json({
            success: true,
            message: "Space created successfully",
            data: space,
        });
    }
);

const getSpaces = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const spaces = await spaceService.findAll(req.query);

        res.status(200).json({
            success: true,
            message: "Spaces fetched successfully",
            ...spaces,
        });
    }
);

const getSpaceById = catchAsync(
    async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const spaceId = Number(req.params.id);
        const space = await spaceService.findById(spaceId);

        res.status(200).json({
            success: true,
            message: "Space fetched successfully",
            data: space,
        });
    }
);

const updateSpace = catchAsync(
    async (
        req: Request<{ id: string }, {}, UpdateSpaceDto>,
        res: Response,
        next: NextFunction
    ) => {
        console.log("Received update request for space with ID:", req.params.id);
        const spaceId = Number(req.params.id);
        const space = await spaceService.update(spaceId, req.body);

        res.status(200).json({
            success: true,
            message: "Space updated successfully",
            data: space,
        });
    }
);

const deleteSpace = catchAsync(
    async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const spaceId = Number(req.params.id);
        await spaceService.remove(spaceId);

        res.status(200).json({
            success: true,
            message: "Space deleted successfully",
            data: null,
        });
    }
);

export const spaceController = {
    createSpace,
    getSpaces,
    getSpaceById,
    updateSpace,
    deleteSpace,
};
