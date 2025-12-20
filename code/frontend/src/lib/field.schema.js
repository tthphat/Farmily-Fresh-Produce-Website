import { z } from "zod";

export const EmailField = z
    .string()
    .trim()
    .min(1, "Email không được để trống")
    .email("Email không hợp lệ");

export const FullnameField = z
    .string()
    .trim()
    .min(1, "Tên không được để trống");

export const UsernameField = z
    .string()
    .trim()
    .min(1, "Username không được để trống");

export const AddressField = z
    .string()
    .trim()
    .min(1, "Địa chỉ không được để trống");

export const PhonenumberField = z
    .string()
    .trim()
    .regex(/^0\d{9,10}$/, "Số điện thoại không hợp lệ");

export const DateOfBirthField = z
    .string()
    .min(1, "Ngày sinh không được để trống");

export const GenderField = z.enum(["male", "female", "other"], {
    required_error: "Vui lòng chọn giới tính",
});
