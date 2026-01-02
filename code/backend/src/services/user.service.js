// backend/src/services/user.service.js
import { UserRepository } from "../repositories/user.repository.js";
import bcrypt from "bcrypt";

export const UserService = {

  //Get all users
  async getAllUsers() {
    return await UserRepository.getAllUsers();
  },

  //Get user by id
  async getUserById(id) {
    const user = await UserRepository.getUserById(id);
    if (!user) throw new Error("User không tồn tại");
    return user;
  },

  //Get user basic info
  async getUserBasicInfo(token) {
    const user = await UserRepository.getUserBasicInfo(token);
    if (!user) throw new Error("User không tồn tại");
    return user;
  },

  //Update user
  async updateUser(userid, data) {
    return await UserRepository.updateUser(userid, data);
  },

  //Change password
  async changePassword(userid, oldPassword, newPassword) {
    const user = await UserRepository.findById(userid);

    if (!user) throw new Error("User not found");

    const match = await bcrypt.compare(oldPassword, user.lockedpassword);
    if (!match) throw new Error("Mật khẩu cũ không đúng");

    const hashed = await bcrypt.hash(newPassword, 10);

    await UserRepository.updateUser(userid, { lockedpassword: hashed });
  },

  //Delete user
  async deleteUser(userid) {
    return await UserRepository.deleteUser(userid);
  },

  //Get favorite
  async getFavorites(userid, limit, offset) {
    return await UserRepository.getFavorites(userid, limit, offset);
  },

  //Get shipping info
  async getUserShippingInfo(userid) {
    return await UserRepository.getUserShippingInfo(userid);
  },

  //Add shipping info
  async addShippingInfo(userid, data) {
    return await UserRepository.addShippingInfo(userid, data);
  },

  //Delete shipping info
  async deleteShippingInfo(userid, contactid) {
    return await UserRepository.deleteShippingInfo(userid, contactid);
  },

  //Update shipping info
  async updateShippingInfo(userid, contactid, data) {
    return await UserRepository.updateShippingInfo(userid, contactid, data);
  },

  //Add favorite
  async addFavorite(userid, productid) {
    return await UserRepository.addFavorite(userid, productid);
  },

  //Remove favorite
  async removeFavorite(userid, productid) {
    return await UserRepository.removeFavorite(userid, productid);
  },

  // Get user contacts
  async getUserContacts(userid) {
    return await UserRepository.getUserContacts(userid);
  }
};
