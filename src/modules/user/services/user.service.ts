import { prisma } from "@/config/database/db"

const getUserById = async (id: number) => {
    return prisma.user.findUnique({
        where: { id },
        include: {
            roleUsers: {
                select: {
                    role: {
                        select: {
                            name: true
                        }
                    }
                }
            }
        }
    });
};
const getUserByEmail = async (email: string) => {
    return prisma.user.findUnique({
        where: { email },
        include: {
            roleUsers: {
                select: {
                    role: {
                        select: {
                            name: true
                        }
                    }
                }
            }
        }
    })
}


const getUserPermissions = async (userId: number): Promise<string[]> => {
    const roles = await prisma.roleUser.findMany({
        where: { userId },
        include: {
            role: {
                include: {
                    rolePermissions: {
                        include: {
                            permission: true
                        }
                    }
                }
            }
        }

    });

    const permissions = roles.flatMap(r =>
        r.role.rolePermissions.map(p => p.permission.name)
    );

    return [...new Set(permissions)];
}

export const userService = {
    getUserById,
    getUserByEmail,
    getUserPermissions
}
