import { prisma } from "@/config/database/db";
import ApiError from "@/utils/apiError";
import { CreateRoleDto, UpdateRoleDto } from "../dtos/index.dtos";
import { paginate } from "@/constants/pagination";
import { Prisma } from "@/generated/prisma/client";

type RoleWithPermissions = Prisma.RoleGetPayload<{
    include: {
        rolePermissions: { include: { permission: true } };
    };
}>;

export const roleService = {

    async create({ name, description, permissions }: CreateRoleDto) {
        const exists = await prisma.role.findUnique({
            where: { name },
        });

        if (exists) {
            throw new ApiError(409, "Role already exists");
        }

        // 2. Remove duplicate permission IDs
        const uniquePermissionIds = permissions ? [...new Set(permissions)] : [];

        const role = await prisma.role.create({
            data: {
                name,
                description,
                rolePermissions: uniquePermissionIds.length > 0
                    ? {
                        create: uniquePermissionIds.map((permissionId) => ({
                            permission: {
                                connect: { id: permissionId },
                            },
                        })),
                    }
                    : undefined,
            },
            include: {
                rolePermissions: {
                    include: {
                        permission: true,
                    },
                },
            },
        });

        return role;
    },


    async findAll(query: Record<string, any>) {
        const { data, meta } = await paginate<RoleWithPermissions>(
            prisma.role as any,
            query,
            {
                include: {
                    rolePermissions: {
                        include: {
                            permission: true
                        }
                    }
                },
                defaultSortField: "id"
            }
        );

        const formattedData = data.map((role) => ({
            id: role.id,
            name: role.name,
            description: role.description,
            permissions: role.rolePermissions.map((rp) => ({
                id: rp.permission.id,
                name: rp.permission.name,
                description: rp.permission.description,
            })),
        }));

        return {
            data: formattedData,
            meta,
        };
    },

    async findById(id: number) {
        const role = await prisma.role.findUnique({
            where: { id },
            include: {
                rolePermissions: {
                    include: { permission: true },
                },
            },
        });

        if (!role) {
            throw new ApiError(404, "Role not found");
        }
        return {
            id: role.id,
            name: role.name,
            description: role.description,
            permissions: role.rolePermissions.map((rp) => ({
                id: rp.permission.id,
                name: rp.permission.name,
                description: rp.permission.description

            }))
        };
    },

    async update(id: number, { name, description, permissions }: UpdateRoleDto) {
        return prisma.$transaction(async (tx) => {
            const role = await tx.role.findUnique({ where: { id } });
            if (!role) {
                throw new ApiError(404, "Role is not found");
            }

            if (permissions) {
                await tx.rolePermission.deleteMany({
                    where: { roleId: id },
                });

                if (permissions.length > 0) {
                    await tx.rolePermission.createMany({
                        data: permissions.map((permissionId) => ({
                            roleId: id,
                            permissionId,
                        })),
                    });
                }
            }

            return tx.role.update({
                where: { id },
                data: {
                    name,
                    description,
                },
                include: {
                    rolePermissions: {
                        include: { permission: true },
                    },
                },
            });
        });
    },



    async remove(id: number) {
        const role = await prisma.role.findUnique({ where: { id } });
        if (!role) {
            throw new ApiError(404, "Role not found");
        }
        await prisma.role.delete({ where: { id } });
    },
};
