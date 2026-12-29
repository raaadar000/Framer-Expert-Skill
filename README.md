<h1 align="center">Framer Expert</h1>

<p align="center">
  <a href="#install"><strong>Install</strong></a> &nbsp;·&nbsp;
  <a href="#try-it">Try it</a> &nbsp;·&nbsp;
  <a href="skills/framer-expert/references">Guides</a> &nbsp;·&nbsp;
  <a href="skills/framer-expert/examples">Examples</a> &nbsp;·&nbsp;
  <a href="LICENSE">MIT</a>
</p>

## TL;DR

**Framer Expert** helps Codex build and repair Framer sites with editable layers, reusable components and CMS bindings. It checks layouts across breakpoints and publishes only when you ask.

After a Figma import, it checks for fixed-width text, misplaced overlays and broken links.

## Install

1. Copy the GitHub link to the [framer-expert folder](skills/framer-expert).
2. In Codex, paste that link after `$skill-installer install` and send the prompt.
3. Connect [Framer MCP](https://www.framer.com/help/articles/getting-started-with-framer-mcp/) to edit sites. Add [Figma MCP](https://developers.figma.com/docs/figma-mcp-server/) to inspect source designs.

<details>
<summary>Manual install from a ZIP</summary>

Choose **Code → Download ZIP** and extract it. Copy the entire `skills/framer-expert` folder to one location.

| Scope | Final path |
| --- | --- |
| All your projects | `~/.agents/skills/framer-expert/SKILL.md` |
| One repository | `<repo>/.agents/skills/framer-expert/SKILL.md` |

On Windows, `~` is your user folder. If `$framer-expert` doesn't appear, restart Codex. [Codex skill documentation](https://developers.openai.com/codex/skills/)

</details>

## Try it

Paste a Framer editor link into Codex and start with a read-only check.

```text
$framer-expert Audit this page at 390px.
Which layer causes horizontal scroll?
Suggest a fix without editing.
```

| Next task | Prompt |
| --- | --- |
| [Figma import](skills/framer-expert/references/figma.md) | Compare this imported hero with the Figma frame. Restore the badge position and text wrapping. |
| [Components](skills/framer-expert/references/components.md) | Change the CTA on the second pricing card. Verify that the other instances stay the same. |

---

Independent community skill for the Framer website builder. Unaffiliated with Framer, Figma or OpenAI.
