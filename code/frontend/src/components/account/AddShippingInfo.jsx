import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/Dialog";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { addShippingInfoSchema } from "@/lib/addShippingInfoSchema"
import { addShippingInfoApi } from "@/services/user"
import { useAuth } from "@/context/AuthContext"
import { useState } from "react"

function AddShippingInfo() {
    const { token } = useAuth();
    const [open, setOpen] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError } = useForm({
            resolver: zodResolver(addShippingInfoSchema),
            mode: "onSubmit",
        })

    const onSubmit = async (data) => {
        try {
            const res = await addShippingInfoApi(data, token);
            setOpen(false);
        } catch (error) {
            setError("address", {
                type: "manual",
                message: error.message,
            });
        }
    }
    return (
        <Dialog>
            <DialogTrigger>
                <button className="w-full bg-[var(--green)] text-white font-bold py-3.5 rounded-[var(--radius)] hover:bg-[#4a9c24] transition-colors shadow-md mt-auto">
                    Thêm thông tin mới
                </button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Thêm thông tin nhận hàng</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)}>

                </form>
            </DialogContent>
        </Dialog>
    );
}

export default AddShippingInfo;