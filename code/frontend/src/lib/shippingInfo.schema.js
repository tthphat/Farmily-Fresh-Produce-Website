import { z } from "zod";

// export const shippingInfoSchema = z.object({
//     receiver: z.string().min(3, "Tên phải có ít nhất 3 ký tự"),
//     phonenumber: z.string().min(10, "Số điện thoại phải có ít nhất 10 ký tự"),
//     address: z.string().min(1, "Địa chỉ không được để trống"),
// })


// helper: "" -> undefined
const emptyToUndefined = (v) => (v === "" ? undefined : v);

export const shippingInfoSchema = z.object({
    receiver: z.preprocess(
        emptyToUndefined,
        z.string().min(1, "Tên không được để trống").optional()
    ),

    phonenumber: z.preprocess(
        emptyToUndefined,
        z.string().min(10, "Số điện thoại không hợp lệ").optional()
    ),

    address: z.preprocess(
        emptyToUndefined,
        z.string().min(1, "Địa chỉ không được để trống").optional()
    ),

    is_default: z.boolean().optional(),
});

export const shippingInfoPatchSchema = shippingInfoSchema.partial();
