# agent-skills

My personal collection of skills for coding agents such as Claude Code and Codex.

## What lives here

Each skill is a directory under `skills/` containing a `SKILL.md`. The frontmatter declares when the skill should be invoked; the body is the playbook itself.

```
skills/
└── <skill-name>/
    └── SKILL.md
```

## Skills

- **[vs-code-theme-builder](skills/vs-code-theme-builder/SKILL.md)** — derive a readable VS Code / Cursor theme from a brand palette. Covers structural coverage, syntax lanes, light/dark tuning, and screenshot-driven review. Bundles `audit-contrast.mjs` as a contrast-auditing utility.

## Using these skills

Symlink or copy a skill directory into a Claude Code skills location (project-level `.claude/skills/` or user-level `~/.claude/skills/`). Claude will surface it when the trigger conditions match.
