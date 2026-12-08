# maglr-figma-designer

An agent skill for designing Maglr publications in Figma. It knows Maglr's
formats (slide publication, vertical swipe, longread, micro content, stacked
navigation, presentations), scenes, grid and freeform layout, Brand style,
viewer interface, motion, components and the Figma to Maglr plugin import.
Every spread it draws gets a "Build notes" card explaining how it comes to life
in Maglr.

The skill is a plain `SKILL.md` with a `references/` folder and a `scripts/`
folder, in the open [Agent Skills](https://agentskills.io) format: any agent
that reads skills can use it, and a person can read it as a design guide. It
assumes no particular AI tool; for drawing in Figma the agent needs its own
Figma access (for example the Figma MCP server).

## Install

**Claude Code** — this repository is a plugin marketplace:

```
claude plugin marketplace add maglrplatform/maglr-figma-designer
claude plugin install maglr-figma-designer@maglr
```

Update later with `claude plugin update maglr-figma-designer@maglr`.

**Claude (web and desktop app)** — download this repository (Code › Download
ZIP), zip the folder `skills/maglr-figma-designer/` on its own, and upload that
zip under Customize › Skills › Upload a skill. On Team and
Enterprise plans an owner can add it for the whole organization.

**Other agents** — copy the folder `skills/maglr-figma-designer/` into the
folder your agent reads skills from (for many agents `.agents/skills/`, in a
project or in your home folder).

## The Figma plugin

To bring the designs into Maglr, install the **Figma to Maglr** plugin once per
Figma account: https://www.figma.com/community/plugin/1504468368944615271
(help: https://help.maglr.com/en/article/figma-plugin-1r6olfk/). Its **Check
design** tab lists what Maglr will build differently from the drawing.

`skills/maglr-figma-designer/scripts/design-checks.js` is that same Check
design for agents: run it with the Figma MCP server's `use_figma` tool to get
the findings as JSON (see `SKILL.md`). It comes from the plugin's own code and
is replaced on every release; its first line names the plugin version.

## Use

Triggers on requests such as "design a spread in Figma for Maglr", "teken de
spreads", "build notes". Entry point: `skills/maglr-figma-designer/SKILL.md`.
