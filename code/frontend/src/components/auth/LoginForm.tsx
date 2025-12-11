"use client";

import { useState } from "react";
import styles from "@/style/login/login.module.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

          {/* Email */}
          <div className={styles.inputGroup}>
            <div className={styles.iconInput}>
              <img src="/icons/mail.svg" />
              <input
                placeholder="Mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}
          <div className={styles.inputGroup}>
            <div className={styles.iconInput}>
              <img src="/icons/lock.svg" />
              <input
                placeholder="Mật khẩu"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button className={styles.button}>Đăng nhập tài khoản</button>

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
