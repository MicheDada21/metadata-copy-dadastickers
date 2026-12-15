# Metadata jobs

## 1. Detect

Run `bun $S/detect.ts <home-url> --out <scratchpad>/detect.json` on the deployed site or a local production build (`bun run build && bun run start`). Add `--strict` if the user wants only pages with no metadata of their own.

Use each subpage’s `eligible` list. It includes fields marked `H` (same as home) or `m` (missing). Preserve the home page, `ok` fields and `-` (no image). Report existing values over their [limits](limits.md). Stop the metadata job if no fields qualify.

## 2. Compose

Use the page language, H1 and intro from the report and facts from the route source. For each eligible field follow its mode from the mode table in [SKILL.md](../SKILL.md). [Lessico](lexicon.md) and [Glossario](glossario.md) each produce a complete field as `text`. For [Enunciati and Catena](statements.md), record any section characters and use this order. Facts stand alone as a quotable answer and end without punctuation.

| Field | Order | Selection |
|---|---|---|
| `title` | page name · statement + template suffix | 1 to 4 words (`--words 1-4`), include the suffix in the budget |
| `description` | facts · hook | Identify the page first |
| `og:title` | statement · page name | Prefer a different statement from the title |
| `og:description` | facts · hook | Longest relevant statement |
| `twitter:title`, `twitter:description` | as for Open Graph | Reuse the pair unless X warrants different wording |
| `og:image:alt`, `twitter:image:alt` | image description · hook | Describe what the image shows |

## 3. Validate

Write `<project>/docs/metadata-copy-dadastickers.json`. Include all eligible fields and only requested visible copy slots. Each draft uses exactly one of `statement`, `chain` or `text`. Only the first two take `facts`.

```json
{
  "site": "https://example.com",
  "sections": { "/blog": { "character": "il tucano" } },
  "pages": [{
    "path": "/blog/primo-articolo",
    "fields": {
      "title": { "facts": "Primo articolo", "statement": "<verbatim>", "suffix": " | Esempio" },
      "description": { "text": "<checked Lessico or Glossario prose>" },
      "og:description": { "facts": "<facts>", "chain": [
        { "statement": "<first>" },
        { "connector": ", eppure", "statement": "<second>" }
      ] }
    },
    "copy": [{ "slot": "hero intro", "text": "<checked Lessico or Glossario prose>", "max": 320 }]
  }]
}
```

Run `bun $S/check.ts <plan.json> --detect <scratchpad>/detect.json --write`. Inspect each computed `value`, fix errors and use spare room when it improves the facts or hook. Allow up to three validation rounds. Report any remaining errors and stop before applying.

## 4. Approve and apply

Show one table per page with field, length/cap and value. Ask in a question widget with “Approve all (Recommended)” and “Change some pages”. Apply only approved values using the [Next.js pattern](nextjs.md), static HTML head tags or the framework’s head API.

Rebuild and rerun detection locally. Every planned field must show `ok`, fit its cap and differ from home. Confirm visible copy matches the approved values, then run project checks and follow its delivery rules.
