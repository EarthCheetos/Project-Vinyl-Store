import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
    const { username, password } = req.body;

    try {
        const hashed = await bcrypt.hash(password, 10);
        await db.query(
            "INSERT INTO users (username, password, role) VALUES (?, ?, 'user')",
            [username, hashed]
        );
        res.json({ message: "User registered!" });

    } catch (err) {
        console.error("Register error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// LOGIN
router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    try {
        const [users] = await db.query(
            "SELECT * FROM users WHERE username = ?",
            [username]
        );

        if (users.length === 0)
            return res.status(400).json({ error: "Invalid credentials" });

        const user = users[0];

        const match = await bcrypt.compare(password, user.password);
        if (!match)
            return res.status(400).json({ error: "Invalid credentials" });

        const token = jwt.sign(
            { id: user.id, role: user.role, username: user.username },
            "SECRETKEY",
            { expiresIn: "7d" }
        );

        // ⭐ This is the fix
        return res.json({
            token,
            role: user.role,
            username: user.username
        });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

export default router;
