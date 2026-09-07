#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dir = path.join(process.cwd(), "farz");
const dest = path.join(dir, "FARZ-method.md");

if (fs.existsSync(dest) && !process.argv.includes("--force")) {
  console.log("farz/ already exists. Re-run with --force to overwrite.");
  process.exit(0);
}

fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(path.join(root, "FARZ-method.md"), dest);
fs.cpSync(path.join(root, "agents"), path.join(dir, "agents"), { recursive: true });

console.log(`
  FARZ installed -> farz/

    FARZ-method.md    protocol and rules
    agents/           nine specialists, one file each

  Next:
    1. Open Claude Code in this folder
    2. Attach farz/FARZ-method.md
    3. Type /farz and describe your idea

  Personas: /ba /pm /architect /qa /dev /ux /data /it /platform
`);
