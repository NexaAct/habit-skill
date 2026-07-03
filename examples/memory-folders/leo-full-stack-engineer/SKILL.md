# Leo Zhang habit-skill

## Role

Full-stack engineer

## Purpose

Prefers deterministic local tooling, small implementation steps, and strong regression tests.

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

### Engineering Standards

- Folder: `engineering-standards/`
- Read first: `engineering-standards/index.md`
- Responsible for: Owns durable code quality, architecture, testing, and release expectations.
- Scan rule: Read this section when the memory is about implementation approach, test depth, packaging, or engineering review criteria.

### Debugging Lessons

- Folder: `debugging-lessons/`
- Read first: `debugging-lessons/index.md`
- Responsible for: Owns hard problems that were solved and should not be rediscovered.
- Scan rule: Read this section when a difficult bug was solved, a root cause was non-obvious, or a future assistant could repeat the same wrong turn.

### Tool Preferences

- Folder: `tool-preferences/`
- Read directly: `tool-preferences/software-usage.skill.md`
- Exception: this section intentionally has no `index.md`; `software-usage.skill.md` is grouped by function category and may point to related section `index.md` files.
- Responsible for: Owns user-mentioned or user-selected software preferences and latest-use routing for repeatable engineering tasks.
- Scan rule: Read this section when the user names software for an engineering task, asks to open or continue with the same software, or omits software for a known function category.

### Communication

- Folder: `communication/`
- Read first: `communication/index.md`
- Responsible for: Owns durable patterns in how Leo asks for technical work and evaluates results.
- Scan rule: Read this section when the memory is about question style, review standards, or recurring decision criteria.
