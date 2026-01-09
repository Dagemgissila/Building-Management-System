import nodemailer from "nodemailer";
import { env } from "@/environments/env";

export const transporter = nodemailer.createTransport({
    host: env.email.host,
    port: Number(env.email.port),
    secure: false, // true for 465, false for 587
    auth: {
        user: env.email.user,
        pass: env.email.password,
    },
});


type SendEmailOptions = {
    to: string;
    subject: string;
    html: string;
};

export const sendEmail = async ({ to, subject, html }: SendEmailOptions) => {
    await transporter.sendMail({
        from: `"Your App" <${env.email.user}>`,
        to,
        subject,
        html,
    });
};
