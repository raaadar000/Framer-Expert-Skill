<h1 align="center">Framer Expert</h1>

<p align="center">
  <a href="#install"><strong>Install</strong></a> &nbsp;·&nbsp;
  <a href="#try-it">Try it</a> &nbsp;·&nbsp;
  <a href="skills/framer-expert/references">Guides</a> &nbsp;·&nbsp;
  <a href="skills/framer-expert/examples">Examples</a> &nbsp;·&nbsp;
  <a href="https://www.skills.sh/raaadar000/framer-expert-skill/framer-expert">skills.sh</a>
</p>

## TL;DR

An [Agent Skill](https://agentskills.io/specification) for **Claude, Codex, Cursor** and other AI agents. Build responsive Framer sites, fix Figma imports and trace layout bugs to the layer that causes them.

It keeps Framer layers editable, preserves CMS bindings and only publishes when you ask.

## Install

Run this in your project with [Node.js](https://nodejs.org/) installed.

```sh
npx skills add raaadar000/Framer-Expert-Skill --skill framer-expert
```

Choose your agent or append a flag below. Add `-g` for all projects.

| Agent | Install flag | How to start |
| --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `-a claude-code` | `/framer-expert` |
| [Codex](https://developers.openai.com/codex/skills/) | `-a codex` | `$framer-expert` |
| [Cursor](https://cursor.com/docs/context/skills) | `-a cursor` | Select `framer-expert` from the `/` menu |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | `-a github-copilot` | Ask for a Framer audit in agent mode |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `-a gemini-cli` | Ask Gemini to use Framer Expert |

<details>
<summary><strong>Claude.ai, manual installation and other agents</strong></summary>

Download and extract the [repository ZIP](https://github.com/raaadar000/Framer-Expert-Skill/archive/refs/heads/main.zip). Find [`skills/framer-expert`](skills/framer-expert) and keep its contents together.

- **[Claude.ai](https://support.claude.com/en/articles/12512180-use-skills-in-claude)** — Zip just the `framer-expert` folder so the archive contains `framer-expert/SKILL.md`. Choose **Plugins → Add → Upload plugin**. If you see **Customize** instead, go to **Skills → + → Create skill → Upload a skill**. Enable it and ask Claude to use Framer Expert.
- **Claude Code** — Copy the folder into `.claude/skills/` in your project or `~/.claude/skills/` for personal use.
- **Codex, Cursor, GitHub Copilot and Gemini CLI** — Copy it once to `.agents/skills/` in your project or `~/.agents/skills/` for personal use. Cursor also reads `.cursor/skills/`.
- **Other agents** — Check the [Skills CLI](https://github.com/vercel-labs/skills) for a supported agent flag or use your client’s Agent Skills directory.

On Windows, `~` is your user folder. Start a new session if your client hasn't picked up the skill.

</details>

## Try it

For live projects, connect [Framer MCP](https://www.framer.com/help/articles/getting-started-with-framer-mcp/) and paste an **editor link** into chat. Add [Figma MCP](https://developers.figma.com/docs/figma-mcp-server/) to inspect source frames. Without a connection, attach screenshots or code for review.

```text
Use Framer Expert to audit this page at 390px.
Which layer causes horizontal scroll?
Suggest a fix without editing.
```

| Next task | Prompt |
| --- | --- |
| [Figma import](skills/framer-expert/references/figma.md) | Compare the imported hero with the Figma frame. Restore the badge position and text wrapping. |
| [Components](skills/framer-expert/references/components.md) | Change the second pricing card’s CTA to “Start free”. Verify the other cards stay the same. |

---

[MIT License](LICENSE) · Independent community skill. Unaffiliated with Framer or the listed platforms.
