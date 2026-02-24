import { prisma } from "@/config/database/db";
import { CreateTenantDto, UpdateTenantDto } from "../dtos/tenant.dtos";
import ApiError from "@/utils/apiError";
import { paginate } from "@/constants/pagination";

export const tenantService = {
    async create(data: CreateTenantDto) {
        const existingPhone = await prisma.tenant.findFirst({
          where: { phone: data.phone },
        });
      
        if (existingPhone) {
          throw new ApiError(409, "Phone number already exists");
        }
        const { tenantContacts, ...tenantData } = data;
      
        return await prisma.tenant.create({
          data: {
            ...tenantData, 
            tenantContacts: tenantContacts
              ? {
                  create: tenantContacts.map((contact) => ({
                    name: contact.name,
                    role: contact.role,
                    phone: contact.phone,
                    email: contact.email,
                  })),
                }
              : undefined,
          },
          include: {
            tenantContacts: true,
                industry: true,
          },
        });
      },

    async findAll(query:Record<string, any>) {
        return paginate(prisma.tenant, query, {
            orderBy: { createdAt: "desc" },

        });
    },

    async findById(id: number) {
        const tenant = await prisma.tenant.findUnique({
            where: { id },
            include: {
                industry: true,
                tenantContacts: true,
            },
        });

        if (!tenant) {
            throw new ApiError(404, "Tenant not found");
        }

        return tenant;
    },

    async update(id: number, data: UpdateTenantDto) {
        const tenant = await prisma.tenant.findUnique({
            where: { id },
        });

        if (!tenant) {
            throw new ApiError(404, "Tenant not found");
        }

        if (data.phone) {
            const existingPhone = await prisma.tenant.findFirst({
                where: {
                    phone: data.phone,
                    NOT: { id },
                },
            });

            if (existingPhone) {
                throw new ApiError(409, "Phone number already exists");
            }
        }
        const { tenantContacts, ...tenantData } = data;


        return await prisma.tenant.update({
            where: { id },
            data:{
                ...tenantData,
                tenantContacts: tenantContacts
                ? {
                    deleteMany: {}, 
                    create: tenantContacts.map((contact) => ({
                        name: contact.name,
                        role: contact.role,
                        phone: contact.phone,
                        email: contact.email,
                    })),
                }
                : undefined,

            },
            include:{
                tenantContacts: true,
                industry: true,
            }
        });
    },

    async remove(id: number) {
        const tenant = await prisma.tenant.findUnique({
            where: { id },
        });

        if (!tenant) {
            throw new ApiError(404, "Tenant not found");
        }

        return await prisma.tenant.delete({
            where: { id },
        });
    },
};
