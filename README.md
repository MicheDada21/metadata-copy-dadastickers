# metadata-copy-dadastickers

Dà a ogni sottopagina titolo, descrizione e anteprima di condivisione propri, unendo i fatti della pagina a un enunciato Dadastickers citato alla lettera. Con la collezione in locale scrive anche testi nuovi con il lessico degli enunciati più vicini al tema. Parte solo quando la chiami per nome.

Fa parte della [Prompt Library di CH Labs](https://www.cryptohelvetia.com/ch-labs/prompt-library), dove la pagina di riferimento è [Metadata copy Dadastickers](https://www.cryptohelvetia.com/ch-labs/prompt-library/skills/metadata-copy-dadastickers). Il repo contiene una copia della skill, rigenerata a ogni aggiornamento della libreria.

## Installare

In Claude Code aggiungi una volta il marketplace e installa il plugin.

```
/plugin marketplace add MicheDada21/ch-labs-skills
/plugin install metadata-copy-dadastickers@ch-labs-skills
```

Da shell i comandi sono `claude plugin marketplace add MicheDada21/ch-labs-skills` e `claude plugin install metadata-copy-dadastickers@ch-labs-skills`. Nell'app desktop premi + accanto al campo del prompt, apri Plugins, aggiungi il marketplace `MicheDada21/ch-labs-skills` con Add marketplace e poi il plugin con Add plugin.

Con altri agenti copia la cartella `skills/metadata-copy-dadastickers` tra le skill dell'agente, per esempio in `~/.codex/skills/metadata-copy-dadastickers`.

## Requisiti

Serve [Bun](https://bun.sh). Gli enunciati restano sul sito di CH Labs: senza la collezione in locale, la skill li cerca tramite il servizio, fino a 101 enunciati distinti per persona.

## Licenza

MIT, testo completo in [LICENSE](LICENSE).
