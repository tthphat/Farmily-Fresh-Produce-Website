"use client";

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/context/AuthContext"
import { changePasswordSchema } from "@/lib/changePassword.schema"
import { changePasswordApi } from "@/services/auth"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"

export function ChangePassword() {
    const { token } = useAuth();
    const [open, setOpen] = useState(false);

    const { register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError } = useForm({
            resolver: zodResolver(changePasswordSchema),
            mode: "onSubmit",
        })

    const onSubmit = async (data) => {
        try {
            const res = await changePasswordApi(data, token);
            setOpen(false);
        } catch (error) {
            setError("oldPassword", {
                type: "manual",
                message: error.message,
            });
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="text-[var(--green)] text-sm underline hover:text-green-700 font-medium cursor-pointer" variant="outline">Đổi mật khẩu</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]" onOpenAutoFocus={(e) => e.preventDefault()}>
                <DialogHeader>
                    <DialogTitle>Đổi mật khẩu</DialogTitle>
                    <DialogDescription>
                        Thay đổi mật khẩu của bạn tại đây. Nhấn Lưu để thay đổi.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="old-password">Mật khẩu cũ</Label>
                            <Input id="old-password" type="password" {...register("oldPassword")} />
                            {errors.oldPassword && <p className="text-red-500 text-sm">{errors.oldPassword.message}</p>}
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="new-password">Mật khẩu mới</Label>
                            <Input id="new-password" type="password" {...register("newPassword")} />
                            {errors.newPassword && <p className="text-red-500 text-sm">{errors.newPassword.message}</p>}
                        </div>
                    </div>
                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button variant="outline" type="button">Hủy</Button>
                        </DialogClose>
                        <Button type="submit">{isSubmitting ? "Đang thay đổi..." : "Lưu"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog >
    )
}
