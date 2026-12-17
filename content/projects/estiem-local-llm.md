---
id: 2
title: "ESTIEM Local LLM"
description: "I work on the architecture that connects a local language model to ESTIEM’s organizational documents."
techStack: ["LLMs","RAG"]
link: /projects/estiem-local-llm
featured: true
---

## Questions about internal documents

The project uses retrieval-augmented generation to answer questions about ESTIEM documents. My contribution focuses on architectural integration between retrieval and a local language model.

## The handoff to the model

A retrieval component selects passages relevant to a question. Those passages supply context for the model when it drafts an answer. This separation matters when investigating mistakes. If the evidence is missing, the first place to look is retrieval. If the evidence is present, the next question is how the model used it.

This overview describes the architecture at a conceptual level. It omits internal documents and implementation details.
