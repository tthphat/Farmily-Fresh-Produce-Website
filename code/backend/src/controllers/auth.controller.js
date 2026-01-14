// auth.controller.js
import { AuthService } from "../services/auth.service.js";

export const AuthController = {
  // =========================
  // Register
  // =========================
  async register(req, res, next) {
    try {
      const { email, password, fullname, phonenumber, address, gender, username, date_of_birth } = req.body;

      // console.log("Backend-auth.controller Register input:", {
      //   email,
      //   fullname,
      //   phonenumber,
      //   address,
      //   gender,
      //   username,
      //   date_of_birth,
      // });

      if (!email || !password) {
        return res.status(400).json({
          error: "Email và password là bắt buộc",
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          error: "Mật khẩu phải có ít nhất 6 ký tự",
        });
      }

      // console.log("Backend-auth.controller Register attempt:", {
      //   email,
      //   fullname,
      //   phonenumber,
      //   address,
      //   gender,
      //   username,
      //   date_of_birth,
      // });

      const result = await AuthService.register({
        email,
        password,
        username,
        fullname,
        phonenumber,
        address,
        gender,
        date_of_birth,
      });

      // res.cookie("access_token", result.token, {
      //   httpOnly: true,
      //   secure: false,      // localhost
      //   sameSite: "lax",
      // });

      res.status(201).json({
        message: "Đăng ký thành công",
        user: result.user,
      });
    } catch (err) {
      if (err.message === "email đã tồn tại") {
        return res.status(409).json({
          error: "Email này đã tồn tại trong hệ thống",
        });
      }
      next(err);
    }
  },

  // =========================
  // Verify email register
  // =========================
  async verifyEmail(req, res, next) {
    try {
      const { email, otp } = req.body;

      if (!email || !otp) {
        return res.status(400).json({
          error: "Email và OTP là bắt buộc",
        });
      }

      const result = await AuthService.verifyEmail({ email, otp });

      res.cookie("access_token", result.token, {
        httpOnly: true,
        secure: false,      // localhost
        sameSite: "lax",
      });

      res.json({
        message: "Đăng ký thành công",
        user: result.user,
      });
    } catch (err) {
      if (
        err.message === "Email không tồn tại" ||
        err.message.includes("OTP không đúng") ||
        err.message.includes("OTP đã hết hạn") ||
        err.message.includes("Quá số lần thử")
      ) {
        return res.status(400).json({
          error: err.message,
        });
      }
      next(err);
    }
  },

  // =========================
  // Login
  // =========================
  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          error: "Email và password là bắt buộc",
        });
      }

      const result = await AuthService.login({ email, password });

      res.cookie("access_token", result.token, {
        httpOnly: true,
        secure: false,      // localhost
        sameSite: "lax",
      });

      res.json({
        message: "Đăng nhập thành công",
        user: result.user,
      });
    } catch (err) {
      next(err);
    }
  },

  // =========================
  // Logout
  // =========================
  async logout(req, res, next) {
    try {
      res.clearCookie("access_token", {
        httpOnly: true,
        sameSite: "lax",
        secure: false, // true khi production
      });

      res.json({
        message: "Đăng xuất thành công",
      });
    } catch (err) {
      next(err);
    }
  },

  // forgot password
  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          error: "Email là bắt buộc",
        });
      }

      const result = await AuthService.forgotPassword({ email });

      res.json({
        message: "Gửi email thành công",
      });
    } catch (err) {
      next(err);
    }
  },

  // =========================
  // Verify OTP
  // =========================
  async verifyOtp(req, res, next) {
    try {
      const { email, otp } = req.body;

      if (!otp) {
        return res.status(400).json({
          error: "OTP là bắt buộc",
        });
      }

      const result = await AuthService.verifyOtp({ email, otp });

      res.json({
        ...result,
      });
    } catch (err) {
      next(err);
    }
  },

  // reset password
  async resetPassword(req, res, next) {
    try {
      const { resetToken, password } = req.body;

      if (!password) {
        return res.status(400).json({
          error: "Mật khẩu mới là bắt buộc",
        });
      }

      await AuthService.resetPassword({ resetToken, password });

      res.json({
        message: "Đổi mật khẩu thành công",
      });
    } catch (err) {
      next(err);
    }
  },

  // Resend OTP
  async resendOtp(req, res, next) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          error: "Email là bắt buộc",
        });
      }

      await AuthService.resendOtp({ email });

      res.json({
        message: "Gửi mã thành công",
      });
    } catch (err) {
      next(err);
    }
  },

};
