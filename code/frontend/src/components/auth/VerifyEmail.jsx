"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { verifyEmailApi } from "@/services/auth";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2Icon } from "lucide-react";
import { useState } from "react";


function VerifyEmail() {
    const router = useRouter();
    const { user } = useAuth();
    const [showAlert, setShowAlert] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        control,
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
            await verifyEmailApi({ email: user.email, otp: data.otp });
            setShowAlert(true);
            setTimeout(() => {
                setShowAlert(false);
            }, 3000);
            router.push("/");
        } catch (error) {
            setError("otp", {
                type: "manual",
                message: error.message,
            });
        }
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

                    {/* Button */}
                    <button type="submit" className="w-full bg-[#43A047] text-white p-2 rounded hover:bg-[#4caf50] hover:-translate-y-1 transition-all"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Đang xác nhận..." : "Xác nhận"}
                    </button>
                </form>
                <div className="text-center mt-4">
                    <p className="text-sm">Quay lại <a href="/login" className="text-[#43A047] font-semibold hover:text-[#4caf50] hover:underline">Đăng nhập</a></p>
                </div>
            </div>
        </div >
    );
}

export default VerifyEmail;

