"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { changePasswordSchema } from "@/lib/changePassword.schema.js";
import { resetPasswordApi } from '@/services/auth';

function ResetPassword() {
    const [changeSuccessfully, setChangeSuccessfully] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError
    } = useForm({
        resolver: zodResolver(changePasswordSchema),
    });

    // submit password
    const onSubmitPassword = async (data) => {
        try {
            await resetPasswordApi(data);
            setChangeSuccessfully(true);
        } catch (err) {
            setError("newPassword", {
                type: "manual",
                message: err.message,
            });
        }
    };

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-[#00000040]">
            <div className="w-[400px] p-6 bg-white rounded-lg shadow-md border border-2 border-[#43A047]">
                <h2 className="font-bold mb-6 text-center">Thay đổi mật khẩu</h2>
                <form onSubmit={handleSubmit(onSubmitPassword)}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Mật khẩu mới</label>
                        <input type="password" className="mt-1 p-2 border rounded w-full" {...register("newPassword")} />
                        <p className="text-red-500 text-sm mt-1">{errors.newPassword?.message}</p>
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
