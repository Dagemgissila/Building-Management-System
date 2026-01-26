import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { successHandler, errorHandler as morganErrorHandler } from "@/config/logger/morgan";
import errorHandler from "@/middlewares/error.middleware";
import ApiError from "@/utils/apiError";
import { MainRoutes } from "@/routes/main.routes";
import { transporter } from "@/utils/mailer";
import { startEMailCron } from "@/crons/email.crons";
import { securityMiddleware } from "@/middlewares/security.middleware";
const app = express();


app.use(helmet());
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:8080",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);
app.use(morganErrorHandler);
app.use(successHandler);
app.use(express.json());
// app.use(securityMiddleware)
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// startEMailCron();
app.get("/", (req, res) => {
    res.json({ status: "API is running" });
});
app.get("/test-email", async (req, res) => {
    await transporter.sendMail({
        from: process.env.MAIL_USER,
        to: "dagemgisila@gmail.com",
        subject: "Test Email",
        text: "Gmail SMTP works 🎉",
    });

})

/**
 * 5️⃣ Routes go here
 * app.use("/api/v1", routes);
 */
app.use("/api/v1", MainRoutes);


app.use((req, res, next) => {
    next(new ApiError(404, "Route not found"));
});
app.use(errorHandler);

export default app;
