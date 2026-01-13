import cron from "node-cron";
import logger from "@/config/logger/logger";
export const startEMailCron = () => {
    cron.schedule("* * * * *", async () => {
        logger.info("⏰ Cron running every minute");
    })
}