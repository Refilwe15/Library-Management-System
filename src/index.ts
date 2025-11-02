import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import authorsRouter from "./routes/authors.js"; 
import booksRouter from "./routes/books.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true }));

app.use("/authors", authorsRouter);
app.use("/books", booksRouter);

const port = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(port, () =>
  console.log(`Server running on http://localhost:${port}`)
);
