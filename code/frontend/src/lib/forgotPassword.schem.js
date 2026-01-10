import { z } from "zod";

export const forgotPasswordSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, { message: "Email không được để trống" })
        .email({ message: "Email không hợp lệ" })
        .optional(),
    otp: z
        .string()
        .trim()
        .min(1, { message: "Mã xác nhận không được để trống" })
        .optional(),
});
