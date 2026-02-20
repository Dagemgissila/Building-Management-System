import catchAsync from "@/utils/catchAsync";
import { DashboardServices } from "../services/dashboard.services";


export const DashboradControllers = {
    dashboard:catchAsync(
        async (_: any, res: any, next: any) => {
            const data = await DashboardServices.getDashboardData();
            res.status(200).json({
                success: true,
                message: "Dashboard data fetched successfully",
                data
            });
        }
    )
}