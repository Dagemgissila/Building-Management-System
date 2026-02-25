import { prisma } from "@/config/database/db";
import { paginate } from "@/constants/pagination";

export const invoiceService = {
    async findAll(query: Record<string, any>) {
        const {data,meta}=await  paginate(prisma.invoice, query, {
                include:{
                    tenant:true,
                    floor:true
                }
        })

        
        return {
            data,
            meta
        }
    },

    async findById(id: number) {
        return null;
    }
    ,
    async create(data: Record<string, any>) {
        return null;
    },
}