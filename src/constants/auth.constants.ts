import { MINUTE } from "./time.constants";

export const PASSWORD_RESET_OTP_EXPIRES_IN_MINUTES = 5; // 5 minutes

export const PASSWORD_RESET_OTP_EXPIRES_IN_MS =
    PASSWORD_RESET_OTP_EXPIRES_IN_MINUTES * MINUTE;
