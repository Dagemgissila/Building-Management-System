import catchAsync from "@/utils/catchAsync";
import { NextFunction, Request,Response } from "express";
import { invoiceService } from "../services/invoice.services";


const createInvoice=catchAsync(
    async(req:Request,res:Response,next:NextFunction)=>{

        res.status(201).json({
            success:true,
            message:"Invoice created successfully",
            data:null
        })
 
    }
);


const getInvoices=catchAsync(
    async(req:Request,res:Response,next:NextFunction)=>{
        const {data,meta}=await invoiceService.findAll(req.query);
        res.status(200).json({
            success:true,
            message:"Invoices fetched successfully",
            data,
            meta
        })
 
    }
);

const getInvoiceById=catchAsync(
    async(req:Request<{id:string}>,res:Response,next:NextFunction)=>{
        const id=Number(req.params.id);
        const invoice=await invoiceService.findById(id);
        res.status(200).json({
            success:true,
            message:"Invoice fetched successfully",
            data:invoice
        })
 
    }
);




export const invoiceControllers={
    getInvoices,
    getInvoiceById,
    createInvoice
}