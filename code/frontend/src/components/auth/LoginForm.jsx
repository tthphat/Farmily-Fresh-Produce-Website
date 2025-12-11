"use client";
import { useForm } from "react-hook-form";
import styles from "@/style/login/login.module.css";
import { LoginSchema }  from '@/lib/login.schema.js';
import { zodResolver } from "@hookform/resolvers/zod";


export default function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(LoginSchema),
    });

    async function onSubmit(data) {
        console.log("Login data:", data);

        const res = await fetch("/api/auth/login", {
            method: "POST",
            body: JSON.stringify(data),
            headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) {
            alert("Sai email hoặc mật khẩu!");
            return;
        }

        window.location.href = "/";
    }

    return (
        <div className={styles.container}>
            <div className={styles.modal}>
                
                {/* CLOSE BUTTON */}
                <div className={styles.close} onClick={() => window.history.back()}>
                ×
                </div>

                {/* LOGO CENTER */}
                <div className={styles.logoCenter}>
                <img src="/logo.svg" alt="Farmily Logo" />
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
                    <button className={styles.button} disabled={isSubmitting}>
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
