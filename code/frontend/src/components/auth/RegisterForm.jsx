"use client";

import { useForm } from "react-hook-form";
import { RegisterSchema } from '@/lib/register.schema.js';
import { zodResolver } from "@hookform/resolvers/zod";
import styles from "@/style/register/register.module.css";
import { useAuth } from "@/context/AuthContext";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2Icon } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Terms from "@/components/auth/Terms";

export default function RegisterForm() {
    const { signup } = useAuth();
    const [showAlert, setShowAlert] = useState(false);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError
    } = useForm({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            gender: "Nam",
        },
    });

    const onSubmit = async (data) => {
        console.log("Register: ", data);
        try {
            const result = await signup(data);
            setShowAlert(true);
            setTimeout(() => {
                setShowAlert(false);
                router.push("/");
            }, 3000);
        } catch (error) {
            const msg = error.message ?? "Không thể kết nối đến server";
            setError("email", {
                type: "manual",
                message: msg,
            });
        }
    }

    return (
        <div className={styles.container}>
            {
                showAlert && (
                    <Alert className="absolute max-w-[400px] top-0 right-0 border border-green-500">
                        <CheckCircle2Icon color="green" size={24} />
                        <AlertTitle className="text-green-500"> Tài khoản đã được tạo thành công!</AlertTitle>
                    </Alert>
                )
            }
            <div className={styles.modal}>

                {/* CLOSE BUTTON */}
                <div className={styles.close} onClick={() => window.history.back()}>
                    ×
                </div>

                {/* LOGO CENTER */}
                <div className={styles.logoCenter}>
                    <img src="/images/logo.png" alt="Farmily Logo" />
                </div>


                {/* BODY */}
                <div className={styles.body}>
                    <h2 className={styles.title}>SIGN UP</h2>
                    <p className={styles.desc}>Đăng ký để có tài khoản mua sắm ngay!</p>

                    {/* Form */}
                    <form onSubmit={handleSubmit(onSubmit)}>

                        {/* Email */}
                        <div className={styles.inputGroup}>
                            <div className={styles.iconInput}>
                                <img src="/icons/mail.svg" />
                                <input
                                    placeholder="Mail"
                                    type="email"
                                    {...register("email")}
                                />
                            </div>
                            {errors.email && (
                                <p className={styles.error}>{errors.email.message}</p>
                            )}
                        </div>

                        {/* FullName */}
                        <div className={styles.inputGroup}>
                            <div className={styles.iconInput}>
                                <img src="/icons/user.svg" />
                                <input
                                    placeholder="Họ và tên"
                                    type="text"
                                    {...register("fullname")}
                                />
                            </div>
                            {errors.fullname &&
                                <p className={styles.error}>{errors.fullname.message}</p>
                            }
                        </div>

                        {/* Userame */}
                        <div className={styles.inputGroup}>
                            <div className={styles.iconInput}>
                                <img src="/icons/user.svg" />
                                <input
                                    placeholder="Username"
                                    type="text"
                                    {...register("username")}
                                />
                            </div>
                            {errors.username &&
                                <p className={styles.error}>{errors.username.message}</p>
                            }
                        </div>

                        {/* Address */}
                        <div className={styles.inputGroup}>
                            <div className={styles.iconInput}>
                                <img src="/icons/home.svg" />
                                <input
                                    placeholder="Địa chỉ nhận hàng"
                                    type="text"
                                    {...register("address")}
                                />
                            </div>
                            {errors.address &&
                                <p className={styles.error}>{errors.address.message}</p>
                            }
                        </div>

                        {/* PhoneNumber */}
                        <div className={styles.inputGroup}>
                            <div className={styles.iconInput}>
                                <img src="/icons/phone.svg" />
                                <input
                                    placeholder="Số điện thoại liên lạc"
                                    type="tel"
                                    {...register("phonenumber")}
                                />
                            </div>
                            {errors.phonenumber && (
                                <p className={styles.error}>{errors.phonenumber.message}</p>
                            )}
                        </div>

                        {/* Date of birth */}
                        <div className={styles.inputGroup}>
                            <div className={styles.iconInput}>
                                <img src="/icons/calendar.svg" />
                                <input
                                    className="text-[15px] placeholder-gray-500 placeholder-opacity-60"
                                    placeholder="Ngày sinh"
                                    type="date"
                                    required
                                    {...register("date_of_birth")}
                                />
                            </div>
                            {errors.date_of_birth && (
                                <p className={styles.error}>{errors.date_of_birth.message}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div className={styles.inputGroup}>
                            <div className={styles.iconInput}>
                                <img src="/icons/lock.svg" />
                                <input
                                    placeholder="Mật khẩu"
                                    type="password"
                                    {...register("password")}
                                />
                            </div>
                            {errors.password && (
                                <p className={styles.error}>{errors.password.message}</p>
                            )}
                        </div>

                        {/* Confirm password */}
                        <div className={styles.inputGroup}>
                            <div className={styles.iconInput}>
                                <img src="/icons/lock.svg" />
                                <input
                                    placeholder="Xác nhận mật khẩu"
                                    type="password"
                                    {...register("confirmPassword")}
                                />
                            </div>
                            {errors.confirmPassword && (
                                <p className={styles.error}>{errors.confirmPassword.message}</p>
                            )}
                        </div>

                        {/* Gender */}
                        <div className={styles.inputGroup}>
                            <label className="text-[15px] font-semibold text-gray-500 mb-5">Giới tính</label>

                            <div className="flex justify-center gap-6">
                                <label className="flex items-center gap-2 text-[15px]">
                                    <input

                                        type="radio"
                                        value="Nam"
                                        {...register("gender")}
                                    />
                                    Nam
                                </label>

                                <label className="flex items-center gap-2 text-[15px]">
                                    <input

                                        type="radio"
                                        value="Nữ"
                                        {...register("gender")}
                                    />
                                    Nữ
                                </label>

                                <label className="flex items-center gap-2 text-[15px]" >
                                    <input
                                        type="radio"
                                        value="Khác"
                                        {...register("gender")}
                                    />
                                    Khác
                                </label>
                            </div>

                            {errors.gender && (
                                <p className={styles.error}>{errors.gender.message}</p>
                            )}
                        </div>

                        <div className="my-3 flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <input type="checkbox"
                                    {...register("agreeTerms")} />
                                <Terms />
                            </div>
                            {errors.agreeTerms && (
                                <p className={styles.error}>{errors.agreeTerms.message}</p>
                            )}
                        </div>

                        <button className={styles.button} disabled={isSubmitting}>
                            {isSubmitting ? "Đang đăng ký..." : "Đăng ký tài khoản"}
                        </button>
                    </form>

                    <div className={styles.footer}>
                        Đã có tài khoản?{" "}
                        <a className={styles.link} href="/login">
                            Đăng nhập ngay!
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
