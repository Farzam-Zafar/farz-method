#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const src = path.join(__dirname, "..", "FARZ-method.md");
const dir = path.join(process.cwd(), "farz");
const dest = path.join(dir, "FARZ-method.md");

if (fs.existsSync(dest) && !process.argv.includes("--force")) {
  console.log("farz/FARZ-method.md already exists. Re-run with --force to overwrite.");
  process.exit(0);
}

fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(src, dest);

console.log(`
  FARZ installed -> farz/FARZ-method.md

  Next:
    1. Open Claude Code in this folder
    2. Attach farz/FARZ-method.md
    3. Type /farz and describe your idea

  Personas: /ba /pm /architect /qa /dev /ux /data /it /platform
`);
