import catchAsync from "@/utils/catchAsync";
import { Request, Response, NextFunction } from "express";
import { CreateContractDto, UpdateContractDto } from "../dtos/contract.dtos";
import { contractService } from "../services/contract.service";

const createContract = catchAsync(async (req: Request<{}, {}, CreateContractDto>, res: Response, next: NextFunction) => {
    const contract = await contractService.create(req.body);
    res.status(201).json({
        success: true,
        message: "Contract created successfully",
        data: contract
    });

});

const getContracts = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const contracts = await contractService.findAll(req.query);
    res.status(200).json({
        success: true,
        message: "Contracts retrieved successfully",
        ...contracts
    });
});

const getContractById = catchAsync(async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    const contract = await contractService.findById(parseInt(req.params.id));
    res.status(200).json({
        success: true,
        message: "Contract retrieved successfully",
        data: contract
    });
});

const updateContract = catchAsync(async (req: Request<{ id: string }, {}, UpdateContractDto>, res: Response, next: NextFunction) => {
    const id = Number(req.params.id);
    const contract = await contractService.update(id, req.body);

    res.status(200).json({
        success: true,
        message: "Contract updated successfully",
        data: contract
    });
});

const removeContract = catchAsync(async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    const id = Number(req.params.id);
    const contract = await contractService.remove(id);
    res.status(200).json({
        success: true,
        message: "Contract removed successfully",
        data: null
    });
});

export const contractControllers = {
    createContract,
    getContractById,
    getContracts,
    updateContract,
    removeContract
}
