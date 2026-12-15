---
name: metadata-copy-dadastickers
description: "Writes page copy and metadata with Dadastickers and Dadaville terminology. Use when you want Enunciati Dadastickers, Catena Dada21, a Lessico Dadaville rewrite or terms from Glossario Dadaville."
disable-model-invocation: true
---

## Choose a mode per output

Read the instruction separately from the supplied text. Metadata titles (`title`, `og:title`, `twitter:title`) always use Enunciati. Otherwise an explicit mode wins. Accept either name, case-insensitively, and keep the English aliases for older prompts.

| Short name | Full name | Alias | Use for |
|---|---|---|---|
| Enunciati | Enunciati Dadastickers | Statement | Add one verbatim statement to the facts |
| Catena | Catena Dada21 | Chain | Connect several intact statements |
| Lessico | Lessico Dadaville | Lexicon | Rewrite or compose original prose with words from the statements |
| Glossario | Glossario Dadaville | | Use the official terms and meanings of the Dadaville ecosystem |

“Riscrivi usando skill dadastickers” selects **Lessico**. “Riscrivi con il lessico del glossario Dadaville” selects **Glossario**. For unspecified metadata use **Enunciati**.

## Run

For site metadata start with [metadata](references/metadata.md). For a draft in chat go straight to the chosen method and stop after delivery. Site edits require approval.

- **Glossario** → [read the live glossary](references/glossario.md) on every invocation. Works without the private collection.
- **Lessico** → follow [Lessico Dadaville](references/lexicon.md) from `lexicon.ts pool` through `lexicon.ts check`. Deliver original prose without appended quotations.
- **Enunciati or Catena** → follow [verbatim copy](references/statements.md) for selection, composition and checks.

## Script setup

Use Bun and set `S` to the absolute path of this skill’s `scripts/` folder. If you received only this file, install the bundle to get the references and scripts.

```bash
D=~/.claude/skills/metadata-copy-dadastickers
mkdir -p "$D" && curl -fsSL https://www.cryptohelvetia.com/ch-labs/prompt-library/skills/metadata-copy-dadastickers/bundle.tar.gz | tar -xz -C "$D"
S="$D/scripts"
```

Lessico and Catena require local `data/enunciati.csv`. If missing, explain the limit and offer Enunciati. Wait for consent before switching modes. The private CSV stays outside distributed bundles.
