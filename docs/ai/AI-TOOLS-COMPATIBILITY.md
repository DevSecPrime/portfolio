# AI Tools Compatibility

How AI coding tools find this project's rules. Checked against each vendor's documentation on **2026-12-28**.
These conventions change often: check again before relying on a detail.

## How it works

```text
AGENTS.md                      The rules every agent follows
├── development-guidelines/    Shared engineering standards (read-only)
├── docs/, GLOSSARY.md         Project facts and decisions
└── .agents/skills/README.md   List of approved skills

~/.agents/skills/              The skills, installed once per computer for all projects

CLAUDE.md, .gemini/settings.json, .github/copilot-instructions.md
                               Point to AGENTS.md. They contain no rules
```

Most tools read `AGENTS.md` and `~/.agents/skills/` without any setup. A tool gets its own file only when it cannot.

## Supported tools

| Tool | Reads `AGENTS.md` | File in this repository | Reads `~/.agents/skills/` |
|---|---|---|---|
| Claude Code | Through an import | `CLAUDE.md` | No. Uses symlinks in `~/.claude/skills/` |
| OpenAI Codex | Yes | None needed | Yes |
| Cursor (now Grok Build) | Yes | None needed | Yes in the Agents Window. Terminal UI not confirmed |
| Google Antigravity | Yes | None needed | Yes |
| Gemini CLI | When configured | `.gemini/settings.json` | Yes |
| GitHub Copilot | On some surfaces | `.github/copilot-instructions.md` | Not confirmed |
| Windsurf (now Devin Desktop) | Yes | None needed | Yes |
| Qwen Code | Yes | None needed | Yes |

**Tested here:** Claude Code 2.1.354 and Codex CLI 0.149.0 were run in this repository. The other tools were not
installed, so their rows rest on vendor documentation only.

## Files deliberately not created

| File | Why |
|---|---|
| `GEMINI.md` | Gemini CLI is configured to read `AGENTS.md`. Antigravity loads both files, so a `GEMINI.md` importing `AGENTS.md` could load the rules twice |
| `.cursor/rules/` | Cursor reads `AGENTS.md`. Add an `.mdc` rule only for behavior specific to Cursor |
| `.devin/rules/`, `.windsurfrules` | Devin Desktop reads `AGENTS.md`. The `.windsurf` files are a legacy format |
| `QWEN.md` | Qwen Code reads `AGENTS.md` |

## Known limitations

- **Instructions are guidance, not enforcement.** Use each tool's permission settings to block an action reliably.
- **Claude Code** ignores `AGENTS.md` when a `CLAUDE.md` exists, unless it is imported. Keep `@AGENTS.md` in `CLAUDE.md`.
- **Codex** stops adding instruction files once they reach 32 KiB combined by default. Keep `AGENTS.md` short.
- **GitHub Copilot** does not read `AGENTS.md` in Chat on GitHub.com, Visual Studio, JetBrains IDEs, Xcode or Eclipse.
  There it relies on the pointer file, and may not open the linked file by itself. Ask it to read `AGENTS.md` if unsure.
- **Gemini CLI** is no longer available on free or Google AI Pro and Ultra plans. Google moved those to Antigravity CLI.
- **Cursor** plain `.md` files in `.cursor/rules/` are ignored by the Agents Window but read by the terminal UI.
- **Antigravity** truncates a rule file over 24,000 bytes. `AGENTS.md` is well below that and Codex's limit.
- **Antigravity** does not load rule files from folders below the one that is open. Open the repository root.
- **Skills are not in this repository.** Cloud agents and other computers do not have them until they are installed.

## Permission settings

`.claude/settings.json` applies to Claude Code only. It blocks reading `.env` files (except `.env.example`), private
keys and credential files, and asks before file deletion with flags, force pushes and Git commands that discard work
or rewrite history.

- The rules match command text, so an unusual spelling or a script can get past them. `AGENTS.md` still applies.
- When the stack is chosen, add ask rules for its migration, database and infrastructure commands.
- Other tools need their own equivalent. None is configured yet.

## MCP servers

`.mcp.json` configures the `21st` component search server for Claude Code. It holds no credentials: approve the server
when Claude Code asks, then sign in through `/mcp`. The free plan includes two component downloads a day.

Other tools keep MCP settings in their own files. To print the configuration for one, run
`npx @21st-dev/cli@latest init --client <cursor|codex|vscode|devin>`. Avoid the `setup` command: it changes every AI
tool on the computer, not only this project.

## Add a new AI tool

1. **Find its instruction format** in the vendor's official documentation. Check whether it reads `AGENTS.md`.
2. **Connect it.** If it reads `AGENTS.md`, add nothing. Otherwise prefer, in this order: a setting that names
   `AGENTS.md`, a file that imports it, or a file containing this pointer:

   ```md
   Read `AGENTS.md` at the repository root before every task and follow it.
   It links to the engineering guidelines in `development-guidelines/`.
   Do not duplicate those rules here.
   ```

3. **Add tool-specific notes** only for behavior that affects that tool alone.
4. **Connect skills.** If it does not read `~/.agents/skills/`, link to that folder. Do not copy skills.
5. **Verify.** In a new session, ask: "Without opening files, which handbook version applies, and may you implement a
   small change before approval?" The answers must match `AGENTS.md`: the version recorded there, and no.
6. **Check for conflicts.** Make sure the new file adds no rules and the tool does not load `AGENTS.md` twice.
7. **Update this document:** the tables, limitations and check date.

Nothing else in the repository should need to change.

## Keep tools in sync

- Change shared rules only in `AGENTS.md`. Every tool picks them up, because pointer files contain no rules.
- To upgrade the handbook, replace `development-guidelines/` in one commit and update the version in `AGENTS.md`.
- Review pointer files, skills, `.claude/settings.json` and `.mcp.json` like code.
- Each quarter, or after a major tool upgrade, repeat step 5 and check the vendor documentation again.

## Sources

| Tool | Documentation |
|---|---|
| Claude Code | https://code.claude.com/docs/en/memory |
| OpenAI Codex | https://learn.chatgpt.com/docs/agent-configuration/agents-md |
| Cursor (Grok Build) | https://docs.grok.com/build/agents-window/rules |
| Google Antigravity | https://antigravity.google/docs/rules/ |
| Gemini CLI | https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md |
| GitHub Copilot | https://github.com/github/docs/blob/main/content/copilot/reference/custom-instructions-support.md |
| Windsurf (Devin Desktop) | https://docs.devin.ai/desktop/devin-local/customizations |
| Qwen Code | https://github.com/QwenLM/qwen-code/blob/main/docs/users/features/memory.md |
