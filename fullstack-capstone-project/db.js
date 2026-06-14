import { MongoClient } from "mongodb";

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

export async function connectToDatabase() {
  await client.connect();
  const db = client.db("giftDB");
  return db;
}
