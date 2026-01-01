"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { deleteShippingInfoApi } from "@/services/user";

function DeleteShippingInfo({ setIsAction, shippingID }) {
    const [open, setOpen] = useState(false);
    const { token } = useAuth();
    const [error, setError] = useState(null);

    const DeleteShippingInfo = async () => {
        try {
            await deleteShippingInfoApi(token, shippingID);
            setIsAction(true);
            setOpen(false);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="hover:text-red-500"><i className="bi bi-trash text-lg"></i></button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Xóa thông tin nhận hàng</DialogTitle>
                    <DialogDescription>
                        Bạn có chắc chắn muốn xóa thông tin nhận hàng này không?
                    </DialogDescription>
                </DialogHeader>
                {error && <p className="text-red-500">{error}</p>}
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" type="button">Hủy</Button>
                    </DialogClose>
                    <Button type="submit" className="bg-red-500 hover:bg-red-600" onClick={DeleteShippingInfo}>Xóa</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default DeleteShippingInfo;
