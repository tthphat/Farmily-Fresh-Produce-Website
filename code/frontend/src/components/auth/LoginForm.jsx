"use client";
import { useForm } from "react-hook-form";
import styles from "@/style/login/login.module.css";
import { LoginSchema } from '@/lib/login.schema.js';
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";


export default function LoginForm() {
    const { login } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError
    } = useForm({
        resolver: zodResolver(LoginSchema),
    });


    const onSubmit = async (data) => {
        try {
            await login(data.email, data.password);
        } catch (error) {
            const msg = error.message ?? "Sai email hoặc mật khẩu";

            // đưa lỗi vào react-hook-form
            setError("email", {
                type: "manual",
                message: msg,
            });
        }
    };


    return (
        <div className={styles.container}>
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
                    <h2 className={styles.title}>SIGN IN</h2>
                    <p className={styles.desc}>Đăng nhập để mua sắm ngay!</p>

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

                        {/* Button login */}
                        <button type="submit" className={styles.button} disabled={isSubmitting}>
                            {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập tài khoản"}
                        </button>
                    </form>

                    {/* Forgot password */}
                    <div className={styles.forgotWrapper}>
                        <a className={styles.forgot} href="/forgot-password">
                            Quên mật khẩu?
                        </a>
                    </div>

                    <div className={styles.footer}>
                        Chưa có tài khoản?{" "}
                        <a className={styles.link} href="/register">
                            Đăng ký ngay!
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
