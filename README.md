# LLM Wiki & LSC — HDLF Semantic Compression

**Progetto bilingue (IT/EN) per la compressione semantica di knowledge base e memoria di agenti LLM.**
**Bilingual project (IT/EN) for semantic compression of LLM knowledge bases and agent memory.**

- **Sito di progetto / Project site:** <https://marcoand75.github.io/marcoand75-llmwiki/>
- **Sito generale / General site:** <https://marcoand75.github.io/>
- **Repository / Repository:** <https://github.com/marcoand75/marcoand75-llmwiki>
- **Licenza / License:** [PolyForm Noncommercial 1.0.0](LICENSE)

---

## Italiano

### Panoramica

**LLM Semantic Compression (LSC)** è un protocollo per aumentare la densità informativa di knowledge base e sistemi di memoria per agenti autonomi. Il protocollo trasforma il linguaggio naturale in **High Density Logical Format (HDLF)**, eliminando il rumore sintattico (articoli, pronomi, riempitivi) e conservando relazioni, entità, condizioni, valori e identificativi.

L'architettura affronta il problema del **Memory Wall** nei sistemi RAG tradizionali: context window che si saturano rapidamente e costi di inference che crescono linearmente con testo prolisso.

### Indicatori di progetto

I numeri seguenti sono **target dichiarati**, non garanzie universali: vanno validati con benchmark sul corpus specifico.

| Indicatore | Target | Note |
| :--- | :--- | :--- |
| Risparmio token | 60–65% | rispetto al linguaggio naturale non ottimizzato |
| Capacità context | ~3× | conoscenza iniettabile nello stesso limite di token |
| Integrità semantica | zero-loss target | tramite trascodaggio strutturale, non sintesi lossy |
| Cloud calls | 0 | il protocollo opera su dati locali; i prompt possono essere usati con qualsiasi backend |

### Architettura JIT

1. **Ingestion** — documenti, PDF, wiki e note vengono normalizzati in unità logiche.
2. **Compression** — l'encoder LSC trascodifica l'unità in nodi HDLF per la conservazione.
3. **Query** — la ricerca semantica recupera solo i nodi pertinenti e li assembla in un prompt denso.
4. **JIT Expansion** — il decoder espande i nodi in prosa professionale solo quando serve la risposta.

### Operatori HDLF (sintesi)

| Operatore | Significato |
| :--- | :--- |
| `->` | causa / implica / produce |
| `::` | definisce / è |
| `!=` | contrasto / eccezione |
| `+` | combina / e |
| `\|` | alternativa / oppure |

Il registro completo, con cardinalità, integrità, nesting e priorità delle regole, è nella pagina [Protocollo](https://marcoand75.github.io/marcoand75-llmwiki/protocollo.html) e nei prompt in [`docs/prompts/`](docs/prompts/).

### Prompt di sistema

- [`docs/prompts/encode.md`](docs/prompts/encode.md) — encoder: testo naturale → HDLF.
- [`docs/prompts/decode.md`](docs/prompts/decode.md) — decoder: HDLF → prosa o documentazione.

### Struttura del repository

- `index.html`, `protocollo.html`, `prompt.html`, `risorse.html` — sito bilingue senza build.
- `docs/prompts/` — system prompt LSC.
- `docs/specifications/` — specifiche PDF.
- `assets/` — design system, script condivisi, dizionario IT/EN e immagini ottimizzate.
- `tools/check_site.py` — validazione statica del sito.
- `SITE_STANDARD.md` — standard per siti statici bilingue.
- `LICENSE` — PolyForm Noncommercial 1.0.0.

### Validazione e pubblicazione

```powershell
py tools/check_site.py
py -m http.server 8765 --directory .
```

Il sito è pubblicato su GitHub Pages alla radice del branch `main`:
<https://marcoand75.github.io/marcoand75-llmwiki/>.

### Video

- [LSC Protocol Demo](https://youtu.be/iMlAUREmSuc)
- [HDLF Format Explanation](https://youtu.be/BSwk05wLl4g)
- [Playlist LLM Wiki and LSC Protocol Videos](https://www.youtube.com/playlist?list=PLArWaH2M2OeJFDHHadBnkjkEMNTyX3FNL)

### Contatti

- **Email:** <marcoand75@gmail.com>
- **GitHub:** [marcoand75](https://github.com/marcoand75)

---

## English

### Overview

**LLM Semantic Compression (LSC)** is a protocol for increasing information density in knowledge bases and autonomous-agent memory systems. The protocol transforms natural language into **High Density Logical Format (HDLF)**, removing syntactic noise (articles, pronouns, filler) while preserving relations, entities, conditions, values and identifiers.

The architecture addresses the **Memory Wall** problem in traditional RAG systems: context windows that saturate quickly and inference costs that scale linearly with verbose text.

### Project indicators

The numbers below are **declared targets**, not universal guarantees: validate them with benchmarks on your specific corpus.

| Indicator | Target | Notes |
| :--- | :--- | :--- |
| Token savings | 60–65% | compared with unoptimized natural language |
| Context capacity | ~3× | knowledge that can be injected within the same token limit |
| Semantic integrity | zero-loss target | through structural transcoding, not lossy summarization |
| Cloud calls | 0 | the protocol operates on local data; the prompts can be used with any backend |

### JIT architecture

1. **Ingestion** — documents, PDFs, wikis and notes are normalized into logical units.
2. **Compression** — the LSC encoder transcodes each unit into HDLF nodes for storage.
3. **Query** — semantic search retrieves only relevant nodes and assembles them into a dense prompt.
4. **JIT expansion** — the decoder expands nodes into professional prose only when a response is needed.

### HDLF operators (summary)

| Operator | Meaning |
| :--- | :--- |
| `->` | causes / implies / produces |
| `::` | defines / is |
| `!=` | contrasts / exception |
| `+` | combines / and |
| `\|` | alternative / or |

The full registry, including cardinality, integrity, nesting and rule priority, is on the [Protocol](https://marcoand75.github.io/marcoand75-llmwiki/protocollo.html) page and in [`docs/prompts/`](docs/prompts/).

### System prompts

- [`docs/prompts/encode.md`](docs/prompts/encode.md) — encoder: natural language → HDLF.
- [`docs/prompts/decode.md`](docs/prompts/decode.md) — decoder: HDLF → prose or documentation.

### Repository layout

- `index.html`, `protocollo.html`, `prompt.html`, `risorse.html` — no-build bilingual site.
- `docs/prompts/` — LSC system prompts.
- `docs/specifications/` — PDF specifications.
- `assets/` — design system, shared scripts, IT/EN dictionary and optimized images.
- `tools/check_site.py` — static site validation.
- `SITE_STANDARD.md` — standard for bilingual static sites.
- `LICENSE` — PolyForm Noncommercial 1.0.0.

### Validation and publishing

```powershell
py tools/check_site.py
py -m http.server 8765 --directory .
```

The site is published on GitHub Pages from the root of the `main` branch:
<https://marcoand75.github.io/marcoand75-llmwiki/>.

### Videos

- [LSC Protocol Demo](https://youtu.be/iMlAUREmSuc)
- [HDLF Format Explanation](https://youtu.be/BSwk05wLl4g)
- [LLM Wiki and LSC Protocol Videos playlist](https://www.youtube.com/playlist?list=PLArWaH2M2OeJFDHHadBnkjkEMNTyX3FNL)

### Contact

- **Email:** <marcoand75@gmail.com>
- **GitHub:** [marcoand75](https://github.com/marcoand75)

---

## License

This project is licensed under the **PolyForm Noncommercial License 1.0.0**: use, study, modification and redistribution are permitted for personal, hobby, research, educational and governmental purposes; commercial use is excluded. See [LICENSE](LICENSE).
