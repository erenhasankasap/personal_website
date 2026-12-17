---
id: 1
title: "Fuzzy Logic-Based RAG Retrieval"
description: "How should a retrieval system rank a strong semantic match from an unreliable source? Explore a draft model with 27 fuzzy rules."
techStack: ["MATLAB","Fuzzy Logic Toolbox","RAG"]
link: /projects/fuzzy-logic-rag-retrieval
featured: true
github: https://github.com/erenhasankasap/fuzzy-logic-rag-retrieval
---

## From evidence to a score

Our six-person team at Yıldız Technical University built this draft for a Fuzzy Logic course using MATLAB Fuzzy Logic Toolbox. It scores a document after retrieval. An upstream system must supply all three signals on a scale from 0 to 1.

## Reading the rule base

Each input has two trapezoidal shoulders and a triangular middle. Low stays at full membership through 0.2 and falls to zero at 0.5. Medium peaks at 0.5 and spans 0.2 to 0.8. High rises from 0.5 to 0.8 and stays at full membership through 1.

Each of the 3³ combinations has one unit-weight rule. The weakest membership determines how high to clip its output. At each score x, the largest clipped value becomes μ(x). The vertical line marks the centroid, Σ xμ(x) / Σ μ(x), sampled at 101 integer points from 0 to 100.

For example, set both similarities to 1 and reliability to 0. Rule 25 in the FIS selects High, giving 75. Raising reliability to 1 selects Very High. Its flat top and sloped edge place its centroid below 100.

## Scope

The supplied FIS takes precomputed values. It does not retrieve documents, compute embeddings or generate answers. Retrieval quality has yet to be measured on a labeled benchmark.
