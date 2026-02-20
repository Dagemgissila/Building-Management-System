import { prisma } from "@/config/database/db";
import { CreateContractDto, UpdateContractDto } from "../dtos/contract.dtos";
import ApiError from "@/utils/apiError";
import { SpaceStatus } from "@/generated/prisma/enums";

export const contractService = {

    async create(data: CreateContractDto) {
        const existingTenant = await prisma.tenant.findUnique({
            where: { id: data.tenantId },
        });
        if (!existingTenant) {
            throw new ApiError(404, `Tenant with ID ${data.tenantId} does not exist`);
        }
        const existingSpace = await prisma.space.findUnique({
            where: { id: data.spaceId },
        });
        if (!existingSpace) {
            throw new ApiError(404, `Space with ID ${data.spaceId} does not exist`);
        }
        if (existingSpace.status === SpaceStatus.OCCUPIED) {
            throw new ApiError(
                400,
                `Space with ID ${data.spaceId} is currently occupied`
            );
        }

        return prisma.contract.create({
            data: {
                ...data,
                startDate: new Date(data.startDate),
                endDate: data.endDate ? new Date(data.endDate) : null,
            },
        });
    },



    async findAll() {
        return prisma.contract.findMany({
            orderBy: { createdAt: "desc" },
            include: {
                tenant: {
                    select: {
                        id: true,
                        legalName: true,
                        tradeName: true,
                        phone: true,
                        status: true,
                    },
                },
                space: {
                    select: {
                        id: true,
                        spaceNumber: true,
                        floor: { select: { id: true, name: true, level: true } },
                    },
                },
            },
        });
    },



    async findById(id: number) {
        const contract = await prisma.contract.findUnique({
            where: { id },
            include: {
                tenant: {
                    select: {
                        id: true,
                        legalName: true,
                        tradeName: true,
                        phone: true,
                        status: true,
                    },
                },
                space: {
                    select: {
                        id: true,
                        spaceNumber: true,
                        floor: { select: { id: true, name: true, level: true } },
                    },
                },
            },
        });

        if (!contract) {
            throw new ApiError(404, "Contract not found");
        }
        return contract;
    },




    async update(id: number, data: UpdateContractDto) {
        return prisma.$transaction(async (tx) => {

            const contract = await tx.contract.findUnique({ where: { id } });
            if (!contract) {
                throw new ApiError(404, "Contract not found");
            }

            const updateData: any = {};

            const invoiceCount = await tx.invoice.count({
                where: { contractId: id },
            });

            const hasFinancialActivity = invoiceCount > 0;

            if (data.tenantId && data.tenantId !== contract.tenantId) {

                if (hasFinancialActivity) {
                    throw new ApiError(
                        400,
                        "Cannot change tenant because invoices/payments already exist"
                    );
                }

                const tenantExists = await tx.tenant.findUnique({
                    where: { id: data.tenantId },
                });

                if (!tenantExists) {
                    throw new ApiError(
                        404,
                        `Tenant with ID ${data.tenantId} does not exist`
                    );
                }

                updateData.tenant = { connect: { id: data.tenantId } };
            }

            if (data.spaceId && data.spaceId !== contract.spaceId) {

                const newSpace = await tx.space.findUnique({
                    where: { id: data.spaceId },
                });

                if (!newSpace) {
                    throw new ApiError(
                        404,
                        `Space with ID ${data.spaceId} does not exist`
                    );
                }

                if (newSpace.status !== SpaceStatus.AVAILABLE) {
                    throw new ApiError(
                        400,
                        `Space with ID ${data.spaceId} is not available`
                    );
                }

                await tx.space.update({
                    where: { id: contract.spaceId },
                    data: { status: SpaceStatus.AVAILABLE },
                });

                await tx.space.update({
                    where: { id: data.spaceId },
                    data: { status: SpaceStatus.OCCUPIED },
                });

                updateData.space = { connect: { id: data.spaceId } };
            }

            if (data.startDate) updateData.startDate = new Date(data.startDate);
            if (data.endDate) updateData.endDate = new Date(data.endDate);

            if (data.rentAmount !== undefined)
                updateData.rentAmount = data.rentAmount;

            if (data.securityDeposit !== undefined)
                updateData.securityDeposit = data.securityDeposit;

            if (data.status)
                updateData.status = data.status;

            if (data.rentFrequency)
                updateData.rentFrequency = data.rentFrequency;

            if (data.escalationType)
                updateData.escalationType = data.escalationType;

            if (data.escalationRate !== undefined)
                updateData.escalationRate = data.escalationRate;

            if (data.escalationFrequency)
                updateData.escalationFrequency = data.escalationFrequency;

            return tx.contract.update({
                where: { id },
                data: updateData,
                include: {
                    tenant: true,
                    space: true
                }
            });

        });
    },


    async remove(id: number) {
        const contract = await prisma.contract.findUnique({ where: { id } });
        if (!contract) {
            throw new ApiError(404, "Contract not found");
        }

        await prisma.contract.delete({ where: { id } });
    },
};
