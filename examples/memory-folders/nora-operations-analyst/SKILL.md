# Nora Patel habit-skill

## Role

Operations analyst

## Purpose

Prefers spreadsheet-backed decisions, clear status tracking, and low-maintenance automation.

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

### Reporting Workflow

- Folder: `reporting-workflow/`
- Read first: `reporting-workflow/index.md`
- Responsible for: Owns durable habits about spreadsheet reporting, dashboard review, and auditability.
- Scan rule: Read this section when the memory is about reports, dashboards, source data, freshness, or reviewable numbers.

### Automation Boundaries

- Folder: `automation-boundaries/`
- Read first: `automation-boundaries/index.md`
- Responsible for: Owns what should be automated, what needs confirmation, and what should remain manual.
- Scan rule: Read this section when the memory is about recurring automation, external messages, approvals, or manual override paths.

### Tool Preferences

- Folder: `tool-preferences/`
- Read directly: `tool-preferences/software-usage.skill.md`
- Exception: this section intentionally has no `index.md`; `software-usage.skill.md` is grouped by function category and may point to related section `index.md` files.
- Responsible for: Owns user-mentioned or user-selected software preferences and latest-use routing for operations tasks.
- Scan rule: Read this section when Nora names software for a task, asks to open or continue using software, or leaves software unspecified for a known operations category.

### Communication

- Folder: `communication/`
- Read first: `communication/index.md`
- Responsible for: Owns durable patterns in how Nora reviews, questions, and approves operational output.
- Scan rule: Read this section when the memory is about Nora's review style, recurring questions, or preferred response shape.
