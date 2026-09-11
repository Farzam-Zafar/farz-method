#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const root = path.join(__dirname, "..");
const dir = path.join(process.cwd(), "farz");
const dest = path.join(dir, "FARZ-method.md");

if (fs.existsSync(dest) && !process.argv.includes("--force")) {
  console.log("farz/ already exists. Re-run with --force to overwrite.");
  process.exit(0);
}

const arg = (flag) => {
  const i = process.argv.indexOf(flag);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : null;
};
const flagName = arg("--name");
const flagProject = arg("--project");

const rl = process.stdin.isTTY && !(flagName && flagProject)
  ? readline.createInterface({ input: process.stdin, output: process.stdout })
  : null;

const ask = (q) =>
  rl ? new Promise((res) => rl.question(q, (a) => res(a.trim()))) : Promise.resolve("");

(async () => {
  const name = flagName || (await ask("\n  What should the crew call you? "));
  const kind = flagProject || (await ask("  Is this a new project or an existing one? (new/existing) "));
  if (rl) rl.close();

  const answered = kind.length > 0;
  const existing = /^e/i.test(kind);

  fs.mkdirSync(dir, { recursive: true });
  for (const sub of ["docs", "epics", "stories"]) {
    const p = path.join(dir, sub);
    fs.mkdirSync(p, { recursive: true });
    fs.writeFileSync(path.join(p, ".gitkeep"), "");
  }
  fs.copyFileSync(path.join(root, "FARZ-method.md"), dest);
  fs.cpSync(path.join(root, "agents"), path.join(dir, "agents"), { recursive: true });
  fs.cpSync(path.join(root, "templates"), path.join(dir, "templates"), { recursive: true });

  fs.writeFileSync(
    path.join(dir, "PROFILE.md"),
    `# Profile

    name:    ${name || "[UNANSWERED: what should the crew call you?]"}
    project: ${answered ? (existing ? "brownfield — code already exists" : "greenfield — nothing built yet") : "[UNANSWERED: greenfield or brownfield?]"}

Address this person by name. ${answered ? "Question zero is answered above — do not re-ask it." : "Question zero is unanswered — ask it first."}

${answered && existing
  ? "Because this is brownfield, the BA must produce `PROJECT-CONTEXT.md` by reading the codebase before any other document. See the project analysis section of FARZ-method.md."
  : answered
  ? "Because this is greenfield, there is no codebase to analyse. Start with the problem."
  : "Establish the project type before anything else."}
`
  );

  console.log(`
  FARZ installed -> farz/

    FARZ-method.md    protocol and rules
    PROFILE.md        your name and project type
    agents/           nine specialists, one file each
    templates/        the shape of each document
    docs/             where the documents get written
    epics/            filled once the PRD is stable
    stories/          filled once each epic is agreed

  Next:
    1. Open Claude Code in this folder
    2. Attach farz/FARZ-method.md
    3. Type /farz${answered && existing ? " — the BA will read your codebase first" : " and describe your idea"}

  Personas: /ba /pm /architect /qa /dev /ux /data /it /platform
`);
})();
