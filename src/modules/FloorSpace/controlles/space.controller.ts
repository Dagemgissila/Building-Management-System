import catchAsync from "@/utils/catchAsync";
import { Request, Response } from "express";
import { spaceService } from "../services/space.services";
import { SpaceDto, UpdateSpaceDto } from "../dtos/floorSpace.dto";

const createSpace = catchAsync(
    async (req: Request<{}, {}, SpaceDto>, res: Response) => {
        const space = await spaceService.create(req.body);
        res.status(201).json({
            message: "Space created successfully",
            data: space,
        });
    }
);

const getSpaces = catchAsync(async (_req: Request, res: Response) => {
    const spaces = await spaceService.findAll();
    res.status(200).json({ data: spaces });
});

const getSpaceById = catchAsync(
    async (req: Request<{ id: string }>, res: Response) => {
        const space = await spaceService.findById(Number(req.params.id));
        res.status(200).json({ data: space });
    }
);

const updateSpace = catchAsync(
    async (
        req: Request<{ id: string }, {}, UpdateSpaceDto>,
        res: Response
    ) => {
        const space = await spaceService.update(
            Number(req.params.id),
            req.body
        );
        res.status(200).json({
            message: "Space updated successfully",
            data: space,
        });
    }
);

const deleteSpace = catchAsync(
    async (req: Request<{ id: string }>, res: Response) => {
        await spaceService.remove(Number(req.params.id));
        res.status(204).send();
    }
);

export const spaceController = {
    createSpace,
    getSpaces,
    getSpaceById,
    updateSpace,
    deleteSpace,
};
