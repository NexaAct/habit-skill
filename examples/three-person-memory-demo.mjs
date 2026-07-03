#!/usr/bin/env node

import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const demoOutputRoot = path.join(projectRoot, ".demo-output", "memory-folders");
const staticExampleRoot = path.join(projectRoot, "examples", "memory-folders");

const people = [
  {
    id: "maya-product-designer",
    displayName: "Maya Chen",
    role: "Product designer",
    summary:
      "Prefers concise product reasoning, fast visual iteration, and clear design tradeoffs.",
    sections: [
      {
        slug: "product-thinking",
        title: "Product Thinking",
        purpose:
          "Owns durable habits about product framing, tradeoffs, priorities, and decision quality.",
        scanRule:
          "Read this section when the memory is about why a feature should exist, how it should be scoped, or what product risk matters.",
        skills: [
          {
            file: "decision-style.skill.md",
            title: "Decision Style",
            responsibility:
              "How Maya wants product decisions framed and evaluated.",
            bullets: [
              "Start with the user workflow and the failure mode the UI is trying to remove.",
              "Prefer one clear default path over exposing many equivalent choices.",
              "When a feature feels complex, reduce visible controls before adding more explanation.",
            ],
          },
          {
            file: "quality-bar.skill.md",
            title: "Product Quality Bar",
            responsibility:
              "Stable standards Maya applies when judging whether a feature is complete enough.",
            bullets: [
              "Check empty states, failure states, and persistence before calling a workflow complete.",
              "A backend-only improvement is not enough if the user cannot feel the improvement.",
              "Prefer a small complete loop over a broad feature that has obvious missing controls.",
            ],
          },
          {
            file: "visible-product-progress.skill.md",
            title: "Visible Product Progress",
            responsibility:
              "Product-specific expectations for visible experience improvements.",
            bullets: [
              "Judge product completion by what users can see and try, not only by backend capability.",
              "Separate visible UI progress from invisible plumbing when reporting changes.",
              "Prioritize high-impact surfaces before broad low-visibility refactors.",
            ],
          },
        ],
      },
      {
        slug: "design-workflow",
        title: "Design Workflow",
        purpose:
          "Owns durable habits about visual iteration, settings layout, and design handoff.",
        scanRule:
          "Read this section when the memory is about UI layout, visual density, interaction design, or design tooling.",
        skills: [
          {
            file: "settings-layout.skill.md",
            title: "Settings Layout",
            responsibility:
              "How Maya expects settings pages and control surfaces to be organized.",
            bullets: [
              "Use compact layouts that match nearby settings pages.",
              "Hide creation and import details behind one primary dialog when the page otherwise gets busy.",
              "Show current state first; put secondary maintenance actions lower in the visual hierarchy.",
            ],
          },
          {
            file: "visual-review.skill.md",
            title: "Visual Review",
            responsibility:
              "How visual changes should be reviewed and communicated.",
            bullets: [
              "Review actual screens rather than abstract descriptions.",
              "Call out whether the page feels simpler, clearer, and easier to scan.",
              "Avoid decorative UI on operational tools.",
            ],
          },
        ],
      },
      {
        slug: "communication",
        title: "Communication",
        purpose:
          "Owns durable patterns in how Maya asks, evaluates, and redirects AI work.",
        scanRule:
          "Read this section when the memory is about Maya's question style, review expectations, or recurring feedback angle.",
        skills: [
          {
            file: "collaboration-workflow.skill.md",
            title: "Collaboration Workflow",
            responsibility:
              "How Maya wants AI work planned, tracked, verified, and reported.",
            bullets: [
              "Use a checkbox plan when a product change spans multiple steps.",
              "Mark completed work as implementation proceeds.",
              "Verify the final user-visible behavior before calling the task complete.",
            ],
          },
          {
            file: "question-style.skill.md",
            title: "Question Style",
            responsibility:
              "Broad patterns in how Maya frames questions and evaluates answers across topics.",
            bullets: [
              "Often asks whether a proposed approach improves the real user workflow.",
              "Frames feedback around tradeoffs, clarity, and whether the next user action is obvious.",
              "Questions broad claims and prefers concrete examples or visible proof.",
            ],
          },
        ],
      },
      {
        slug: "tool-preferences",
        title: "Tool Preferences",
        purpose:
          "Owns user-mentioned or user-selected software preferences and latest-use routing for repeatable tasks.",
        scanRule:
          "Read this section when the user names software for a task, asks to open or continue using software, or leaves software unspecified for a known category.",
        skills: [
          {
            file: "software-usage.skill.md",
            title: "Software Usage Preferences",
            responsibility:
              "Tracks software the user mentioned or selected, grouped by function category.",
            softwarePreferences: [
              {
                category: "design",
                software: "Figma",
                usageCount: 18,
                latestUsedAt: "2026-06-25T09:10:00Z",
                reason: "Primary tool for reviewing screens and design systems.",
                relatedIndexPath: "design-workflow/index.md",
              },
              {
                category: "browser",
                software: "Chrome",
                usageCount: 9,
                latestUsedAt: "2026-06-20T14:42:00Z",
                reason: "Uses an already signed-in browser for product references.",
                relatedIndexPath: "product-thinking/index.md",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "leo-full-stack-engineer",
    displayName: "Leo Zhang",
    role: "Full-stack engineer",
    summary:
      "Prefers deterministic local tooling, small implementation steps, and strong regression tests.",
    sections: [
      {
        slug: "engineering-standards",
        title: "Engineering Standards",
        purpose:
          "Owns durable code quality, architecture, testing, and release expectations.",
        scanRule:
          "Read this section when the memory is about implementation approach, test depth, packaging, or engineering review criteria.",
        skills: [
          {
            file: "implementation-style.skill.md",
            title: "Implementation Style",
            responsibility:
              "How Leo expects code changes to be shaped and scoped.",
            bullets: [
              "Prefer existing project patterns over new abstractions unless duplication creates real risk.",
              "Keep changes scoped and easy to verify.",
              "Explain why a simpler-looking shortcut is risky when rejecting it.",
            ],
          },
          {
            file: "verification.skill.md",
            title: "Verification",
            responsibility:
              "How Leo expects changes to be tested before being considered done.",
            bullets: [
              "Every behavior change should have a focused regression test before broad cleanup.",
              "Report exact commands and results for important verification steps.",
              "Validate installed package metadata when packaging behavior is part of the task.",
            ],
          },
        ],
      },
      {
        slug: "debugging-lessons",
        title: "Debugging Lessons",
        purpose:
          "Owns hard problems that were solved and should not be rediscovered.",
        scanRule:
          "Read this section when a difficult bug was solved, a root cause was non-obvious, or a future assistant could repeat the same wrong turn.",
        skills: [
          {
            file: "ui-streaming-duplicates.skill.md",
            title: "UI Streaming Duplicates",
            responsibility:
              "Avoids rediscovering known duplicate-rendering failure modes.",
            problem:
              "Assistant text appeared duplicated inside one message while streaming.",
            solution:
              "Inspect merge and delta handling before changing the rendered message component.",
            pitfalls:
              "Do not fix the symptom by hiding repeated DOM nodes until the stream aggregation path is understood.",
          },
          {
            file: "folder-import-migration.skill.md",
            title: "Folder Import Migration",
            responsibility:
              "Keeps imported personal memory folders compatible with required section and skill files.",
            problem:
              "New default files were created for fresh folders but older imported folders did not receive them.",
            solution:
              "Make list/read paths perform non-destructive support-file creation for editable personal memory folders.",
            pitfalls:
              "Only creating files during new-folder setup misses imported or preexisting folders.",
          },
        ],
      },
      {
        slug: "tool-preferences",
        title: "Tool Preferences",
        purpose:
          "Owns user-mentioned or user-selected software preferences and latest-use routing for repeatable engineering tasks.",
        scanRule:
          "Read this section when the user names software for an engineering task, asks to open or continue with the same software, or omits software for a known function category.",
        skills: [
          {
            file: "software-usage.skill.md",
            title: "Software Usage Preferences",
            responsibility:
              "Tracks software Leo mentioned or selected, not temporary AI-selected helper tools.",
            softwarePreferences: [
              {
                category: "IDE",
                software: "VS Code",
                usageCount: 22,
                latestUsedAt: "2026-06-24T16:18:00Z",
                reason: "Primary editor for repository work.",
                relatedIndexPath: "engineering-standards/index.md",
              },
              {
                category: "terminal",
                software: "iTerm2",
                usageCount: 31,
                latestUsedAt: "2026-06-26T10:02:00Z",
                reason: "Preferred terminal for long-running build and packaging commands.",
                relatedIndexPath: "engineering-standards/index.md",
              },
            ],
          },
        ],
      },
      {
        slug: "communication",
        title: "Communication",
        purpose:
          "Owns durable patterns in how Leo asks for technical work and evaluates results.",
        scanRule:
          "Read this section when the memory is about question style, review standards, or recurring decision criteria.",
        skills: [
          {
            file: "collaboration-workflow.skill.md",
            title: "Collaboration Workflow",
            responsibility:
              "How Leo wants technical work planned, executed, verified, and summarized.",
            bullets: [
              "Ask for exact commands and test results that prove the change still works.",
              "Prefer a concise account of what changed and what was verified.",
              "Keep implementation steps small enough to review and bisect.",
            ],
          },
          {
            file: "question-style.skill.md",
            title: "Question Style",
            responsibility:
              "Broad patterns in how Leo asks and evaluates technical output.",
            bullets: [
              "Often asks for reference-project comparison, but only wants better ideas adopted.",
              "Challenges shortcuts when they create future maintenance risk.",
              "Values clear separation between confirmed facts and implementation assumptions.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "nora-operations-analyst",
    displayName: "Nora Patel",
    role: "Operations analyst",
    summary:
      "Prefers spreadsheet-backed decisions, clear status tracking, and low-maintenance automation.",
    sections: [
      {
        slug: "reporting-workflow",
        title: "Reporting Workflow",
        purpose:
          "Owns durable habits about spreadsheet reporting, dashboard review, and auditability.",
        scanRule:
          "Read this section when the memory is about reports, dashboards, source data, freshness, or reviewable numbers.",
        skills: [
          {
            file: "spreadsheet-reporting.skill.md",
            title: "Spreadsheet Reporting",
            responsibility:
              "How Nora expects operational reports and spreadsheets to be structured.",
            bullets: [
              "Prefer source data, transformation notes, and final numbers in the same workbook when possible.",
              "Use clear status columns over color-only signals so reports remain accessible and exportable.",
              "Summaries should call out data freshness and known gaps before recommendations.",
            ],
          },
          {
            file: "auditability.skill.md",
            title: "Auditability",
            responsibility:
              "How Nora expects reports to remain inspectable by non-engineers.",
            bullets: [
              "Separate raw imports, transformed fields, and final summary outputs.",
              "Surface stale inputs before summarizing results.",
              "Prefer concise tables for operational comparisons.",
            ],
          },
        ],
      },
      {
        slug: "automation-boundaries",
        title: "Automation Boundaries",
        purpose:
          "Owns what should be automated, what needs confirmation, and what should remain manual.",
        scanRule:
          "Read this section when the memory is about recurring automation, external messages, approvals, or manual override paths.",
        skills: [
          {
            file: "safe-automation.skill.md",
            title: "Safe Automation",
            responsibility:
              "Rules for deciding whether an operational workflow should be automated.",
            bullets: [
              "Automate repeatable collection and formatting steps.",
              "Ask before sending external messages or changing customer-facing records.",
              "Keep manual override paths visible for finance and customer-facing reports.",
            ],
          },
        ],
      },
      {
        slug: "tool-preferences",
        title: "Tool Preferences",
        purpose:
          "Owns user-mentioned or user-selected software preferences and latest-use routing for operations tasks.",
        scanRule:
          "Read this section when Nora names software for a task, asks to open or continue using software, or leaves software unspecified for a known operations category.",
        skills: [
          {
            file: "software-usage.skill.md",
            title: "Software Usage Preferences",
            responsibility:
              "Tracks software Nora mentioned or selected, grouped by operations function.",
            softwarePreferences: [
              {
                category: "spreadsheet",
                software: "Google Sheets",
                usageCount: 27,
                latestUsedAt: "2026-06-26T08:25:00Z",
                reason: "Shared reporting and lightweight operational dashboards.",
                relatedIndexPath: "reporting-workflow/index.md",
              },
              {
                category: "document editing",
                software: "Google Docs",
                usageCount: 12,
                latestUsedAt: "2026-06-21T11:05:00Z",
                reason: "Collaborative writeups for weekly operations notes.",
                relatedIndexPath: "communication/index.md",
              },
            ],
          },
        ],
      },
      {
        slug: "communication",
        title: "Communication",
        purpose:
          "Owns durable patterns in how Nora reviews, questions, and approves operational output.",
        scanRule:
          "Read this section when the memory is about Nora's review style, recurring questions, or preferred response shape.",
        skills: [
          {
            file: "collaboration-workflow.skill.md",
            title: "Collaboration Workflow",
            responsibility:
              "How Nora wants operational work reviewed, approved, and turned into next actions.",
            bullets: [
              "Separate risks, blockers, and next actions.",
              "Ask before sending external messages or changing customer-facing records.",
              "Keep manual override paths visible for finance and customer-facing reports.",
            ],
          },
          {
            file: "review-style.skill.md",
            title: "Review Style",
            responsibility:
              "Broad patterns in how Nora reviews operational work.",
            bullets: [
              "Often starts with whether the result is current, complete, and easy to audit.",
              "Asks for operational next steps rather than abstract analysis.",
              "Prefers concrete status checks before recommendations.",
            ],
          },
        ],
      },
    ],
  },
];

function markdownList(items) {
  return items.map((item) => `- ${item}`).join("\n");
}

function renderRootSkill(person) {
  return `# ${person.displayName} habit-skill

## Role

${person.role}

## Purpose

${person.summary}

This folder is a habit-skill system, not one ordinary standalone skill. It should evolve from real AI usage by preserving only durable, reusable habits, preferences, solved problems, and stable behavior patterns.

## Calling Rules

- Let AI decide whether this habit-skill folder should be updated based on durable future value.
- Update only when the current conversation contains durable personal habits, preferences, solved problems, selected tools, or reusable behavior patterns.
- Skip updates for ordinary one-turn details, temporary tasks, raw chat logs, secrets, or low-confidence guesses.
- Do not pile every observed detail into one skill file. Use the root router, section indexes, and focused skill files to keep the system maintainable and accurate.
- Classify each candidate before writing: cross-domain collaboration workflow, cross-domain question/reasoning style, product/project/domain-specific preference, solved problem, or software preference.
- Store product-, project-, domain-, or tool-specific preferences in a narrower section, not in a broad question-style file.
- Start here and choose the most likely major section. For ordinary sections, read that section's \`index.md\` before opening or editing any skill file. For \`tool-preferences/\`, read \`tool-preferences/software-usage.skill.md\` directly.
- If the right section is unclear, compare section boundaries. Do not scan every skill file by default.
- If the meaning already exists, refine the existing skill file instead of appending duplicate content.
- Do not append complete templates, repeated titles, repeated responsibility blocks, or repeated table headers to existing memory files.
- No habit-skill file may exceed 3000 lines. If a file approaches or exceeds that limit, simplify wording, remove obsolete or redundant entries, or split it into narrower focused files and update the section \`index.md\`.
- Write memory in the most direct short wording that still describes the useful meaning clearly.

## Major Sections

${person.sections
  .map(
    (section) => {
      const readLine =
        section.slug === "tool-preferences"
          ? `- Read directly: \`${section.slug}/software-usage.skill.md\`\n- Exception: this section intentionally has no \`index.md\`; \`software-usage.skill.md\` is grouped by function category and may point to related section \`index.md\` files.`
          : `- Read first: \`${section.slug}/index.md\``;
      return `### ${section.title}\n\n- Folder: \`${section.slug}/\`\n${readLine}\n- Responsible for: ${section.purpose}\n- Scan rule: ${section.scanRule}`;
    },
  )
  .join("\n\n")}
`;
}

function renderSectionIndex(section) {
  return `# ${section.title}

## What This Section Owns

${section.purpose}

## Read Order

1. Read this \`index.md\` first.
2. Choose the narrowest matching skill file from the navigation below.
3. Open only the matching skill file unless the boundary is ambiguous.
4. Update, merge, or skip based on whether the meaning already exists.

## Navigation

${section.skills
  .map(
    (skill) =>
      `### ${skill.title}\n\n- File: \`${skill.file}\`\n- Responsible for: ${skill.responsibility}`,
  )
  .join("\n\n")}
`;
}

function renderSkillFile(skill) {
  if (skill.softwarePreferences) {
    return renderSoftwareSkill(skill);
  }

  if (skill.problem) {
    return renderSolvedProblemSkill(skill);
  }

  return `# ${skill.title}

## Responsibility

${skill.responsibility}

## Memory

${markdownList(skill.bullets)}

## Update Rule

Edit this file only when new information refines this exact responsibility. Do not add nearby but separate topics here. Keep wording direct and short. If this file grows near 3000 lines, simplify or split it into narrower files and update the section index.
`;
}

function renderSoftwareSkill(skill) {
  const grouped = new Map();
  for (const item of skill.softwarePreferences) {
    const category = titleCaseCategory(item.category);
    const items = grouped.get(category) ?? [];
    items.push(item);
    grouped.set(category, items);
  }

  const categorySections = [...grouped.entries()]
    .map(([category, items]) => {
      const rows = items
        .map(
          (item) =>
            `| ${item.software} | ${item.usageCount} | ${item.latestUsedAt} | ${item.reason} | ${item.relatedIndexPath ?? ""} |`,
        )
        .join("\n");
      return `### ${category}

| Software | Usage count | Latest used at | Preference summary | Related section index path |
| --- | ---: | --- | --- | --- |
${rows}`;
    })
    .join("\n\n");

  return `# ${skill.title}

## Responsibility

${skill.responsibility} This file is the only file under \`tool-preferences/\`; it intentionally has no \`index.md\`.

## Update Rule

Record software when the user names it as the intended tool, asks to open it, names it as preferred, or asks to continue using it. Increment usage count and update latest used time in the same edit. Do not record temporary AI-selected tools.

Keep software entries grouped by function category. Keep each preference summary brief. When a software maps to a broader functional memory area, add a related section \`index.md\` path so future AI can jump there for details before deciding whether the software fits the task.

If this file grows near 3000 lines, simplify old entries or split detailed behavior into related focused section files. Keep this file as a compact routing table.

## Preferences

${categorySections}
`;
}

function titleCaseCategory(category) {
  return category
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function renderSolvedProblemSkill(skill) {
  return `# ${skill.title}

## Responsibility

${skill.responsibility}

## Solved Problem

- Problem: ${skill.problem}
- Solution: ${skill.solution}
- Pitfalls to avoid: ${skill.pitfalls}

## Update Rule

Update this file only when the same problem pattern is clarified or corrected. Create a separate skill file for a different hard problem. Keep wording direct and short. If this file grows near 3000 lines, simplify or split it into narrower files and update the section index.
`;
}

function findSoftwareSkill(person, category, software) {
  for (const section of person.sections) {
    for (const skill of section.skills) {
      if (!skill.softwarePreferences) {
        continue;
      }

      const preference = skill.softwarePreferences.find(
        (item) => item.category === category && item.software === software,
      );

      if (preference) {
        return { skill, preference };
      }
    }
  }

  return null;
}

function applyUserMentionedSoftware(person, category, software, usedAt) {
  const existing = findSoftwareSkill(person, category, software);
  if (existing) {
    existing.preference.usageCount += 1;
    existing.preference.latestUsedAt = usedAt;
    return existing.preference;
  }

  const toolSection = person.sections.find(
    (section) => section.slug === "tool-preferences",
  );
  const softwareSkill = toolSection.skills.find((skill) => skill.softwarePreferences);
  const created = {
    category,
    software,
    usageCount: 1,
    latestUsedAt: usedAt,
    reason: "User mentioned or selected this software for the category.",
    relatedIndexPath: "",
  };
  softwareSkill.softwarePreferences.push(created);
  return created;
}

function selectPreferredSoftware(person, category) {
  const preferences = person.sections
    .flatMap((section) => section.skills)
    .flatMap((skill) => skill.softwarePreferences ?? [])
    .filter((preference) => preference.category === category)
    .sort((left, right) => {
      const latestDiff = Date.parse(right.latestUsedAt) - Date.parse(left.latestUsedAt);
      if (latestDiff !== 0) {
        return latestDiff;
      }
      return right.usageCount - left.usageCount;
    });

  return preferences[0] ?? null;
}

async function writePersonFolder(outputRoot, person) {
  const personRoot = path.join(outputRoot, person.id);
  await mkdir(personRoot, { recursive: true });
  await writeFile(path.join(personRoot, "SKILL.md"), renderRootSkill(person));

  for (const section of person.sections) {
    const sectionRoot = path.join(personRoot, section.slug);
    await mkdir(sectionRoot, { recursive: true });
    if (section.slug !== "tool-preferences") {
      await writeFile(path.join(sectionRoot, "index.md"), renderSectionIndex(section));
    }

    for (const skill of section.skills) {
      await writeFile(path.join(sectionRoot, skill.file), renderSkillFile(skill));
    }
  }
}

async function main() {
  await rm(demoOutputRoot, { recursive: true, force: true });
  await rm(staticExampleRoot, { recursive: true, force: true });

  const nora = people.find((person) => person.id === "nora-operations-analyst");
  applyUserMentionedSoftware(
    nora,
    "spreadsheet",
    "Google Sheets",
    "2026-06-27T09:00:00Z",
  );

  for (const person of people) {
    await writePersonFolder(demoOutputRoot, person);
    await writePersonFolder(staticExampleRoot, person);
  }

  const selected = selectPreferredSoftware(nora, "spreadsheet");
  console.log(`Generated ${people.length} habit-skill folders at:`);
  console.log(demoOutputRoot);
  console.log(staticExampleRoot);
  console.log("");
  console.log("Structure:");
  console.log("person/SKILL.md -> section/index.md -> section/*.skill.md");
  console.log("person/SKILL.md -> tool-preferences/software-usage.skill.md");
  console.log("");
  console.log("Preference selection demo:");
  console.log(
    `For Nora's spreadsheet tasks, choose ${selected.software} because it has the latest user-mentioned or user-selected usage time (${selected.latestUsedAt}).`,
  );
}

await main();
