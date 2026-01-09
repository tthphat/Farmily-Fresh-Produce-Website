import jwt from "jsonwebtoken";

export function verifyToken(req, res, next) {
  // const header = req.headers["authorization"];
  const header = req.cookies.access_token;

  console.log("Backend-auth.middleware.js-verifyToken: ", header);

  if (!header) return res.status(401).json({ error: "Missing token" });

  // const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(header, process.env.JWT_SECRET);
    req.user = decoded; // { userid, role, email }
    console.log("Backend-auth.middleware.js-verifyToken: ", decoded);
    next();
  } catch (err) {
    console.log("Backend-auth.middleware.js-verifyToken: ", err);
    res.status(401).json({ error: "Invalid token" });
  }
}
