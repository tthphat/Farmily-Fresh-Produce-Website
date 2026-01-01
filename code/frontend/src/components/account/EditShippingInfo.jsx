"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";
import { shippingInfoPatchSchema } from '@/lib/shippingInfo.schema.js'
import { updateShippingInfo } from "@/services/user";
import {
    Dialog,
    DialogContent,
    DialogClose,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";


function EditShippingInfo({ setIsAction, info }) {
    const [open, setOpen] = useState(false);
    const { token } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError } = useForm({
            resolver: zodResolver(shippingInfoPatchSchema),
            mode: "onSubmit",
            // defaultValues: {
            //     receiver: info.receiver,
            //     phonenumber: info.phonenumber,
            //     address: info.address,
            // },
        });

    const onSubmit = async (data) => {
        try {
            if (Object.values(data).every(value => value === undefined)) {
                setError("receiver", { message: "Không có thông tin để cập nhật" });
                return;
            }
            await updateShippingInfo(token, info.contactid, data);
            setIsAction(true);
            setOpen(false);
        } catch (error) {
            setError("receiver", { message: error.message });
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Thay đổi thông tin giao hàng</DialogTitle>
                    <DialogDescription>
                        Cập nhật thông tin giao hàng của bạn ở đây. Nhấn lưu để thay đổi!
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name">Tên</Label>
                            <Input id="name" type="text" {...register("receiver")} placeholder={info.receiver} />
                            {errors.receiver && <p className="text-red-500 text-sm">{errors.receiver.message}</p>}
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="phone">Số điện thoại</Label>
                            <Input id="phone" type="text" {...register("phonenumber")} placeholder={info.phonenumber} />
                            {errors.phonenumber && <p className="text-red-500 text-sm">{errors.phonenumber.message}</p>}
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="address">Địa chỉ</Label>
                            <Input id="address" type="text" {...register("address")} placeholder={info.address} />
                            {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                            <input
                                type="checkbox"
                                id="isDefault"
                                {...register("is_default")}
                            />
                            <Label htmlFor="isDefault">Đặt làm địa chỉ mặc định</Label>
                        </div>
                    </div>
                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button variant="outline" type="button">Hủy</Button>
                        </DialogClose>
                        <Button type="submit">{isSubmitting ? "Đang cập nhật..." : "Lưu"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default EditShippingInfo;