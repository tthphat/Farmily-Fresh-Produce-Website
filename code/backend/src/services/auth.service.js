import bcrypt from "bcrypt";
import { AuthRepository } from "../repositories/auth.repository.js";
import { signToken } from "../utils/jwt.js";

export const AuthService = {
  async login(email, password) {
    const user = await AuthRepository.findByEmail(email);
    if (!user) throw new Error("User not found");

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new Error("Invalid credentials");

    const token = signToken({ id: user.id, email: user.email });

    return { user, token };
  },

  async register(data) {
    const hashed = await bcrypt.hash(data.password, 10);

    return await AuthRepository.create({
      ...data,
      password: hashed
    });
  }
};
