import { z } from "zod";

export const RegisterSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, { message: "Email không được để trống" })
        .email({ message: "Email không hợp lệ" }),

    fullname: z
        .string()
        .trim()
        .min(1, { message: "Tên không được để trống" }),

    username: z
        .string()
        .trim()
        .min(1, { message: "Username không được để trống" }),

    address: z
        .string()
        .trim()
        .min(1, { message: "Địa chỉ không được để trống" }),

    phonenumber: z
        .string()
        .trim()
        .min(10, { message: "Số điện thoại phải ít nhất 10 ký tự" })
        .max(11, { message: "Số điện thoại không hợp lệ" })
        .regex(/^[0-9]+$/, { message: "Số điện thoại chỉ được chứa số" }),

    date_of_birth: z
        .string()
        .trim()
        .min(1, { message: "Ngày sinh không được để trống" }),

    gender: z.enum(["Nam", "Nữ", "Khác"], {
        required_error: "Vui lòng chọn giới tính",
    }),

    password: z
        .string()
        .min(1, { message: "Mật khẩu không được để trống" })
        .min(6, { message: "Mật khẩu phải ít nhất 6 ký tự" }),

    confirmPassword: z
        .string()
        .min(1, { message: "Vui lòng nhập lại mật khẩu" }),

    agreeTerms: z.boolean().refine(val => val === true, {
        message: "Bạn phải đồng ý điều khoản để tiếp tục",
    }),
})

    .refine((data) => data.password === data.confirmPassword, {
        message: "Mật khẩu xác nhận không khớp",
        path: ["confirmPassword"],
    })

