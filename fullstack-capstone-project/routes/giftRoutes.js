import express from "express";
import { connectToDatabase } from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const db = await connectToDatabase();
  const gifts = await db.collection("gifts").find().toArray();
  res.json(gifts);
});

router.get("/:id", async (req, res) => {
  const db = await connectToDatabase();
  const gift = await db.collection("gifts").findOne({ id: req.params.id });
  res.json(gift);
});

export default router;
