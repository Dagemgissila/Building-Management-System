import bcrypt from "bcryptjs";
import { prisma } from "@/config/database/db";

const rolesToSeed = [
    { name: "SUPER_ADMIN", description: "Super system administrator with all privileges" },
    { name: "ADMIN", description: "System administrator" },
];

const usersToSeed = [
    {
        email: process.env.SUPER_ADMIN_EMAIL ?? "superadmin@example.com",
        password: process.env.SUPER_ADMIN_PASSWORD ?? "Super@123",
        fullName: "Super Admin",
        phone: 9000000001,
        roleName: "SUPER_ADMIN",
    },
    {
        email: process.env.ADMIN_EMAIL ?? "admin@example.com",
        password: process.env.ADMIN_PASSWORD ?? "Admin@123",
        fullName: "System Admin",
        phone: 9000000000,
        roleName: "ADMIN",
    },
];

async function seedRoles() {
    for (const role of rolesToSeed) {
        const existingRole = await prisma.role.upsert({
            where: { name: role.name },
            update: {},
            create: {
                name: role.name,
                description: role.description,
            },
        });

        console.log(`✅ Role "${existingRole.name}" ensured`);
    }
}

async function seedUsers() {
    for (const userData of usersToSeed) {
        // Check if user already exists
        let user = await prisma.user.findUnique({
            where: { email: userData.email },
        });

        // Create user if not exists
        if (!user) {
            const hashedPassword = await bcrypt.hash(userData.password, 12);

            user = await prisma.user.create({
                data: {
                    email: userData.email,
                    full_name: userData.fullName,
                    phone_number: userData.phone,
                    password: hashedPassword,
                },
            });

            console.log(`✅ User "${userData.email}" created`);
        } else {
            console.log(`ℹ️ User "${userData.email}" already exists`);
        }

        // Find the role
        const role = await prisma.role.findUnique({
            where: { name: userData.roleName },
        });

        if (!role) {
            throw new Error(`Role "${userData.roleName}" not found – run role seeder first`);
        }

        // Check if role is already assigned
        const assignment = await prisma.roleUser.findUnique({
            where: {
                userId_roleId: {
                    userId: user.id,
                    roleId: role.id,
                },
            },
        });

        // Assign role if not already assigned
        if (!assignment) {
            await prisma.roleUser.create({
                data: {
                    userId: user.id,
                    roleId: role.id,
                },
            });

            console.log(`✅ Role "${userData.roleName}" assigned to "${userData.email}"`);
        } else {
            console.log(`ℹ️ Role "${userData.roleName}" already assigned to "${userData.email}"`);
        }
    }
}

async function main() {
    console.log("🌱 Starting seeder...\n");

    await seedRoles();
    console.log(); // empty line for readability
    await seedUsers();

    console.log("\n🎉 Seeder completed successfully!");
}

main()
    .catch((e) => {
        console.error("❌ Seeder failed:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });