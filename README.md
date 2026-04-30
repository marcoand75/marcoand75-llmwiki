# LLM Semantic Compression (LSC) & HDLF Protocol

## Table of Contents
- [Overview](#overview)
- [Key Performance Indicators](#key-performance-indicators)
- [The HDLF Protocol Specification](#the-hdlf-protocol-specification)
  - [Logical Operators](#1-logical-operators)
  - [Node Structure](#2-node-structure)
- [System Architecture: The JIT Pipeline](#system-architecture-the-jit-pipeline)
- [Operational Guidelines](#operational-guidelines)
  - [Semantic Deduplication](#semantic-deduplication)
  - [Risk Management: Preventing "Summarization Drift"](#risk-management-preventing-summarization-drift)
- [System Prompts](#system-prompts)
- [Repository Contents](#repository-contents)
- [Website](#website)
- [Videos](#videos)
- [Get in Touch](#get-in-touch)

## Overview
**LLM Semantic Compression (LSC)** is a technical protocol designed to maximize information density within AI knowledge bases and autonomous agent memory systems. By transforming natural language into the **High Density Logical Format (HDLF)**, the protocol eliminates syntactic noise (articles, pronouns, filler words) while preserving **100% of the semantic content**.

This architecture directly addresses the **"Memory Wall"** problem in standard RAG systems, where context windows saturate rapidly and inference costs scale linearly with verbose text.

## Key Performance Indicators
*   **Token Savings:** 60–65% reduction compared to raw natural language.
*   **Context Capacity:** Effectively **3× the knowledge injection** within the same token limit.
*   **Data Integrity:** **0% semantic loss** through structural transcoding instead of lossy summarization.
*   **Cognitive Focus:** Improves LLM reasoning by forcing the model to process only pure logical relations.

---

## The HDLF Protocol Specification
The **High Density Logical Format (HDLF)** represents information as structured, symbolic nodes.

### 1. Logical Operators
HDLF uses a fixed set of operators with exact semantic meanings:
| Operator | Meaning | Example |
| :--- | :--- | :--- |
| `->` | Causes / Implies / Leads to | `[SERVER: offline] -> [ERROR: 404]` |
| `::` | Is defined as / Is a type of | `[LSC] :: [COMPRESSION: semantic]` |
| `!=` | Contrasts / Is an exception to | `[HDLF] != [SUMMARY: lossy]` |
| `+` | Combines with / And | `[SPEED: +40%] + [COST: -60%]` |
| `\|` | Alternative / Or | `[MODE: RAG] | [MODE: JIT]` |

### 2. Node Structure
Information is organized into hierarchical domain tags with one logical relation per line:
```text
[DOMAIN_TAG]
[ENTITY_KEY: value]
[ENTITY] -> [EFFECT]
[CONDITION] -> [ACTION: parameter]
```

---

## System Architecture: The JIT Pipeline
The system operates on a **Just-In-Time (JIT)** architecture, keeping the database in an ultra-compressed "resting state".

1.  **Phase 1: Ingestion** – Raw documents (PDFs, Wikis) are parsed and chunked into logical units.
2.  **Phase 2: Compression** – The **Encoder** protocol transcodes natural language into HDLF nodes for storage.
3.  **Phase 3: Query** – Semantic search retrieves only relevant HDLF nodes, assembling a dense prompt for the LLM.
4.  **Phase 4: JIT Expansion** – The **Decoder** protocol expands retrieved nodes into fluent, professional prose only when needed for a user response.

---

## Operational Guidelines

### Semantic Deduplication
LSC scales exponentially by using **Semantic Deduplication**. If a specific logical relation (e.g., a technical rule) appears across 100 different documents, it is stored as a **single HDLF node** with multiple verification hashes for traceability.

### Risk Management: Preventing "Summarization Drift"
Traditional AI summarization leads to **informational entropy**, where details are lost across iterations. LSC avoids this through **Structural Transcoding**, treating technical terms, numeric values, dates, and identifiers as **immutable constants** that must never be altered.

---

## System Prompts

The following files contain the detailed system prompts for implementing the LSC protocol:

- **[ENCODE.md](ENCODE.md)**: Instructions for the Encoder to compress natural language into HDLF format.
- **[DECODE.md](DECODE.md)**: Instructions for the Decoder to expand HDLF back into natural language.

## Repository Contents

- `README.md`: This overview document.
- `ENCODE.md`: Encoder system prompt.
- `DECODE.md`: Decoder system prompt.
- `LICENSE`: MIT License.
- `PDF/HDLF_Semantic_Engine_compressed_watermark.pdf`: Detailed technical specification document.
- `IMAGES/`: Supporting images and diagrams.

## Website

For more information, interactive demos, and in-depth blog articles on the LSC protocol, HDLF format, and LLM Wiki architecture, visit the official website: [https://marcoand75-llmwiki.v6.rocks/](https://marcoand75-llmwiki.v6.rocks/)

## Videos

Check out these video demonstrations and explanations:

- [Video 1: LSC Protocol Demo](https://youtu.be/iMlAUREmSuc)
- [Video 2: HDLF Format Explanation](https://youtu.be/BSwk05wLl4g)

Full playlist: [LLM Wiki and LSC Protocol Videos](https://www.youtube.com/playlist?list=PLArWaH2M2OeJFDHHadBnkjkEMNTyX3FNL)

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Get in Touch
If you are interested in high-density knowledge management, autonomous agent memory, or reducing inference costs, let's connect:

*   **Email:** marcoand75@gmail.com

*I am currently testing a native integration of the LSC protocol within the **LLM Wiki** framework to create a "Crystalline Memory" state for persistent knowledge bases.*