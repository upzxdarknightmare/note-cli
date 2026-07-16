import fs from "node:fs/promises";
import { get } from "node:https";

const DB_PATH = new URL("./db.json", import.meta.url).pathname;

export const getDb = async () => {
  const db = await fs.readFile(DB_PATH, "utf-8");
  return JSON.parse(db);
};

export const saveDb = async (db) => {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
  return db;
};

export const insertDB = async (data) => {
  const db = await getDb();
  db.notes.push(data);
  await saveDb(db);
  return data;
};
