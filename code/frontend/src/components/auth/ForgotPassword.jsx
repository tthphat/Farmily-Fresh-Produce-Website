"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/lib/forgotPassword.schem.js";
import { forgotPasswordApi } from "@/services/auth";

function ForgotPassword() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError
    } = useForm({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data) => {
        try {
            await forgotPasswordApi(data.email);
        } catch (error) {
            setError("email", {
                type: "manual",
                message: error.message,
            });
        }
    };

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-[#00000040]">
            <div className="w-[400px] p-6 bg-white rounded-lg shadow-md border border-2 border-[#43A047]">
                <h2 className="font-bold mb-6 text-center">Quên Mật Khẩu</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" className="mt-1 p-2 border rounded w-full" {...register("email")} />
                        <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>
                    </div>
                    <button type="submit" className="w-full bg-[#43A047] text-white p-2 rounded hover:bg-[#4caf50] hover:-translate-y-1 transition-all">
                        Gửi Mã Xác Nhận
                    </button>
                </form>
                <div className="text-center mt-4">
                    <p className="text-sm">Quay lại <a href="/login" className="text-[#43A047] font-semibold hover:text-[#4caf50] hover:underline">Đăng nhập</a></p>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;
