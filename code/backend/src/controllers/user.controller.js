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
      const userid = req.params.id;
      const user = await UserService.getUserById(userid);
      res.json(user);
    } catch (err) {
      next(err);
    }
  },

  // Admin cập nhật trạng thái hoặc role user
  async updateUser(req, res, next) {
    try {
      const userid = req.params.id;
      const body = req.body;

      const updated = await UserService.updateUser(userid, body);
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
      const userid = req.params.id;

      const result = await UserService.deleteUser(userid);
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
      const userid = req.user.userid; // hoặc userid tùy JWT payload
      const body = req.body;

      const updated = await UserService.updateUser(userid, body);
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
      const userid = req.user.userid;
      const body = req.body;

      const updated = await UserService.changePassword(userid, body.oldPassword, body.newPassword);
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
      const userid = req.user.userid;
      const user = await UserService.getUserBasicInfo(userid);
      res.json(user);
    } catch (err) {
      console.log("Error in getProfile:", err);
      next(err);
    }
  },

  //Get Full Profile
  async getUserFullInfo(req, res, next) {
    try {
      const userid = req.user.userid;
      const user = await UserService.getUserById(userid);
      res.json(user);
    } catch (err) {
      console.log("Error in getProfile:", err);
      next(err);
    }
  },

  //Update Profile
  async updateProfile(req, res, next) {
    try {
      const userid = req.user.userid;
      const body = req.body;

      const updated = await UserService.updateUser(userid, body);
      res.json({
        message: "Cập nhật profile thành công",
        user: updated,
      });
    } catch (err) {
      console.log("Backend-user.controller Error in updateProfile:", err);
      next(err);
    }
  },

  //Get Favorite
  async getFavorites(req, res, next) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const { data, total } = await UserService.getFavorites(
        req.user.userid,
        limit,
        offset
      );

      res.json({
        data,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (err) {
      next(err);
    }
  },

};
