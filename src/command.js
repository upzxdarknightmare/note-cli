#!/usr/bin/env node
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import * as note from "./notes.js";
import { startServer } from "../server.js";
yargs(hideBin(process.argv))
  .command(
    `add <text>`,
    `add note content and tags`,
    (y) => {
      y.option("tags", {
        type: "array",
        demandOption: true,
        describe: "tags เช่น --tages study work",
      });
    },
    async (argv) => {
      const createNote = await note.newNote(argv.tags, argv.text);
      console.log(`added`, createNote);
    },
  )
  .command(
    `list`,
    `show all notes`,
    () => {},
    async () => {
      const db = await note.getAllNotes();
      db.notes.forEach((note, i) =>
        console.log(`${i + 1} : ${JSON.stringify(note)}`),
      );
    },
  )
  .command(
    `find <id>`,
    `find note by id`,
    () => {},
    async (argv) => {
      const found = await note.findByID(argv.id);
      console.log(found);
    },
  )
  .command(
    `delete <id>`,
    `delete note by id`,
    () => {},
    async (argv) => {
      const removed = await note.deleteByID(argv.id);
      console.log(
        removed ? `deleted id ${removed}` : `not found id ${argv.id}`,
      );
    },
  )
  .command(
    `start`,
    `start web server to view notes`,
    () => {},
    () => {
      startServer();
    },
  )
  .demandCommand()
  .version(false)
  .help()
  .parse();
