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

      const { data, pagination } = await UserService.getFavorites(
        req.user.userid,
        limit,
        offset
      );

      res.json({
        data,
        pagination,
      });
    } catch (err) {
      next(err);
    }
  },

  //Add Favorite
  async addFavorite(req, res, next) {
    try {
      const userid = req.user.userid;
      const { productId } = req.body;

      if (!productId) {
        return res.status(400).json({ error: "Thiếu productId" });
      }

      const result = await UserService.addFavorite(userid, productId);

      if (result.alreadyExists) {
        return res.status(409).json({
          error: "Sản phẩm đã ở trong danh sách yêu thích",
        });
      }

      res.status(201).json({
        message: "Đã thêm sản phẩm vào yêu thích",
        favorite: result.data,
      });
    } catch (err) {
      next(err);
    }
  },

  //Remove Favorite
  async removeFavorite(req, res, next) {
    try {
      const userid = req.user.userid;
      const productId = req.params.productId;

      if (!productId) {
        return res.status(400).json({ error: "Thiếu productId" });
      }

      const result = await UserService.removeFavorite(userid, productId);

      res.json({
        message: "Đã xóa sản phẩm khỏi yêu thích",
        result,
      });
    } catch (err) {
      next(err);
    }
  },

  // Get User Contacts
  async getUserContacts(req, res, next) {
    try {
      const userid = req.user.userid;
      console.log(`[UserController] Getting contacts for userid: ${userid}`);
      const contacts = await UserService.getUserContacts(userid);
      console.log(`[UserController] Found ${contacts.length} contacts`);
      res.json(contacts);
    } catch (err) {
      next(err);
    }
  },
  //Get Shipping Info
  async getUserShippingInfo(req, res, next) {
    try {
      const userid = req.user.userid;
      const user = await UserService.getUserShippingInfo(userid);
      res.json(user);
    } catch (err) {
      console.log("Error in getProfile:", err);
      next(err);
    }
  },

  //Add Shipping Info
  async addShippingInfo(req, res, next) {
    try {
      const userid = req.user.userid;
      const body = req.body;

      const updated = await UserService.addShippingInfo(userid, body);
      res.json({
        message: "Thêm thông tin nhận hàng thành công",
        user: updated,
      });
    } catch (err) {
      console.log("Backend-user.controller Error in addShippingInfo:", err);
      next(err);
    }
  },

  //Delete Shipping Info
  async deleteShippingInfo(req, res, next) {
    try {
      const userid = req.user.userid;
      const contactid = req.params.shippingID;

      console.log(`[UserController] Deleting shipping info for userid: ${userid}, contactid: ${contactid}`);

      const deleted = await UserService.deleteShippingInfo(userid, contactid);
      res.json({
        message: "Xóa thông tin nhận hàng thành công",
      });
    } catch (err) {
      console.log("Backend-user.controller Error in deleteShippingInfo:", err);
      next(err);
    }
  },

  //Update Shipping Info
  async updateShippingInfo(req, res, next) {
    try {
      const userid = req.user.userid;
      const contactid = req.params.shippingID;
      const body = req.body;

      const updated = await UserService.updateShippingInfo(userid, contactid, body);
      res.json({
        message: "Cập nhật thông tin nhận hàng thành công",
      });
    } catch (err) {
      console.log("Backend-user.controller Error in updateShippingInfo:", err);
    }
  },

};
