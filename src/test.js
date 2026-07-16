import * as note from "./notes.js";

const db = await note.getAllNotes();
console.log(db.notes.length);
