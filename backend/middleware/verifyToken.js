import jwt from "jsonwebtoken";

export default function verifyToken(req, res, next) {
  if (req.method === "OPTIONS") {
    return next();
  }

  const raw = req.header("Authorization");

  console.log("Incoming Authorization header:", raw);

  if (!raw) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = raw.startsWith("Bearer ") ? raw.slice(7) : raw;

  try {
    // USE CORRECT SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (err) {
    console.error("Token verify error:", err);
    return res.status(403).json({ message: "Invalid token" });
  }
}
