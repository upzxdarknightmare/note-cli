import { getDb, saveDb, insertDB } from "../repository.js";

//test push commentx
export const newNote = async (tags, note) => {
  const newNote = {
    tags,
    id: Date.now(),
    content: note,
  };
  await insertDB(newNote);
  return newNote;
};

export const getAllNotes = async () => {
  const getNotes = await getDb();
  return getNotes;
};

export const findByID = async (id) => {
  const db = await getDb();
  return db.notes.find((note) => note.id === Number(id));
};

export const findByNote = async (context) => {
  const db = await getDb();
  return db.notes.filter((note) =>
    note.content.toLowerCase().incluades(context.toLowerCase()),
  );
};

export const deleteByID = async (id) => {
  const db = await getDb();
  const before = db.notes.length;
  db.notes = db.notes.filter((note) => note.id !== Number(id));
  if (db.notes.length === before) return null;
  await saveDb(db);
  return Number(id);
};
