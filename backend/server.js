import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import vinylRoutes from "./routes/vinyl.js";
import adminRoutes from "./routes/admin.js";
import orderRoutes from "./routes/order.js";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Fix dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// STATIC FILES
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API ROUTES
app.use("/auth", authRoutes);
app.use("/vinyl", vinylRoutes);
app.use("/admin", adminRoutes);
app.use("/orders", orderRoutes);

// ROOT ROUTE
app.get("/", (req, res) => {
  res.json({ message: "Backend working" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
