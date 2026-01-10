import { prisma } from "@/config/database/db";
import ApiError from "@/utils/apiError";
import { CreateRoleDto, UpdateRoleDto } from "../dtos/index.dtos";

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
                permissions: uniquePermissionIds.length > 0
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
                permissions: {
                    include: {
                        permission: true,
                    },
                },
            },
        });

        return role;
    },


    async findAll() {
        const roles = await prisma.role.findMany({
            include: {
                permissions: {
                    include: {
                        permission: true
                    }
                }
            }
        });


        return roles.map(role => ({
            id: role.id,
            name: role.name,
            description: role.description,
            permissions: role.permissions.map(rp => ({
                id: rp.permission.id,
                name: rp.permission.name,
                description: rp.permission.description

            }))
        }));
    },

    async findById(id: number) {
        const role = await prisma.role.findUnique({
            where: { id },
            include: {
                permissions: {
                    include: { permission: true },
                },
            },
        });

        if (!role) {
            throw new ApiError(404, "Role not found");
        }
        role.permissions.map((rp) => ({

        }))

        return {
            id: role.id,
            name: role.name,
            description: role.description,
            permissions: role.permissions.map((rp) => ({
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
                    permissions: {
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
