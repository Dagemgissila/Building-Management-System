import { prisma } from "@/config/database/db"
import ApiError from "@/utils/apiError";

const getUserById = async (id: number) => {
    return prisma.user.findUnique({
        where: { id },
    });
};
const getUserByEmail = async (email: string) => {
    return prisma.user.findUnique({
        where: { email }
    })
}

const getUserPermissions = async (userId: number): Promise<string[]> => {
    const roles = await prisma.roleUser.findMany({
        where: { userId },
        include: {
            role: {
                include: {
                    permissions: {
                        include: {
                            permission: true
                        }
                    }
                }
            }
        }

    });

    const permissions = roles.flatMap(r =>
        r.role.permissions.map(p => p.permission.name)
    );

    return [...new Set(permissions)];
}

export const userService = {
    getUserById,
    getUserByEmail,
    getUserPermissions
}
