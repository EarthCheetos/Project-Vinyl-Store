import express from "express";
import db from "../db.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// ------------------------------------------------------
// ADD TO CART (order with pending status)
// ------------------------------------------------------
router.post("/", authMiddleware, (req, res) => {
  const user_id = req.user.id;
  const { vinyl_id, quantity } = req.body;

  if (!vinyl_id || !quantity) {
    return res.status(400).json({ error: "vinyl_id and quantity required" });
  }

  db.query(
    "INSERT INTO orders (user_id, vinyl_id, quantity, status) VALUES (?, ?, ?, 'pending')",
    [user_id, vinyl_id, quantity],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Added to cart", order_id: result.insertId });
    },
  );
});

// ------------------------------------------------------
// GET ALL ITEMS IN CART (pending orders)
// URL: /orders/my-orders
// ------------------------------------------------------
router.get("/my-orders", authMiddleware, (req, res) => {
  const user_id = req.user.id;

  const sql = `
  SELECT 
    o.id AS order_id,
    o.quantity, 
    o.vinyl_id,
    v.title, 
    v.artist, 
    v.price, 
    v.image
  FROM orders o
  JOIN vinyls v ON o.vinyl_id = v.id
  WHERE o.user_id = ? AND o.status = 'pending'
`;

  db.query(sql, [user_id], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

// ------------------------------------------------------
// REMOVE ITEM FROM CART
// URL: /orders/remove/:id
// ------------------------------------------------------
router.delete("/remove/:id", authMiddleware, (req, res) => {
  const orderId = req.params.id;
  const userId = req.user.id;

  db.query(
    "DELETE FROM orders WHERE id = ? AND user_id = ? AND status = 'pending'",
    [orderId, userId],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Item not found or already paid" });
      }

      res.json({ message: "Item removed from cart" });
    },
  );
});

// ------------------------------------------------------
// CHECKOUT (marks all pending orders as paid)
// URL: /orders/checkout
// ------------------------------------------------------
router.put("/checkout", authMiddleware, (req, res) => {
  const userId = req.user.id;

  db.query(
    "UPDATE orders SET status = 'paid' WHERE user_id = ? AND status = 'pending'",
    [userId],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Payment successful — order completed!" });
    },
  );
});

export default router;
