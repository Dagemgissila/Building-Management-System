import catchAsync from "@/utils/catchAsync";
import { Request, Response, NextFunction } from "express";
import { CreateTenantDto, UpdateTenantDto } from "../dtos/tenant.dtos";
import { tenantService } from "../services/tenant.services";

const createTenant = catchAsync(
    async (req: Request<{}, {}, CreateTenantDto>, res: Response, next: NextFunction) => {
        const tenant = await tenantService.create(req.body);

        res.status(201).json({
            success: true,
            message: "Tenant created successfully",
            data: tenant,
        });
    }
);

const getTenantById = catchAsync(
    async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const id = Number(req.params.id);

        const tenant = await tenantService.findById(id);

        res.status(200).json({
            success: true,
            message: "Tenant fetched successfully",
            data: tenant,
        });
    }
);

const getTenants = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        const tenants = await tenantService.findAll();

        res.status(200).json({
            success: true,
            message: "Tenants fetched successfully",
            data: tenants,
        });
    }
);

const updateTenant = catchAsync(
    async (req: Request<{ id: string }, {}, UpdateTenantDto>, res: Response, next: NextFunction) => {
        const id = Number(req.params.id);

        const tenant = await tenantService.update(id, req.body);

        res.status(200).json({
            success: true,
            message: "Tenant updated successfully",
            data: tenant,
        });
    }
);

const deleteTenant = catchAsync(
    async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        const id = Number(req.params.id);

        const tenant = await tenantService.remove(id);

        res.status(200).json({
            success: true,
            message: "Tenant deleted successfully",
            data: tenant,
        });
    }
);

export const tenantControllers = {
    createTenant,
    getTenantById,
    getTenants,
    updateTenant,
    deleteTenant,
};
