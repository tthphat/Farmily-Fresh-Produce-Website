import { z } from "zod";

export const addShippingInfoSchema = z.object({
    receiver: z.string().min(3, "Tên phải có ít nhất 3 ký tự"),
    phonenumber: z.string().min(10, "Số điện thoại phải có ít nhất 10 ký tự"),
    address: z.string().min(1, "Địa chỉ không được để trống"),
})