// auth.controller.js
import { AuthService } from "../services/auth.service.js";

export const AuthController = {
  // =========================
  // Register
  // =========================
  async register(req, res, next) {
    try {
      const { email, password, fullname, phonenumber } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          error: "Email và password là bắt buộc",
        });
      }

      const user = await AuthService.register({
        email,
        password,
        fullname,
        phonenumber,
      });

      res.status(201).json({
        message: "Đăng ký thành công",
        user,
      });
    } catch (err) {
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

      res.json({
        message: "Đăng nhập thành công",
        ...result,
      });
    } catch (err) {
      next(err);
    }
  },
};
