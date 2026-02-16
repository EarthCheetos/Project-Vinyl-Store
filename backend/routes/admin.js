import express from "express";
import db from "../db.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();

// --------------------------------------------
// IMAGE UPLOAD CONFIG (multer)
// --------------------------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save to /uploads folder
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

const upload = multer({ storage });

// --------------------------------------------------
// USERS: GET ALL
// --------------------------------------------------
router.get("/users", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, username, role FROM users");
    res.json(rows);
  } catch (err) {
    console.error("Get users error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --------------------------------------------------
// USERS: UPDATE USERNAME
// --------------------------------------------------
router.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { username } = req.body;

  try {
    await db.query("UPDATE users SET username = ? WHERE id = ?", [
      username,
      id,
    ]);
    res.json({ message: "User updated" });
  } catch (err) {
    console.error("Update user error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --------------------------------------------------
// USERS: DELETE
// --------------------------------------------------
router.delete("/users/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await db.query("DELETE FROM users WHERE id = ?", [id]);
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error("Delete user error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --------------------------------------------------
// VINYLS: GET ALL
// --------------------------------------------------
router.get("/vinyls", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM vinyls");
    res.json(rows);
  } catch (err) {
    console.error("Get vinyls error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --------------------------------------------------
// VINYLS: ADD NEW (with image upload)
// --------------------------------------------------
router.post("/vinyls", upload.single("image"), async (req, res) => {
  const { title, artist, price } = req.body;

  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    await db.query(
      "INSERT INTO vinyls (title, artist, price, image) VALUES (?, ?, ?, ?)",
      [title, artist, price, imagePath]
    );

    res.json({ message: "Vinyl created" });
  } catch (err) {
    console.error("Create vinyl error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --------------------------------------------------
// VINYLS: UPDATE (with optional new image)
// --------------------------------------------------
router.put("/vinyls/:id", upload.single("image"), async (req, res) => {
  const { id } = req.params;
  const { title, artist, price } = req.body;

  try {
    let imageQuery = "";
    let params = [title, artist, price];

    if (req.file) {
      const newImage = `/uploads/${req.file.filename}`;
      imageQuery = ", image = ?";
      params.push(newImage);

      // ❗ Remove old image from filesystem
      const [oldRows] = await db.query(
        "SELECT image FROM vinyls WHERE id = ?",
        [id]
      );

      if (oldRows.length > 0) {
        const oldImage = oldRows[0].image;
        if (oldImage && fs.existsSync("." + oldImage)) {
          fs.unlinkSync("." + oldImage);
        }
      }
    }

    params.push(id);

    await db.query(
      `UPDATE vinyls SET title = ?, artist = ?, price = ? ${imageQuery} WHERE id = ?`,
      params
    );

    res.json({ message: "Vinyl updated" });
  } catch (err) {
    console.error("Update vinyl error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --------------------------------------------------
// VINYLS: DELETE
// --------------------------------------------------
router.delete("/vinyls/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // delete associated image file
    const [rows] = await db.query("SELECT image FROM vinyls WHERE id = ?", [
      id,
    ]);

    if (rows.length > 0) {
      const image = rows[0].image;
      if (image && fs.existsSync("." + image)) {
        fs.unlinkSync("." + image);
      }
    }

    await db.query("DELETE FROM vinyls WHERE id = ?", [id]);
    res.json({ message: "Vinyl deleted" });
  } catch (err) {
    console.error("Delete vinyl error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
