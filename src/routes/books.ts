import express from "express";
import { pool } from "../db.js";

const router = express.Router();

// GET all books with author name
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT books.*, authors.name AS author_name
      FROM books
      LEFT JOIN authors ON authors.id = books.author_id
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ADD book
router.post("/", async (req, res) => {
  const { title, author_id, published_year } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO books (title, author_id, published_year) VALUES ($1, $2, $3) RETURNING *",
      [title, author_id, published_year]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
