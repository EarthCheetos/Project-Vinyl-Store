import path from "path";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import vinylRoutes from "./routes/vinyl.js";   // ✅ Add vinyl routes
import orderRoutes from "./routes/order.js";   // ✅ Add cart/order routes

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ---------------------------
// API ROUTES
// ---------------------------
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/vinyls", vinylRoutes);     // ✅ Required for vinyl list
app.use("/api/orders", orderRoutes); 
    // ✅ Required for cart & checkout

// ---------------------------
// Static file route (uploads)
// ---------------------------
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ---------------------------
// Test Route
// ---------------------------
app.get("/", (req, res) => {
  res.send("Vinyl Store Backend Running");
});

// ---------------------------
// Server Start
// ---------------------------
const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
