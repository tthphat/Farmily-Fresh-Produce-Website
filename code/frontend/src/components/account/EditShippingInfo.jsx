"use client";

import { useState } from React;
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";
import { shippingInfoSchema } from '@/lib/shippingInfoSchema'

function EditShippingInfo({ setIsAction, info }) {
    const [open, setOpen] = useState(false);
    const { token } = useAuth;

    const {
        register,
        handleSubmit,
        formState: { error, isSubmitting },
        setError } = useForm({
            resolver: zodResolver(shippingInfoSchema),
            mode: "onSubmit",
        });



    return (
        <Dialog open={open} openOnChange={setOpen}>
            <DiaglogTrigger>
                <button className="hover:text-[var(--green)]"><i className="bi bi-pencil text-lg"></i></button>
            </DiaglogTrigger>
            <DialogHeader>
                <DialogTitle>Thay đổi thông tin giao hàng</DialogTitle>
                <DialogDescription>
                    Cập nhật thông tin giao hàng của bạn ở đây. Nhấn lưu để thay đổi!
                </DialogDescription>
                <DialogBody>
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
                        </div>
                        <DialogFooter className="mt-4">
                            <DialogClose asChild>
                                <Button variant="outline" type="button">Hủy</Button>
                            </DialogClose>
                            <Button type="submit">{isSubmitting ? "Đang cập nhật..." : "Lưu"}</Button>
                        </DialogFooter>
                    </form>
                </DialogBody>
            </DialogHeader>
        </Dialog>
    );
}

export default EditShippingInfo;