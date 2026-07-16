import http from "node:http";
import * as note from "./src/notes.js";
const server = http.createServer(async (req, res) => {
  const db = await note.getAllNotes();
  const rows = db.notes;
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  const data = rows
    .map(
      (note, i) =>
        `<li>${note.content} <small>#${note.tags.join(" #")}</small></li>`,
    )
    .join("");
  res.end(`<h1>Notes</h1><ul>${data}</ul>`);
});

export const startServer = (port = 4001) => {
  server.listen(port, () => {
    console.log(`server start → http://localhost:${port}`);
  });
};
