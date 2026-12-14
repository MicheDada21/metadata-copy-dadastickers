# Lexicon mode

New copy in free sentences, fed by the vocabulary of the statements closest in meaning to the request. The collection supplies the **words**, at least 70% of the content words in the copy; the syntax, the order and the facts are yours. Titles stay in statement mode.

## 1. Search by meaning

Read the request and the page, then write at least 3 queries in Italian, each a phrase of at least 4 words. Cover the literal subject in one or two queries and give the others its images: places, gestures, objects, the feeling the copy should leave. Concrete nouns search best; abstract verbs bring back noise.

```bash
bun $S/lexicon.ts pool --query "una scuola dove si impara da principianti" --query "il vento, il mare, la barca e le vele" --query "perdere il controllo e la paura" --copy-words 60 --out <scratchpad>/pool.json
```

`pool` compares the queries with every statement by meaning, so no shared word is needed. It gives each query an equal share of the pool and lists the pool's content words with their counts. Similarity ranks statements inside one query and is not comparable between queries.

**Size the pool to the request.** `--copy-words` takes the length of the copy and gathers one statement per word, from 40 for a description or a short blurb to 300 for a long page. Set `--size` yourself (up to 500) when the request calls for a different pool: smaller for a narrow subject whose later results drift off theme, larger for a broad subject, several sections or many variants. Add queries along with the size, about one for every 15 to 20 statements, so the pool widens in themes and not only in depth.

Read the statements and judge each group. When most of a group is off the subject, rewrite that query and run again, up to 3 rounds. Done when every query brings back statements you can use; drop a query that still fails.

The first run downloads a free language model (about 400 MB in `~/.cache/dadastickers`) and indexes the corpus in under a minute; later runs take a second. Everything runs on this machine: no key, no cost, no statement uploaded.

## 2. Write

- **Pick the words first.** From the statements that fit, choose nouns, verbs and adjectives with character (`sgomento`, `barchino`, `spogliatoio`) over ones any page would use (`grande`, `nuovo`), at least one for every three words of the copy. Skip words from off-subject statements.
- **Build your own sentences.** Inflect the words freely and place them where they carry meaning. A run of 4 or more consecutive words from a statement is a quotation: rephrase it, or use statement mode.
- **Keep the facts true and plain.** What the page offers, names, prices and dates keep their exact words within the 30% left outside the pool, and a pool word never turns into a claim the page cannot support. A description still opens with what the page is.
- **Keep it readable.** Someone who has never heard of Dadastickers must understand every sentence on first reading. Spread the striking words out and let plainer pool words (`lezione`, `arriva`, `lago`) carry the rest.
- **Other languages.** For a page that is not in Italian, translate the chosen words and write in the page's language; step 3 reads only Italian, so count the 70% yourself against the words you translated.

Done when the copy states every fact the slot needs. Italian copy follows Blocco 1 of [umanizza-stile-linguistico](https://www.cryptohelvetia.com/ch-labs/prompt-library/chat-preferences/umanizza-stile-linguistico.md).

## 3. Check

```bash
bun $S/lexicon.ts check --pool <scratchpad>/pool.json --text "<copy>"
```

It reports which content words come from the pool, with the pool word each one matched, which are outside, and any borrowed run. It fails below 70% or on a borrowed run. Below 70%, first swap outside words for pool words; when the pool has none that fit, add queries on the missing subject (its literal terms too), raise the size and check again. Done when the check passes. The match is approximate, so read the list before trusting the percentage.

## 4. Deliver

Show the copy with its pool share and the pool words it uses and wait for the user's approval before changing code.

When the copy belongs to a metadata plan, store it as `text` in the field or `copy` slot, with no `facts`, `statement` or `chain`, then continue from workflow step 5 of `SKILL.md`: `check.ts` enforces caps and style and refuses `text` in titles.

```json
{ "slot": "hero intro", "text": "The finished copy", "max": 320 }
```

Keep pools in the task's scratchpad, never in the skill folder or a project repo: they quote the private collection.
