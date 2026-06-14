import express from "express";
import { connectToDatabase } from "../db.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const db = await connectToDatabase();
  const { email } = req.body;

  const user = await db.collection("users").findOne({ email });

  if (!user) return res.status(404).send("User not found");

  res.json(user);
});

export default router;
