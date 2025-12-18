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

export function ChangePassword() {
    console.log("Đã vào đây");
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button className="text-[var(--green)] text-sm underline hover:text-green-700 font-medium cursor-pointer" variant="outline">Đổi mật khẩu</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]" onOpenAutoFocus={(e) => e.preventDefault()}>
                    <DialogHeader>
                        <DialogTitle>Đổi mật khẩu</DialogTitle>
                        <DialogDescription>
                            Make changes to your profile here. Click save when you&apos;re
                            done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name-1">Mật khẩu cũ</Label>
                            <Input id="name-1" name="oldPassword" type="password" defaultValue="" />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="username-1">Mật khẩu mới</Label>
                            <Input id="username-1" name="newPassword" type="password" defaultValue="" />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Hủy</Button>
                        </DialogClose>
                        <Button type="submit">Lưu</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog >
    )
}
