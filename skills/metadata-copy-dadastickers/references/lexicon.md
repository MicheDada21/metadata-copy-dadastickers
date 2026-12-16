# Lessico Dadaville

## 1. Gather words

Keep the source facts and approximate length unless asked otherwise. Write at least three Italian queries of four or more words each. Cover the literal subject and related images, gestures or objects.

```bash
bun $S/lexicon.ts pool --query "una scuola per principianti" --query "il vento gonfia le vele" --query "la paura di perdere il controllo" --copy-words 60 --out <scratchpad>/pool.json
```

Use the target word count for `--copy-words` (40–300 statements). For narrower or broader coverage use `--size` up to 500, roughly one query per 15–20 statements. Each query gets an equal share. Compare scores within each query. Replace queries that return mostly irrelevant statements and drop any still failing after three rounds.

The first run downloads about 400 MB to `~/.cache/dadastickers`. Search runs locally for free. Keep pools in scratch space outside repos and skill folders because they quote the private collection.

## 2. Rewrite

Choose vivid nouns, verbs and adjectives from relevant statements first, at least one per three words of planned copy. Build fresh sentences around them, inflecting freely. Preserve names, prices, dates, technical terms and every material fact. Keep the copy clear on first reading, with descriptions opening on the subject. For Italian, follow [Blocco 1](https://www.cryptohelvetia.com/ch-labs/prompt-library/chat-preferences/umanizza-stile-linguistico.md) when authorized.

## 3. Check and deliver

Apply any [Glossario](glossario.md) corrections before checking. Check only the prose you wrote. Verify intact quotes and chains [separately](statements.md).

```bash
bun $S/lexicon.ts check --pool <scratchpad>/pool.json --text "<original prose>"
```

Require at least 70% of distinct content words from the pool and zero runs of four or more consecutive words copied from a pool statement. Inspect approximate matches for false positives. For other languages translate the selected words and check both conditions manually in the target language.

Rephrase copied runs. If coverage falls short, try a better pool word or expand the search on missing themes. Allow up to three drafts. If still blocked, report the shortfall and preserve the facts.

Deliver the assembled copy, share and matched words. For [metadata](metadata.md#3-validate), store prose alone as `text` or the opening before a hook as `facts`.
