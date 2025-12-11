"use client";

import { useState } from "react";
import styles from "@/style/register/register.module.css";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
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
          <h2 className={styles.title}>SIGN UP</h2>
          <p className={styles.desc}>Đăng ký để có tài khoản mua sắm ngay!</p>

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

          {/* Name */}
          <div className={styles.inputGroup}>
            <div className={styles.iconInput}>
              <img src="/icons/user.svg" />
              <input
                placeholder="Họ và tên"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Address */}
          <div className={styles.inputGroup}>
            <div className={styles.iconInput}>
              <img src="/icons/home.svg" />
              <input
                placeholder="Địa chỉ nhận hàng"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          {/* Phone */}
          <div className={styles.inputGroup}>
            <div className={styles.iconInput}>
              <img src="/icons/phone.svg" />
              <input
                placeholder="Số điện thoại liên lạc"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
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

          <button className={styles.button}>Đăng ký tài khoản</button>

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
