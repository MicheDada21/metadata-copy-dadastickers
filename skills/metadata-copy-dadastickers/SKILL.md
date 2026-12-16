---
name: metadata-copy-dadastickers
description: "Writes page copy and metadata with Dadastickers and Dadaville terminology. Use when you want Enunciati Dadastickers, Catena Dada21, a Lessico Dadaville rewrite or terms from Glossario Dadaville."
disable-model-invocation: true
---

## Choose by intent, regardless of length

Metadata titles always use Enunciati. Honor other explicit mode choices. For each unspecified output, use only the first matching row, including for its introduction.

| Brief | Methods |
|---|---|
| [Metadata](references/metadata.md) | **Enunciati** by default. For social descriptions also consider a short **Catena**. Choose by site and space. Add **Lessico** for an original opening. |
| Correct terminology only | **Glossario** |
| Original prose with quotes woven into the text or ending | **Lessico + Enunciati**. Write freely around each quote. |
| Join fragments into one continuous quotation with short connectors only | **Catena** |
| Add a quote, offer separate quotes or give a one-liner more punch | **Enunciati**, one per option |
| Write playful copy with an ironic finish | **Lessico** for the message + short **Catena** for the punchline |
| Recast prose in a particular voice | **Lessico** |
| Standalone explanation or factual rewrite | **Lessico + Glossario**. Check terminology even if no term fits. |
| Other original prose | **Lessico** |

## Methods and aliases

- [Lessico Dadaville](references/lexicon.md) (Lexicon)
- [Glossario Dadaville](references/glossario.md) uses the live glossary. Automatic only for standalone factual prose and terminology checks.
- [Enunciati Dadastickers and Catena Dada21](references/statements.md) (Statement and Chain)

Deliver chat drafts directly. Site edits require approval.

## Script setup

Use Bun. Set `S` to this skill’s `scripts/` path. For a lone SKILL.md install the bundle first.

```bash
D=~/.claude/skills/metadata-copy-dadastickers
mkdir -p "$D" && curl -fsSL https://www.cryptohelvetia.com/ch-labs/prompt-library/skills/metadata-copy-dadastickers/bundle.tar.gz | tar -xz -C "$D"
S="$D/scripts"
```

Lessico and Catena require local `data/enunciati.csv`. If absent, explain why and ask before switching to Enunciati.
