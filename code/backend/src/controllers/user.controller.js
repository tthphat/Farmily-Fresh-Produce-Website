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
};
