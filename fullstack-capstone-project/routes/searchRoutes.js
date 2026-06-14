import express from "express";
import { connectToDatabase } from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const db = await connectToDatabase();
  const { category } = req.query;

  const results = await db.collection("gifts").find({ category }).toArray();

  res.json(results);
});

export default router;
