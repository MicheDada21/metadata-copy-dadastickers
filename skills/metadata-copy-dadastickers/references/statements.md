# Enunciati Dadastickers and Catena Dada21

## 1. Prepare

Run `bun $S/statements.ts stats`. With the local CSV it prints the collection size. Otherwise the anonymous CH Labs service allows up to 3 candidates per search and 101 distinct statements per visitor. Previously seen statements stay reusable. Explain these limits when results fall short. The service ignores `--limit` and applies the same caps to `--match`.

Write the facts in the page’s language. For Italian facts follow [Blocco 1](https://www.cryptohelvetia.com/ch-labs/prompt-library/chat-preferences/umanizza-stile-linguistico.md) when authorized. A voice-only line such as a footer can omit facts.

For site sections (first path segment), run `bun $S/statements.ts characters`. Record a recurring character or the reason none fits for each section. Filter with `--character` only where the subject fits, including individual chain links.

| Character | Fits |
|---|---|
| dada | home, manifestos, about, art |
| mamma | family, care, home life, education |
| chi | people, team, contacts, profiles |
| le bionde | fashion, beauty, gossip, lifestyle |
| il tucano | nature, travel, animals, color |
| il tampoon | products, gadgets, the absurd |
| i denari, i danari | money, prices, finance, shop |
| la principessa, il principino | brands, luxury, premium tiers |
| il siniscalco | administration, legal, governance |
| il marinaio | sea, voyages, logistics |

## 2. Pick

```bash
bun $S/statements.ts pick --field <field> --facts "<facts>" --keywords "<k1,k2,...>" [--suffix "<template suffix>"] [filters]
```

For visible copy replace `--field` with `--budget <characters left after facts and punctuation>` when capped. Record the full slot limit as `max`. Use 6–15 Italian keywords across literal terms, images and the subject’s vocabulary. Use `=porto` for an exact word or spaces for a phrase.

- Guides, FAQs and answers take `--ending question`, calls to action, contact, signup and shop take `--ending exclamation`, about, history and timelines take `--match "^storia de"`. Otherwise use `--ending plain`.
- Use `--rarity high` for depth-one `title` and `og:title`, `--rarity low` for deeper pages. See the [rulebook](rulebook.md) for rarity, form and series.
- Other filters include `--exclude-plan <plan.json>`, `--sort relevance` and `--limit 30`.

Read candidates in context. Match meaning and tone first, including whether profanity suits the site. Among equally good choices prefer the closest fit. Enrich useful facts before diluting a strong match. Revise keywords if needed.

With a local CSV and `OPENROUTER_API_KEY`, propose [Jev discovery](jev.md) for chains, visible copy, 10+ fields sharing one intent, sparse vocabulary (e.g. software), or fewer than five meaningful matches or only literal hits after a keyword revision. Quote the dry run’s `estimatedCostUsd` and wait for spending approval. One approved scan covers its brief. Otherwise continue with keywords.

## 3. Compose and verify

Check each selection with `bun $S/statements.ts find "<text>"`. Keep the exact returned spelling, lowercase and ending in the draft, without quotation marks. Use one Enunciato per independent option. When [Lessico](lexicon.md) weaves quotes into prose, verify each quote individually and keep the assembled passage as `text`.

For **[Catena Dada21](https://dada21.com/esperimenti/catena-dada21)** join at least two distinct statements. Add `--chain "<chain so far>" --connector "<next connector>"` to each subsequent pick. Respect the requested count and leave room for the original prose. Use a comma, one to three lowercase words, or both (`, eppure`). Let the statements carry the meaning. Use each connector word once across the page’s chains, counting mirrored social fields once.

- **Metadata** → return to [metadata validation](metadata.md#3-validate) after all fields are ready.
- **Visible copy with a separate hook** → finish the facts with punctuation and capitalize only the hook’s first letter in the same paragraph. Preserve its original ending, including an open ending. A voice-only hook stays lowercase. For a standalone draft use the [plan format](metadata.md#3-validate) in scratch space with `fields: {}` and a `copy` array. Run `bun $S/check.ts <plan.json> --write` without detection. Deliver the checked `value` when errors reach zero.
