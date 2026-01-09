import bcrypt from "bcryptjs";
import { prisma } from "@/config/database/db";

export async function seedAdminUser() {
    console.log("🌱 Seeding admin user...");

    const adminEmail = process.env.SUPER_ADMIN_EMAIL ?? "superadmin@example.com";
    const adminPassword = process.env.SUPER_ADMIN_PASSWORD ?? "Super@123";

    // Ensure ADMIN role exists
    const adminRole = await prisma.role.findUnique({
        where: { name: "SUPER_ADMIN" },
    });

    if (!adminRole) {
        throw new Error("SUPER_ADMIN role not found. Run role seeder first.");
    }

    // Check if admin user exists
    let adminUser = await prisma.user.findUnique({
        where: { email: adminEmail },
    });

    if (!adminUser) {
        const hashedPassword = await bcrypt.hash(adminPassword, 12);

        adminUser = await prisma.user.create({
            data: {
                email: adminEmail,
                full_name: "System Admin",
                phone_number: 9000000001,
                password: hashedPassword,
            },
        });

        console.log("✅ SUPER_ADMIN user created");
    } else {
        console.log("ℹ️ SUPER_ADMIN user already exists");
    }

    // Attach SUPER_ADMIN role to admin user
    await prisma.roleUser.upsert({
        where: {
            userId_roleId: {
                userId: adminUser.id,
                roleId: adminRole.id,
            },
        },
        update: {},
        create: {
            userId: adminUser.id,
            roleId: adminRole.id,
        },
    });

    // Fetch all permissions
    const allPermissions = await prisma.permission.findMany();

    if (allPermissions.length > 0) {
        // Attach all permissions to ADMIN role
        await prisma.rolePermission.createMany({
            data: allPermissions.map((perm) => ({
                roleId: adminRole.id,
                permissionId: perm.id,
            })),
            skipDuplicates: true, // Avoid duplicates
        });

        console.log(`✅ ${allPermissions.length} permissions attached to SUPER_ADMIN role`);
    } else {
        console.log("ℹ️ No permissions found to attach to SUPER_ADMIN role");
    }

    console.log("✅ SUPER_ADMIN role assigned to admin user with all permissions");
}
