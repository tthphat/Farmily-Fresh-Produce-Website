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

  async updateUser(id, data) {
    return await UserRepository.updateUser(id, data);
  },

  async changePassword(userId, oldPassword, newPassword) {
    const user = await UserRepository.findById(userId);
    console.log("Backend-user.service Error in changePassword: user: ", user);

    if (!user) throw new Error("User not found");
    console.log("Backend-user.service Error in changePassword: old pass ", oldPassword);
    console.log("Backend-user.service Error in changePassword: user.lockedpassword ", user.lockedpassword);
    console.log("Backend-user.service Error in changePassword: typeof old pass ", typeof oldPassword);
    console.log("Backend-user.service Error in changePassword: typeof user.lockedpassword ", typeof user.lockedpassword);

    const match = await bcrypt.compare(oldPassword, user.lockedpassword);
    console.log("Backend-user.service Error in changePassword: match: ", match);
    if (!match) throw new Error("Mật khẩu cũ không đúng");

    const hashed = await bcrypt.hash(newPassword, 10);

    await UserRepository.updateUser(userId, { lockedpassword: hashed });
  },


  async deleteUser(id) {
    return await UserRepository.deleteUser(id);
  }
};
