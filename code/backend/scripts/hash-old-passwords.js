import bcrypt from "bcrypt";
import { supabase } from "../src/config/supabase.js";

async function hashOldPasswords() {
  console.log("🔍 Đang lấy danh sách user...");

  const { data: users, error } = await supabase
    .from("User")
    .select("userid, lockedpassword");

  if (error) {
    console.error("❌ Lỗi lấy user:", error);
    return;
  }

  for (const user of users) {
    const password = user.lockedpassword;

    // bcrypt hash luôn dài > 30
    if (!password || password.length < 30) {
      console.log(`🔑 Hash password cho userid=${user.userid}`);

      const hashed = await bcrypt.hash(password, 10);

      await supabase
        .from("User")
        .update({ lockedpassword: hashed })
        .eq("userid", user.userid);
    }
  }

  console.log("✅ HOÀN TẤT: Đã hash toàn bộ password cũ");
}

hashOldPasswords();
