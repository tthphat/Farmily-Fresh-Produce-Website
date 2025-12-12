import bcrypt from "bcrypt";
import { AuthRepository } from "../repositories/auth.repository.js";
import { signToken } from "../utils/jwt.js";

export const AuthService = {
  async login(email, password) {
    const { data: user } = await AuthRepository.findUserByEmail(email);
    if (!user) throw new Error("Email không tồn tại");

    const compare = await bcrypt.compare(password, user.lockedpassword);
    if (!compare) throw new Error("Sai mật khẩu");

    const token = signToken({
      userId: user.userid,
      role: user.role,
      nickname: user.nickname,
      email: user.email,
    });

    return { token, user };
  },

  async register(body) {
    const hashed = await bcrypt.hash(body.password, 10);

    const newUser = {
      NickName: body.nickname,
      RealName: body.realname,
      Email: body.email,
      PhoneNumber: body.phone,
      Address: body.address,
      LockedPassword: hashed,
      Role: "User",
      State: "Offline",
    };

    const { data, error } = await AuthRepository.createUser(newUser);

    if (error) throw new Error(error.message);

    return data;
  },
};
