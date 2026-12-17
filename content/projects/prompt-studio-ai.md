---
id: 6
title: "PromptStudio AI"
description: "Turn reusable prompt templates into forms and preview the assembled text as you type."
techStack: ["React 19","TypeScript","Vite","Tailwind CSS","localStorage"]
link: /projects/prompt-studio-ai
github: https://github.com/erenhasankasap/prompt-studio-ai
demo: https://prompt-aistudio.netlify.app/
---

## A template becomes a form

Write `Explain {{concept}} to {{audience}}` in the playground. Automatic variable detection creates two fields. Enter “gradient descent” and “first-year students” and the live preview reads “Explain gradient descent to first-year students”.

## Managing the library

Create, edit or delete templates, assign categories, search the text and filter by category, model or favorites. The app stores templates in the current browser’s localStorage. Clearing site data removes them.

Model labels help organize prompts. To run a prompt, copy the preview into your preferred AI tool.
