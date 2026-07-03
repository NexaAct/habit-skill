<p align="center">
  <strong>habit-skill</strong>
</p>

<p align="center">
  A self-evolving AI habit-skill system for clean, maintainable personal usage habits.
</p>

<p align="center">
  <a href="./README.zh-CN.md">中文</a>
  ·
  <a href="./examples/three-person-memory-demo.mjs">Example code</a>
  ·
  <a href="./examples/memory-folders">Generated examples</a>
</p>

<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/status-reference--implementation-2f6feb">
  <img alt="Runtime" src="https://img.shields.io/badge/runtime-Node.js%2018+-3fb950">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-8957e5">
</p>

---

## What This Is

habit-skill is not one ordinary standalone skill. It is a folder-based skill system that AI can evolve from real usage over time.

The goal is to maintain a person's durable usage habits in a clean and efficient way. It does not store everything the user says. It only stores information that is likely to help future AI behavior: stable preferences, solved hard problems, reusable decision patterns, question style, and user-mentioned or user-selected software/tool preferences.

This matters because piling all data into one giant skill makes the system harder to maintain. It increases the AI's judgment burden, lowers retrieval accuracy, and wastes tokens. habit-skill uses a root router, section indexes, focused skill files, and compact tool preference records so AI can quickly locate the right memory without scanning or carrying unrelated data.

## Core Structure

```text
person-habit-skill/
  SKILL.md
  product-thinking/
    index.md
    decision-style.skill.md
    quality-bar.skill.md
    visible-product-progress.skill.md
  communication/
    index.md
    collaboration-workflow.skill.md
    question-style.skill.md
  tool-preferences/
    software-usage.skill.md
  debugging-lessons/
    index.md
    ui-streaming-duplicates.skill.md
    folder-import-migration.skill.md
```

| Level | File or folder | Responsibility |
| --- | --- | --- |
| 1 | `person-habit-skill/SKILL.md` | Root calling rules, update policy, and major section routing |
| 2 | `section-folder/index.md` | Section explanation, read-first instruction, and navigation to focused skill files |
| 3 | `section-folder/*.skill.md` | Focused durable memory for one specific habit, preference, solved problem, or behavior pattern |
| Exception | `tool-preferences/software-usage.skill.md` | User-selected software preferences grouped by function category, with optional related section `index.md` jump paths |

Every habit-skill file has a hard maintenance limit: **3000 lines maximum**. If a file approaches or exceeds the limit, the agent must first simplify wording, remove obsolete or duplicated entries, or split the content into narrower focused `*.skill.md` files and update the section `index.md`.

## How Reading Works

```mermaid
flowchart LR
  A["Conversation"] --> B{"Durable habit value?"}
  B -- "No" --> C["Do nothing"]
  B -- "Yes" --> D["Read root SKILL.md"]
  D --> E["Choose one major section"]
  E --> F{"Tool preference?"}
  F -- "Yes" --> G["Read software-usage.skill.md"]
  F -- "No" --> H["Read section index.md"]
  H --> I["Open narrowest matching *.skill.md"]
  G --> J{"Already represented?"}
  I --> J
  J -- "Yes" --> K["Refine or skip"]
  J -- "No" --> L["Write concise update"]
```

The agent should not scan every file by default. It should read the root `SKILL.md`, choose the most likely major section folder, then read either that section's `index.md` or `tool-preferences/software-usage.skill.md` for the tool-preferences exception. Product integrations may hydrate a compact, bounded subset from the currently selected habit-skill folder into conversation context, but they should not load every personal habit-skill folder or carry unrelated memories by default.

## Software Preference Shape

`software-usage.skill.md` records user-mentioned or user-selected software preferences. When the user names software they want to use, asks the AI to open it, or repeatedly works through it, record that preference unless the mention is clearly incidental. Temporary AI-chosen helper tools should not be recorded.

The file is organized by function category so the agent can quickly locate related tools. When the user does not explicitly name software, the latest user-mentioned or user-selected software in the matching category wins.

```text
tool-preferences/
  software-usage.skill.md

  ### Browser
  | Software | Usage count | Latest used at | Preference summary | Related section index path |

  ### Design
  | Software | Usage count | Latest used at | Preference summary | Related section index path |
```

The related index path is intentionally brief. It points the agent to a broader functional section, such as `design-workflow/index.md` or `reporting-workflow/index.md`, where deeper usage context can live without bloating the software preference file.

## Why This Shape

| Problem | habit-skill answer |
| --- | --- |
| One skill becomes a data dump | Root `SKILL.md` only routes and defines rules |
| AI has to judge too much irrelevant data | Section `index.md` files narrow the search before opening focused memories |
| Similar memories duplicate across files | Each `*.skill.md` has one clear responsibility |
| Long-term maintenance gets harder over time | Low-value or repeated details are skipped instead of stored |
| Token usage grows with garbage data | Only durable, reusable behavior enters the system |
| Tool choice is slow or inconsistent | Software preferences are grouped by function category and resolved by latest user-mentioned or user-selected use |

## Update Rules

- Let AI decide whether habit-skill should be updated based on durable future value.
- Classify each candidate before writing: collaboration workflow, question/reasoning style, product/project/domain preference, solved problem, or software preference.
- Treat software preference as easier to record than other memory types: if the user names a software app as the intended tool for a task, record or update it unless it is clearly a one-off incidental mention.
- Skip the update when the conversation does not add a reusable habit, preference, solved problem, tool choice, or stable behavior pattern.
- Do not record ordinary one-turn task details.
- Do not copy raw chat transcripts.
- Do not store secrets or low-confidence guesses.
- Do not create a new section when an existing section clearly owns the memory.
- Do not append duplicate meaning; edit or merge the existing skill file.
- Do not append complete templates, repeated titles, repeated responsibility blocks, or repeated table headers.
- Do not put product-, project-, domain-, tool-, or UI-specific preferences into broad question-style memory. Create or use a narrower section.
- Keep every file under 3000 lines; if it grows too large, simplify or split it before writing more.
- Write in the most direct short wording that still preserves the useful meaning.
- Record software usage when the user names software as the intended tool, asks to open it, asks to continue using it, or otherwise makes the software preference clear.
- Record software under the matching function category and update usage count plus latest used time together.
- Use the latest user-mentioned or user-selected software when the user gives no explicit software preference for a known category.
- Keep each software preference brief; put deeper functional behavior in the related section.
- Record hard problem lessons only after the problem is solved.
- Distill user question style only when the pattern is stable, useful, and broad enough to guide future work across different domains.

## Filing Examples

| Candidate memory | Correct location | Reason |
| --- | --- | --- |
| "The user wants checklist plans and checked-off progress for large tasks." | `communication/collaboration-workflow.skill.md` | This is a reusable work style. |
| "The user evaluates browser work by what is visible in the installed app." | `product-thinking/visible-product-progress.skill.md` or another product-specific section | This is product/UI-specific, not broad question style. |
| "The user asks for reference-project comparison but only wants better ideas adopted." | `communication/question-style.skill.md` | This is a broad reasoning/evaluation pattern. |
| "The user asks to use Google Sheets for reporting." | `tool-preferences/software-usage.skill.md` | This is software preference routing. |

## Included Demo

This package includes a dependency-free Node.js demo that generates complete habit-skill folders for three people:

| Person | Role | Demonstrates |
| --- | --- | --- |
| Maya Chen | Product designer | Product thinking, design workflow, communication patterns, tool preferences |
| Leo Zhang | Full-stack engineer | Engineering standards, debugging lessons, tool preferences, communication patterns |
| Nora Patel | Operations analyst | Reporting workflow, automation boundaries, tool preferences, review style |

Run it:

```bash
cd open-source/habit-skill
npm run demo
```

Outputs:

```text
open-source/habit-skill/.demo-output/memory-folders/
open-source/habit-skill/examples/memory-folders/
```

Each generated person folder follows this contract:

```text
person/SKILL.md -> section/index.md -> section/*.skill.md
person/SKILL.md -> tool-preferences/software-usage.skill.md
```

The generated `.demo-output` directory and the browsable `examples/memory-folders/` directory are intentionally the same architecture as this README. They do not contain a flat `references/` folder or `tool-preferences/index.md`.

## Integration Points

| Capability | Purpose |
| --- | --- |
| Active habit-skill selector | Chooses the one person's folder applied to the current conversation |
| Bounded context hydrator | Optionally injects a compact subset from only the selected habit-skill folder, never all personal folders |
| Root router | Reads `SKILL.md` and selects a major section |
| Section router | Reads `index.md` and selects a focused skill file; tool preferences read `software-usage.skill.md` directly |
| Memory writer | Applies concise, deduplicated updates to the selected `*.skill.md` |
| Tool preference resolver | Uses the latest user-mentioned or user-selected software in a category when no explicit software is given |
| Folder import/export | Moves complete habit-skill folders instead of isolated fragments |

## Design Principles

- One person, one habit-skill folder.
- habit-skill is a system, not a single ordinary skill.
- Root `SKILL.md` routes.
- Ordinary section `index.md` files navigate.
- Focused `*.skill.md` files store durable memory.
- `tool-preferences/` stays compact: no `index.md`, only categorized `software-usage.skill.md`.
- Section names are adaptive, not fixed by the framework.
- A skipped update is better than a low-value permanent record.

## License

MIT. See [LICENSE](./LICENSE).
