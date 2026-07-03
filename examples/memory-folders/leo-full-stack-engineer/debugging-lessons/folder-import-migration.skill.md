# Folder Import Migration

## Responsibility

Keeps imported personal memory folders compatible with required section and skill files.

## Solved Problem

- Problem: New default files were created for fresh folders but older imported folders did not receive them.
- Solution: Make list/read paths perform non-destructive support-file creation for editable personal memory folders.
- Pitfalls to avoid: Only creating files during new-folder setup misses imported or preexisting folders.

## Update Rule

Update this file only when the same problem pattern is clarified or corrected. Create a separate skill file for a different hard problem. Keep wording direct and short. If this file grows near 3000 lines, simplify or split it into narrower files and update the section index.
