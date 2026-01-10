"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { resetPasswordSchema } from "@/lib/forgotPassword.schem.js";
import { resetPasswordApi } from '@/services/auth';
import { Alert, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2Icon } from "lucide-react";
import { useRouter } from "next/navigation";

function ResetPassword() {
    const router = useRouter();
    const [changeSuccessfully, setChangeSuccessfully] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError
    } = useForm({
        resolver: zodResolver(resetPasswordSchema),
    });

    // submit password
    const onSubmitPassword = async (data) => {
        try {
            const resetToken = sessionStorage.getItem("resetToken");
            await resetPasswordApi({ password: data.password, resetToken });
            setChangeSuccessfully(true);
            setTimeout(() => {
                setChangeSuccessfully(false);
                sessionStorage.removeItem("resetToken");
                router.replace("/login");
            }, 3000);
        } catch (err) {
            setError("password", {
                type: "manual",
                message: err.message,
            });
        }
    };

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-[#00000040]">
            {changeSuccessfully && (
                <Alert className="absolute max-w-[400px] top-0 right-0 border border-green-500">
                    <CheckCircle2Icon color="green" size={24} />
                    <AlertTitle className="text-green-500"> Tài khoản đã được tạo thành công!</AlertTitle>
                </Alert>
            )}
            <div className="w-[400px] p-6 bg-white rounded-lg shadow-md border border-2 border-[#43A047]">
                <h2 className="font-bold mb-6 text-center">Thay đổi mật khẩu</h2>
                <form onSubmit={handleSubmit(onSubmitPassword)}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Mật khẩu mới</label>
                        <input type="password" className="mt-1 p-2 border rounded w-full" {...register("password")} />
                        <p className="text-red-500 text-sm mt-1">{errors.password?.message}</p>
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Xác nhận mật khẩu</label>
                        <input type="password" className="mt-1 p-2 border rounded w-full" {...register("confirmPassword")} />
                        <p className="text-red-500 text-sm mt-1">{errors.confirmPassword?.message}</p>
                    </div>
                    <button type="submit" className="w-full bg-[#43A047] text-white p-2 rounded hover:bg-[#4caf50] hover:-translate-y-1 transition-all"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Đang thực hiện..." : "Xác Nhận"}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default ResetPassword;
