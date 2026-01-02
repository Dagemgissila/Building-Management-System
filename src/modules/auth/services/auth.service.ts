import ApiError from "@/utils/apiError";
import { LoginDto } from "../dtos/auth.dto";
import { prisma } from "@/config/database/db";
import bcrypt from "bcryptjs"; // assuming passwords are hashed

const login = async ({ email, password }: LoginDto) => {
    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        throw new ApiError(401, "Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid email or password");
    }
    return user;
};



export const authService = {
    login,
};
