import { z } from "zod";

export const changePasswordSchema = z.object({
    oldPassword: z.string().min(1, "Nhập mật khẩu cũ"),
    newPassword: z.string().min(6, "Mật khẩu mới ít nhất 6 ký tự"),
}).refine((data) => data.oldPassword !== data.newPassword, {
    message: "Mật khẩu cũ và mật khẩu mới không được trùng nhau",
    path: ["newPassword"],
});


