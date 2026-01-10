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

export const resetPasswordSchema = z.object({
    password: z
        .string()
        .trim()
        .min(6, { message: "Mật khẩu ít nhất 6 ký tự" }),

    confirmPassword: z
        .string()
        .trim()
        .min(6, { message: "Mật khẩu ít nhất 6 ký tự" })

}).refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
});
