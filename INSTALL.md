# Installing FARZ

This guide takes you from nothing installed to typing `/farz` in a project. It covers Windows, macOS and Linux.

There are two ways to install FARZ:

| | **A. Claude Code plugin** (recommended) | **B. Project files with `npx`** |
|---|---|---|
| What you get | `/farz`, `/ba`, `/pm` … all slash commands; the files are copied on first `/farz` | The method, personas and templates in `farz/`, plus the slash commands in `.claude/commands/` |
| Needs Node.js | No | Yes |
| Updates | Through `/plugin` in Claude Code | Re-run `npx farzcrew@latest --force` |
| Best for | Using FARZ across all your projects | One project, or teams that want the method checked into the repo |

You can use both. Most people only need **A**.

---

## Prerequisites

### 1. A Claude account

Claude Code needs a paid Claude subscription (Pro, Max, Team or Enterprise) or an Anthropic Console account. See [claude.com/pricing](https://claude.com/pricing).

### 2. Claude Code

Check whether you already have it. Open a terminal and run:

```
claude --version
```

If you see a version number, skip to [Option A](#option-a--claude-code-plugin-recommended).

If you see `'claude' is not recognized` or `command not found`, install it.

**Windows — PowerShell** (the prompt starts with `PS C:\`):

```powershell
irm https://claude.ai/install.ps1 | iex
```

**Windows — Command Prompt** (the prompt starts with `C:\`, no `PS`):

```bat
curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd
```

**macOS, Linux, WSL:**

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

The installer shows no progress while it downloads. When it finishes, **close the terminal, open a new one**, and run `claude --version` again.

On Windows, installing [Git for Windows](https://git-scm.com/downloads/win) is recommended so Claude Code can use its Bash tool.

Full instructions and troubleshooting: [Claude Code documentation](https://code.claude.com/docs/en/overview).

### 3. Node.js — only for Option B

Check:

```
node -v
```

If you see `v18` or higher, you're set. If you see `'node' is not recognized` or `command not found`, install the **LTS** version:

- **Windows:** `winget install OpenJS.NodeJS.LTS`, or download the installer from [nodejs.org](https://nodejs.org)
- **macOS:** `brew install node`, or download from [nodejs.org](https://nodejs.org)
- **Linux:** use your package manager or [nodejs.org](https://nodejs.org)

Then **close the terminal and open a new one** before running `node -v` again. A terminal that was already open will not see the new install.

---

## Option A — Claude Code plugin (recommended)

**Step 1.** Open a terminal in your project folder and start Claude Code:

```
cd path/to/your-project
claude
```

The first time, Claude Code asks you to log in.

**Step 2.** Inside Claude Code, add the FARZ marketplace:

```
/plugin marketplace add Farzam-Zafar/farz-method
```

**Step 3.** Install the plugin:

```
/plugin install farz@farz-method
```

**Step 4.** Exit Claude Code (`/exit`) and start it again with `claude`, so the new commands load.

**Step 5.** Type:

```
/farz
```

On first run FARZ asks three things — your name, where the `farz/` folder should go, and whether the project is new or existing — then copies the method, the nine personas and the ten templates into your project.

That's it. Describe your idea and the Business Analyst takes it from there.

> The plugin itself lives in `~/.claude/plugins/`. That is how Claude Code works and is expected. The documents FARZ writes land in whichever project you run `/farz` from.

---

## Option B — Project files with `npx`

**Step 1.** Open a terminal and go to your project folder (or make a new one):

```
mkdir my-project
cd my-project
```

**Step 2.** Run:

```
npx farzcrew
```

If npm asks `Ok to proceed? (y)`, type `y`.

**Step 3.** Answer the three questions:

```
What should the crew call you?                    → your name
Is this a new project or an existing one?         → new  or  existing
Where should farz/ go? (enter for current folder) → press Enter
```

**Step 4.** You should see `FARZ installed -> …/farz`, followed by a list of what was created:

```
farz/
  FARZ-method.md    protocol and rules
  PROFILE.md        your name and project type
  agents/           nine specialists, one file each
  templates/        the shape of each document
  docs/             where the documents get written
  epics/            filled once the PRD is stable
  stories/          filled once each epic is agreed

Slash commands -> …/.claude/commands
```

**Step 5.** Open Claude Code in the same folder (`claude`), type `/farz` and describe your idea.

### Scripted install

Pass all three answers and it will not prompt:

```
npx farzcrew --name "Your Name" --project existing --dir ./my-project
```

Add `--force` to overwrite an existing `farz/` folder.

### Slash commands from npx

`npx farzcrew` also writes the slash commands into `.claude/commands/` in the same folder, so `/farz`, `/ba` and the rest work when you open Claude Code there. If you already have a command file with the same name, it is kept — re-run with `--force` to replace it. You do not need the plugin as well; if you install both, the commands appear twice in the `/` menu.

---

## Check it worked

- A `farz/` folder exists in your project, with `agents/` (9 files) and `templates/` (10 files) inside.
- `farz/PROFILE.md` shows your name and project type.
- Typing `/` in Claude Code lists `farz`, `ba`, `pm`, `architect`, `qa`, `dev`, `ux`, `data`, `it`, `platform`, `switch`, `who`, `status` and `park`.

---

## Troubleshooting

| You see | What it means | Fix |
|---|---|---|
| `'node' is not recognized` / `node: command not found` | Node.js is not installed, or the terminal was open before you installed it | Install Node.js LTS, then **open a new terminal** |
| `'claude' is not recognized` / `claude: command not found` | Claude Code is not installed, or not on your PATH yet | Install it (see Prerequisites), open a new terminal. Still failing: [fix your PATH](https://code.claude.com/docs/en/troubleshoot-install.md) |
| `The token '&&' is not a valid statement separator` | You ran the CMD command in PowerShell | Use the PowerShell command instead |
| `'irm' is not recognized` | You ran the PowerShell command in CMD | Use the CMD command instead |
| `That folder does not exist` | The path you gave for `farz/` is wrong | Create the folder first, or press Enter to use the current one |
| `farz/ already exists … Re-run with --force` | FARZ is already installed here | Nothing to do — or re-run with `--force` to overwrite. **This replaces your edited personas and templates.** |
| `/farz` does nothing / is not listed | Plugin not installed, Claude Code not restarted, or (npx) Claude Code opened in a different folder | Plugin: `/exit` and start `claude` again. npx: start `claude` in the folder that contains `farz/` and `.claude/` |
| `npm notice New major version of npm available` | Information only | Safe to ignore |

Still stuck? [Open an issue](https://github.com/Farzam-Zafar/farz-method/issues) with your operating system, the command you ran, and the full error text.

---

## Updating

- **Plugin:** run `/plugin` in Claude Code and update `farz` from the menu.
- **npx:** run `npx farzcrew@latest --force` in your project. This overwrites `farz/FARZ-method.md`, `PROFILE.md`, `agents/`, `templates/` and the FARZ files in `.claude/commands/` — back up anything you have edited first. Your documents in `docs/`, `epics/` and `stories/` are not touched.

## Uninstalling

- **Plugin:** run `/plugin` in Claude Code and remove `farz`.
- **Project files:** delete the `farz/` folder and the FARZ command files in `.claude/commands/`. Keep `farz/docs/`, `farz/epics/` and `farz/stories/` first if you want the documents.
