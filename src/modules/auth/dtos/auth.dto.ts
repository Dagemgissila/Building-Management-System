import z, { email } from "zod";

export const loginSchema = z.object({
    email: z.email({ message: "Invalid email address" }).max(25),
    password: z.string("password should be string").min(1, { message: "Password Field is Required" }).max(25)
})

export type LoginDto = z.infer<typeof loginSchema>;