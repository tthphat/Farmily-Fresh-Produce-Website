// backend/src/services/user.service.js
import { UserRepository } from "../repositories/user.repository.js";

export const UserService = {
  async getAllUsers() {
    return await UserRepository.getAllUsers();
  },

  async getUserById(id) {
    const user = await UserRepository.getUserById(id);
    if (!user) throw new Error("User không tồn tại");
    return user;
  },

  async updateUser(id, data) {
    return await UserRepository.updateUser(id, data);
  },

  async deleteUser(id) {
    return await UserRepository.deleteUser(id);
  }
};
