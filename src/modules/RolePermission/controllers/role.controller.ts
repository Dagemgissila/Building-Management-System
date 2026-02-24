import { NextFunction, Request, Response } from "express";
import { CreateRoleDto, UpdateRoleDto } from "../dtos/index.dtos";
import { roleService } from "../services/role.service";
import catchAsync from "@/utils/catchAsync";

const createRole = catchAsync(
    async (req: Request<{}, {}, CreateRoleDto>, res: Response, next: NextFunction) => {
        const { name, description, permissions } = req.body;
        const role = await roleService.create({ name, description, permissions });

        res.status(201).json({
            success: true,
            message: "Role created successfully",
            data: role,
        });
    }
);

const getRoles = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const {data,meta} = await roleService.findAll(req.query);

    res.status(200).json({
        success: true,
        message: "Roles fetched successfully",
        data,
        meta
    });
});

const getRoleById = catchAsync(
    async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const roleId = Number(req.params.id);
        const role = await roleService.findById(roleId);

        res.status(200).json({
            success: true,
            message: "Role fetched successfully",
            data: role,
        });
    }
);

const updateRole = catchAsync(
    async (req: Request<{ id: string }, {}, UpdateRoleDto>, res: Response, next: NextFunction) => {
        const roleId = Number(req.params.id);
        const role = await roleService.update(roleId, req.body);

        res.status(200).json({
            success: true,
            message: "Role updated successfully",
            data: role,
        });
    }
);

const deleteRole = catchAsync(
    async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const roleId = Number(req.params.id);
        await roleService.remove(roleId);

        res.status(200).json({
            success: true,
            message: "Role deleted successfully",
            data: null,
        });
    }
);

export const RoleController = {
    createRole,
    getRoles,
    getRoleById,
    updateRole,
    deleteRole,
};
