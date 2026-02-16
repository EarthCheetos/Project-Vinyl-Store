import express from "express";
import mysql from "mysql2";

const router = express.Router();

// Create DB connection inside router
const db = mysql.createConnection({
  host: "db",
  user: "root",
  password: "rootpass",
  database: "vinyl_db",
});

// GET all vinyls
router.get("/", (req, res) => {
  db.query("SELECT * FROM vinyls", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// POST create new vinyl
router.post("/", (req, res) => {
  const { title, artist, price } = req.body;

  db.query(
    "INSERT INTO vinyls (title, artist, price) VALUES (?,?,?)",
    [title, artist, price],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Vinyl added" });
    }
  );
});

// PUT update vinyl
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, artist, price } = req.body;

  // Build dynamic query
  let fields = [];
  let values = [];

  if (title !== undefined) {
    fields.push("title = ?");
    values.push(title);
  }

  if (artist !== undefined) {
    fields.push("artist = ?");
    values.push(artist);
  }

  if (price !== undefined) {
    fields.push("price = ?");
    values.push(price);
  }

  if (fields.length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }

  values.push(id); // last param is WHERE id = ?

  const sql = `UPDATE vinyls SET ${fields.join(", ")} WHERE id = ?`;

  db.query(sql, values, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({ message: "Updated" });
  });
});


// DELETE vinyl
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM vinyls WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Vinyl deleted" });
    }
  );
});

export default router;
