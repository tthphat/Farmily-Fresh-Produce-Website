"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { resendOtpApi } from "@/services/auth";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2Icon } from "lucide-react";
import { useState, useEffect } from "react";


function VerifyEmail() {
    const router = useRouter();
    const { user, verifyEmail } = useAuth();
    const [showAlert, setShowAlert] = useState(false);

    //const [countdown, setCountdown] = useState(300); // 5 minutes
    const [countdown, setCountdown] = useState(10);
    const [canResend, setCanResend] = useState(false);

    // Timer countdown
    useEffect(() => {
        let timer;
        if (countdown > 0 && !canResend) {
            timer = setInterval(() => {
                setCountdown((prev) => prev - 1);
            }, 1000);
        } else if (countdown === 0) {
            setCanResend(true);
        }
        return () => clearInterval(timer);
    }, [countdown, canResend]);

    const {
        handleSubmit,
        formState: { errors, isSubmitting },
        control,
        setError,
    } = useForm({
        resolver: zodResolver(z.object({
            otp: z
                .string()
                .min(6, "Mã OTP phải có ít nhất 6 ký tự")
                .max(6, "Mã OTP phải có ít nhất 6 ký tự"),
        })),
    });

    const onSubmit = async (data) => {
        try {
            await verifyEmail(user.email, data.otp);
            setShowAlert(true);
            setTimeout(() => {
                setShowAlert(false);
                router.replace("/");
            }, 3000);
        } catch (error) {
            setError("otp", {
                type: "manual",
                message: error.message,
            });

            if (error.message && (error.message.includes("Quá số lần thử"))) {
                setTimeout(() => {
                    router.push("/register");
                }, 2000);
            }

            if (error.message && error.message.includes("OTP đã hết hạn")) {
                setCanResend(true);
                setCountdown(0);
            }
        }
    };

    const handleResend = async () => {
        try {
            await resendOtpApi({ email: user.email });

            // Success
            setCountdown(300);
            setCanResend(false);

        } catch (error) {
            console.error(error);
            setError("otp", {
                type: "manual",
                message: error.message,
            });
        }
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-[#00000040]">
            {showAlert && (
                <Alert className="absolute max-w-[400px] top-0 right-0 border border-green-500">
                    <CheckCircle2Icon color="green" size={24} />
                    <AlertTitle className="text-green-500"> Tài khoản đã được tạo thành công!</AlertTitle>
                </Alert>
            )}
            <div className="w-[400px] p-6 bg-white rounded-lg shadow-md border border-2 border-[#43A047]">
                <h2 className="font-bold mb-6 text-center">Nhập Mã Xác Nhận</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* OTP */}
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
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="w-full bg-[#43A047] text-white p-2 rounded hover:bg-[#4caf50] hover:-translate-y-1 transition-all"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Đang xác nhận..." : "Xác nhận"}
                    </button>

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

                </form>
                <div className="text-center mt-4">
                    <p className="text-sm">Quay lại <a href="/login" className="text-[#43A047] font-semibold hover:text-[#4caf50] hover:underline">Đăng nhập</a></p>
                </div>
            </div>
        </div >
    );
}

export default VerifyEmail;

