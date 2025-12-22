// backend/src/controllers/user.controller.js
import { UserService } from "../services/user.service.js";

export const UserController = {
  // Lấy danh sách tất cả users (Admin Only)
  async getAllUsers(req, res, next) {
    try {
      const users = await UserService.getAllUsers();
      res.json(users);
    } catch (err) {
      next(err);
    }
  },

  // Lấy 1 user theo ID
  async getUserById(req, res, next) {
    try {
      const userId = req.params.id;
      const user = await UserService.getUserById(userId);
      res.json(user);
    } catch (err) {
      next(err);
    }
  },

  // Admin cập nhật trạng thái hoặc role user
  async updateUser(req, res, next) {
    try {
      const userId = req.params.id;
      const body = req.body;

      const updated = await UserService.updateUser(userId, body);
      res.json({
        message: "Cập nhật người dùng thành công",
        user: updated,
      });
    } catch (err) {
      next(err);
    }
  },

  // Admin cập nhật status (Active / Lock)
  async updateUserStatus(req, res, next) {
    try {
      const userId = req.params.id;
      const { status } = req.body;

      if (!['Active', 'Lock'].includes(status)) {
        return res.status(400).json({ error: "Status phải là 'Active' hoặc 'Lock'" });
      }

      const updated = await UserService.updateUser(userId, { state: status });
      res.json({
        message: `Cập nhật trạng thái thành ${status} thành công`,
        user: updated,
      });
    } catch (err) {
      next(err);
    }
  },

  // Admin xóa user
  async deleteUser(req, res, next) {
    try {
      const userId = req.params.id;

      const result = await UserService.deleteUser(userId);
      res.json({
        message: "Xóa user thành công",
        result,
      });
    } catch (err) {
      next(err);
    }
  },

  // User xem chính họ
  async getMe(req, res, next) {
    try {
      // req.user phải được set trong verifyToken middleware
      res.json(req.user);
    } catch (err) {
      next(err);
    }
  },

  // User cập nhật profile của chính họ
  async updateMe(req, res, next) {
    try {
      const userId = req.user.id; // hoặc userid tùy JWT payload
      const body = req.body;

      const updated = await UserService.updateUser(userId, body);
      res.json({
        message: "Cập nhật profile thành công",
        user: updated,
      });
    } catch (err) {
      next(err);
    }
  },

  // User thay đổi mật khẩu của chính họ
  async changePassword(req, res, next) {
    try {
      const userId = req.user.userId;
      const body = req.body;

      const updated = await UserService.changePassword(userId, body.oldPassword, body.newPassword);
      res.json({
        message: "Thay đổi mật khẩu thành công",
        user: updated,
      });
    } catch (err) {
      console.log("Backend-user.controller Error in changePassword:", err);
      next(err);
    }
  },

  //Get Profile
  async getUserBasicInfo(req, res, next) {
    try {
      const userId = req.user.id;
      const user = await UserService.getUserBasicInfo(userId);
      res.json(user);
    } catch (err) {
      console.log("Error in getProfile:", err);
      next(err);
    }
  },

  //Get Full Profile
  async getUserFullInfo(req, res, next) {
    try {
      const userId = req.user.userId;
      const user = await UserService.getUserById(userId);
      res.json(user);
    } catch (err) {
      console.log("Error in getProfile:", err);
      next(err);
    }
  },

};
