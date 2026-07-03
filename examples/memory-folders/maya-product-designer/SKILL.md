# Maya Chen habit-skill

## Role

Product designer

## Purpose

Prefers concise product reasoning, fast visual iteration, and clear design tradeoffs.

This folder is a habit-skill system, not one ordinary standalone skill. It should evolve from real AI usage by preserving only durable, reusable habits, preferences, solved problems, and stable behavior patterns.

## Calling Rules

- Let AI decide whether this habit-skill folder should be updated based on durable future value.
- Update only when the current conversation contains durable personal habits, preferences, solved problems, selected tools, or reusable behavior patterns.
- Skip updates for ordinary one-turn details, temporary tasks, raw chat logs, secrets, or low-confidence guesses.
- Do not pile every observed detail into one skill file. Use the root router, section indexes, and focused skill files to keep the system maintainable and accurate.
- Classify each candidate before writing: cross-domain collaboration workflow, cross-domain question/reasoning style, product/project/domain-specific preference, solved problem, or software preference.
- Store product-, project-, domain-, or tool-specific preferences in a narrower section, not in a broad question-style file.
- Start here and choose the most likely major section. For ordinary sections, read that section's `index.md` before opening or editing any skill file. For `tool-preferences/`, read `tool-preferences/software-usage.skill.md` directly.
- If the right section is unclear, compare section boundaries. Do not scan every skill file by default.
- If the meaning already exists, refine the existing skill file instead of appending duplicate content.
- Do not append complete templates, repeated titles, repeated responsibility blocks, or repeated table headers to existing memory files.
- No habit-skill file may exceed 3000 lines. If a file approaches or exceeds that limit, simplify wording, remove obsolete or redundant entries, or split it into narrower focused files and update the section `index.md`.
- Write memory in the most direct short wording that still describes the useful meaning clearly.

## Major Sections

### Product Thinking

- Folder: `product-thinking/`
- Read first: `product-thinking/index.md`
- Responsible for: Owns durable habits about product framing, tradeoffs, priorities, and decision quality.
- Scan rule: Read this section when the memory is about why a feature should exist, how it should be scoped, or what product risk matters.

### Design Workflow

- Folder: `design-workflow/`
- Read first: `design-workflow/index.md`
- Responsible for: Owns durable habits about visual iteration, settings layout, and design handoff.
- Scan rule: Read this section when the memory is about UI layout, visual density, interaction design, or design tooling.

### Communication

- Folder: `communication/`
- Read first: `communication/index.md`
- Responsible for: Owns durable patterns in how Maya asks, evaluates, and redirects AI work.
- Scan rule: Read this section when the memory is about Maya's question style, review expectations, or recurring feedback angle.

### Tool Preferences

- Folder: `tool-preferences/`
- Read directly: `tool-preferences/software-usage.skill.md`
- Exception: this section intentionally has no `index.md`; `software-usage.skill.md` is grouped by function category and may point to related section `index.md` files.
- Responsible for: Owns user-mentioned or user-selected software preferences and latest-use routing for repeatable tasks.
- Scan rule: Read this section when the user names software for a task, asks to open or continue using software, or leaves software unspecified for a known category.
