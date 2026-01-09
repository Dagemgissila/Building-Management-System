import { prisma } from "@/config/database/db";

export async function seedRoles() {
    console.log("🌱 Seeding roles...");

    const roles = [
        { name: "SUPER_ADMIN", description: "Super system administrator" },
        { name: "ADMIN", description: "System administrator" },
        { name: "USER", description: "Normal user" },
    ];

    for (const role of roles) {
        await prisma.role.upsert({
            where: { name: role.name },
            update: {},
            create: role,
        });

        console.log(`✅ Role "${role.name}" ensured`);
    }
}
