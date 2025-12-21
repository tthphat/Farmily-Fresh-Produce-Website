// backend/src/services/user.service.js
import { UserRepository } from "../repositories/user.repository.js";
import bcrypt from "bcrypt";

export const UserService = {
  async getAllUsers() {
    return await UserRepository.getAllUsers();
  },

  async getUserById(id) {
    const user = await UserRepository.getUserById(id);
    if (!user) throw new Error("User không tồn tại");
    return user;
  },

  async getUserBasicInfo(token) {
    const user = await UserRepository.getUserBasicInfo(token);
    if (!user) throw new Error("User không tồn tại");
    return user;
  },

  async updateUser(userid, data) {
    return await UserRepository.updateUser(userid, data);
  },

  async changePassword(userid, oldPassword, newPassword) {
    const user = await UserRepository.findById(userid);

    if (!user) throw new Error("User not found");

    const match = await bcrypt.compare(oldPassword, user.lockedpassword);
    if (!match) throw new Error("Mật khẩu cũ không đúng");

    const hashed = await bcrypt.hash(newPassword, 10);

    await UserRepository.updateUser(userid, { lockedpassword: hashed });
  },


  async deleteUser(userid) {
    return await UserRepository.deleteUser(userid);
  }
};
