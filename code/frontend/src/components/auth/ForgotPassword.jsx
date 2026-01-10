"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/lib/forgotPassword.schem.js";
import { forgotPasswordApi, verifyOtpApi } from "@/services/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

function ForgotPassword() {
    const router = useRouter();
    const [success, setSuccess] = useState(false);

    const forgotPasswordForm = useForm({
        resolver: zodResolver(forgotPasswordSchema),
        shouldUnregister: true,
    });

    const verifyOtpForm = useForm({
        resolver: zodResolver(forgotPasswordSchema),
        shouldUnregister: true,
    });

    const onSubmit = async (data) => {
        try {
            await forgotPasswordApi(data);
            setSuccess(true);
        } catch (error) {
            setError("email", {
                type: "manual",
                message: error.message,
            });
        }
    };

    // submit OTP
    const onSubmitOtp = async (data) => {
        try {
            await verifyOtpApi(data);
            router.push("/reset-password");
        } catch (err) {
            setError("otp", {
                type: "manual",
                message: err.message,
            });
        }
    };

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-[#00000040]">
            {!success ? (
                <div className="w-[400px] p-6 bg-white rounded-lg shadow-md border border-2 border-[#43A047]">
                    <h2 className="font-bold mb-6 text-center">Quên Mật Khẩu</h2>
                    <form onSubmit={forgotPasswordForm.handleSubmit(onSubmit)}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" className="mt-1 p-2 border rounded w-full" {...forgotPasswordForm.register("email")} />
                            <p className="text-red-500 text-sm mt-1">{forgotPasswordForm.errors?.message}</p>
                        </div>
                        <button type="submit" className="w-full bg-[#43A047] text-white p-2 rounded hover:bg-[#4caf50] hover:-translate-y-1 transition-all"
                            disabled={forgotPasswordForm.isSubmitting}
                        >
                            {forgotPasswordForm.isSubmitting ? "Đang gửi..." : "Gửi Mã Xác Nhận"}
                        </button>
                    </form>
                    <div className="text-center mt-4">
                        <p className="text-sm">Quay lại <a href="/login" className="text-[#43A047] font-semibold hover:text-[#4caf50] hover:underline">Đăng nhập</a></p>
                    </div>
                </div>
            ) : (
                <div className="w-[400px] p-6 bg-white rounded-lg shadow-md border border-2 border-[#43A047]">
                    <h2 className="font-bold mb-6 text-center">Nhập mã xác nhận</h2>
                    <form key="otp-form" autoComplete="off" onSubmit={verifyOtpForm.handleSubmit(onSubmitOtp)}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">OTP</label>
                            <input type="text"
                                inputMode="numeric"
                                className="mt-1 p-2 border rounded w-full" autoComplete="one-time-code"
                                {...verifyOtpForm.register("otp")} />
                            <p className="text-red-500 text-sm mt-1">{verifyOtpForm.errors?.message}</p>
                        </div>
                        <button type="submit" className="w-full bg-[#43A047] text-white p-2 rounded hover:bg-[#4caf50] hover:-translate-y-1 transition-all"
                            disabled={verifyOtpForm.isSubmitting}
                        >
                            {verifyOtpForm.isSubmitting ? "Đang thực hiện..." : "Xác Nhận"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default ForgotPassword;
