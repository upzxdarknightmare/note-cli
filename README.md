# note-cli

A tiny note-taking CLI built to practice **yargs** — pure Node.js, no frameworks, just a `db.json` file for storage.

## Setup

```bash
npm install
npm link          # register the `note` command globally
```

## Usage

```bash
note add "read a book" --tags study work
note list
note find <id>
note delete <id>
note --help
```

Just a fun project for learning — not meant for real use.
