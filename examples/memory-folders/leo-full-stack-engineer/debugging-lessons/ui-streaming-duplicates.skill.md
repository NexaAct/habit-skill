# UI Streaming Duplicates

## Responsibility

Avoids rediscovering known duplicate-rendering failure modes.

## Solved Problem

- Problem: Assistant text appeared duplicated inside one message while streaming.
- Solution: Inspect merge and delta handling before changing the rendered message component.
- Pitfalls to avoid: Do not fix the symptom by hiding repeated DOM nodes until the stream aggregation path is understood.

## Update Rule

Update this file only when the same problem pattern is clarified or corrected. Create a separate skill file for a different hard problem. Keep wording direct and short. If this file grows near 3000 lines, simplify or split it into narrower files and update the section index.
