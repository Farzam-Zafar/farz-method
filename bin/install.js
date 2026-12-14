#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const root = path.join(__dirname, "..");

const arg = (flag) => {
  const i = process.argv.indexOf(flag);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : null;
};
const flagName = arg("--name");
const flagProject = arg("--project");
const flagDir = arg("--dir");

const rl = process.stdin.isTTY && !(flagName && flagProject && flagDir)
  ? readline.createInterface({ input: process.stdin, output: process.stdout })
  : null;

const ask = (q) =>
  rl ? new Promise((res) => rl.question(q, (a) => res(a.trim()))) : Promise.resolve("");

(async () => {
  const name = flagName || (await ask("\n  What should the crew call you? "));
  const kind = flagProject || (await ask("  Is this a new project or an existing one? (new/existing) "));
  const where =
    flagDir ||
    (await ask(`  Where should farz/ go? (enter for ${process.cwd()}) `));
  if (rl) rl.close();

  const base = where ? path.resolve(where) : process.cwd();

  if (!fs.existsSync(base)) {
    console.error(`\n  That folder does not exist: ${base}\n  Create it first, or pass a path that does.\n`);
    process.exit(1);
  }

  const dir = path.join(base, "farz");
  const dest = path.join(dir, "FARZ-method.md");

  if (fs.existsSync(dest) && !process.argv.includes("--force")) {
    console.log(`\n  farz/ already exists at ${dir}\n  Re-run with --force to overwrite.\n`);
    process.exit(0);
  }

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

  // Slash commands for Claude Code, so /farz, /ba … work without the plugin.
  const cmdSrc = path.join(root, "commands");
  const cmdDest = path.join(base, ".claude", "commands");
  fs.mkdirSync(cmdDest, { recursive: true });
  const skipped = [];
  for (const f of fs.readdirSync(cmdSrc)) {
    if (!f.endsWith(".md") || f === "init.md") continue;
    const out = path.join(cmdDest, f);
    // Keep a user's own command of the same name; refresh files FARZ wrote before.
    if (fs.existsSync(out) && !process.argv.includes("--force") && !/FARZ|farz\//.test(fs.readFileSync(out, "utf8"))) { skipped.push(f); continue; }
    const text = fs.readFileSync(path.join(cmdSrc, f), "utf8").split("${CLAUDE_PLUGIN_ROOT}").join("farz");
    fs.writeFileSync(out, text);
  }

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
  FARZ installed -> ${dir}

    FARZ-method.md    protocol and rules
    PROFILE.md        your name and project type
    agents/           nine specialists, one file each
    templates/        the shape of each document
    docs/             where the documents get written
    epics/            filled once the PRD is stable
    stories/          filled once each epic is agreed

  Slash commands -> ${cmdDest}${skipped.length ? `
    kept your existing ${skipped.join(", ")} (re-run with --force to replace)` : ""}

  Next:
    1. Open Claude Code in ${base}
    2. Type /farz${answered && existing ? " — the BA will read your codebase first" : " and describe your idea"}

  Personas: /ba /pm /architect /qa /dev /ux /data /it /platform
  Also:     /switch /who /status /park
`);
})();
