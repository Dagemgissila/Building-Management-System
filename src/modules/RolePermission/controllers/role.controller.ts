import { NextFunction, Request, Response } from "express";
import { CreateRoleDto, UpdateRoleDto } from "../dtos/index.dtos";
import { roleService } from "../services/role.service";
import catchAsync from "@/utils/catchAsync";

const createRole = catchAsync(
    async (req: Request<{}, {}, CreateRoleDto>, res: Response) => {
        const { name, description, permissions } = req.body;
        const role = await roleService.create({ name, description, permissions });
        res.status(201).json(role);
    }
);

const getRoles = catchAsync(async (req: Request, res: Response) => {
    const roles = await roleService.findAll();
    res.status(200).json(roles);
});

const getRoleById = catchAsync(async (req: Request, res: Response) => {
    const role = await roleService.findById(Number(req.params.id));
    res.status(200).json(role);
});

const updateRole = catchAsync(
    async (req: Request<{ id: string }, {}, UpdateRoleDto>, res: Response, next: NextFunction) => {
        const roleId = Number(req.params.id);
        const role = await roleService.update(roleId, req.body);
        res.status(200).json(role);
    }
);

const deleteRole = catchAsync(async (req: Request, res: Response) => {
    await roleService.remove(Number(req.params.id));
    res.status(204).send();
});

export const RoleController = {
    createRole,
    getRoles,
    getRoleById,
    deleteRole,
    updateRole
};
