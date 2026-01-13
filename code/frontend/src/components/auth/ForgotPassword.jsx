"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/lib/forgotPassword.schem.js";
import { forgotPasswordApi, verifyOtpApi } from "@/services/auth";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"

function ForgotPassword() {
    const router = useRouter();
    const [success, setSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
        control,
        getValues,
    } = useForm({
        resolver: zodResolver(forgotPasswordSchema),
        shouldUnregister: true,
    });

    //const [countdown, setCountdown] = useState(300); // 5 minutes
    const [countdown, setCountdown] = useState(10);
    const [canResend, setCanResend] = useState(false);

    // Timer countdown
    useEffect(() => {
        let timer;
        if (success && countdown > 0 && !canResend) {
            timer = setInterval(() => {
                setCountdown((prev) => prev - 1);
            }, 1000);
        } else if (countdown === 0) {
            setCanResend(true);
        }
        return () => clearInterval(timer);
    }, [countdown, canResend, success]);

    const handleResend = async () => {
        try {
            const email = getValues("email");
            await forgotPasswordApi(email);
            //setCountdown(300); // Reset timer
            setCountdown(10); // Reset timer
            setCanResend(false); // Disable button
        } catch (error) {
            setError("otp", {
                type: "manual",
                message: error.message || "Gửi lại mã thất bại",
            });
        }
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const onSubmit = async (data) => {
        try {
            if (success) {
                const resetToken = await verifyOtpApi(data);
                sessionStorage.setItem("resetToken", resetToken);
                router.replace("/reset-password");
            } else {
                console.log("Frontend-auth.js: Forgot password input", data.email);
                await forgotPasswordApi(data.email);
                setSuccess(true);
                setCountdown(10); // Start countdown on success
                setCanResend(false);
            }
        } catch (error) {
            if (success) {
                setError("otp", {
                    type: "manual",
                    message: error.message,
                });

                if (error.message && error.message.includes("Quá số lần thử")) {
                    setTimeout(() => {
                        router.push("/login");
                    }, 2000);
                }

                if (error.message && error.message.includes("OTP đã hết hạn")) {
                    setCanResend(true);
                    setCountdown(0);
                }
            } else {
                setError("email", {
                    type: "manual",
                    message: error.message,
                });
            }
        }
    };

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-[#00000040]">
            <div className="w-[400px] p-6 bg-white rounded-lg shadow-md border border-2 border-[#43A047]">
                <h2 className="font-bold mb-6 text-center">{success ? "Nhập Mã Xác Nhận" : "Quên Mật Khẩu"}</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Email */}
                    <div className={`mb-4 ${success ? "hidden" : ""}`}>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" className="mt-1 p-2 border rounded w-full" {...register("email")} />
                        <p className="text-red-500 text-sm mt-1">{errors?.email?.message}</p>
                    </div>

                    {/* OTP */}
                    {success && (
                        <div className="mb-4 flex flex-col items-center">
                            <label className="block text-sm font-medium text-gray-700 mb-2">OTP</label>
                            <Controller
                                control={control}
                                name="otp"
                                render={({ field }) => (
                                    <InputOTP maxLength={6} {...field}>
                                        <InputOTPGroup>
                                            <InputOTPSlot index={0} />
                                            <InputOTPSlot index={1} />
                                            <InputOTPSlot index={2} />
                                            <InputOTPSlot index={3} />
                                            <InputOTPSlot index={4} />
                                            <InputOTPSlot index={5} />
                                        </InputOTPGroup>
                                    </InputOTP>
                                )}
                            />
                            <p className="text-red-500 text-sm mt-1">{errors?.otp?.message}</p>

                            {/* Resend Logic */}
                            <div className="mt-4 text-center">
                                {!canResend ? (
                                    <p className="text-sm text-gray-500">
                                        Gửi lại mã sau <span className="font-bold">{formatTime(countdown)}</span>
                                    </p>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleResend}
                                        className="text-[#43A047] font-semibold hover:text-[#4caf50] hover:underline text-sm"
                                    >
                                        Gửi lại mã
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Button */}
                    <button type="submit" className="w-full bg-[#43A047] text-white p-2 rounded hover:bg-[#4caf50] hover:-translate-y-1 transition-all"
                        disabled={isSubmitting}
                    >
                        {success ? (
                            isSubmitting ? "Đang xác nhận..." : "Xác nhận"
                        ) : (
                            isSubmitting ? "Đang gửi..." : "Gửi Mã Xác Nhận"
                        )}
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
