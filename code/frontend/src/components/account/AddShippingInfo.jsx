"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { shippingInfoSchema } from "@/lib/shippingInfo.schema.js"
import { addShippingInfoApi } from "@/services/user"
import { useAuth } from "@/context/AuthContext"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


function AddShippingInfo({ setIsAction }) {
    const { token } = useAuth();
    const [open, setOpen] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError } = useForm({
            resolver: zodResolver(shippingInfoSchema),
            mode: "onSubmit",
        })

    const onSubmit = async (data) => {
        try {
            const res = await addShippingInfoApi(data, token);
            setIsAction(true);
            setOpen(false);
        } catch (error) {
            setError("address", {
                type: "manual",
                message: error.message,
            });
        }
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="w-full bg-[var(--green)] text-white font-bold py-3.5 rounded-[var(--radius)] hover:bg-[#4a9c24] transition-colors shadow-md mt-auto">
                    Thêm thông tin mới
                </button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Thêm thông tin nhận hàng</DialogTitle>
                    <DialogDescription>
                        Thêm thông tin nhận hàng của bạn tại đây. Nhấn Lưu để thêm.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name">Tên</Label>
                            <Input id="name" type="text" {...register("receiver")} />
                            {errors.receiver && <p className="text-red-500 text-sm">{errors.receiver.message}</p>}
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="phone">Số điện thoại</Label>
                            <Input id="phone" type="text" {...register("phonenumber")} />
                            {errors.phonenumber && <p className="text-red-500 text-sm">{errors.phonenumber.message}</p>}
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="address">Địa chỉ</Label>
                            <Input id="address" type="text" {...register("address")} />
                            {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                            <input
                                type="checkbox"
                                id="isDefault"
                                {...register("is_default")}
                            />
                            <Label htmlFor="isDefault">Địa chỉ mặc định</Label>
                        </div>
                    </div>
                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button variant="outline" type="button">Hủy</Button>
                        </DialogClose>
                        <Button type="submit">{isSubmitting ? "Đang thêm..." : "Thêm"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default AddShippingInfo;