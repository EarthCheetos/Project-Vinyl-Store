import jwt from "jsonwebtoken";

export default function auth(req, res, next) {
  console.log("🔥 Incoming Auth Header:", req.headers["authorization"]);

  const header = req.headers["authorization"];

  if (!header) {
    console.log("❌ No authorization header received");
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];
  console.log("🔑 Extracted token:", token);

  try {
    // 🔥 FIXED — use the same secret as login
    const decoded = jwt.verify(token, "SECRETKEY"); 

    console.log("✅ Token decoded:", decoded);

    req.user = decoded;
    next();
  } catch (err) {
    console.log("❌ Token verification error:", err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
}
