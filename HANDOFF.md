# Limit Lab | Codex handoff

This folder contains the source of the SS 9657 probability revision website and its ready-to-run static files. The student is preparing for a December 21, 2026 exam, with about 80% expected to cover convergence. The December 13 local preview covers all 61 lecture photos in filename order. Photo 1 is IMG_1552 and photo 61 is IMG_1612. The first ten repeat the original material. The live version remains separate. Preserve the lessons, links, progress and current audience.

## Open this project

Open the folder containing this file in Codex. The website runs with no build step or network dependencies. For a local preview, run the following from the project root and open [the preview](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Only serve the `dist` directory. Stop the server with Ctrl+C. The live site and a local preview use different browser storage. Existing learner activity stays in the original browser on the original site.

## Published project

- Live site [Limit Lab](https://convergence-ss9657.niruhan.chatgpt.site)
- ChatGPT Sites project ID `appgprj_6b1f4dcdac288191a3065f419abbecdb`
- Check the current version and audience in Sites before deploying.
- Static directory `dist` in `.openai/hosting.json`

The Sites source and GitHub repository have separate histories. Local edits do not automatically update the live website. If the user asks to deploy and the session has authorized Sites access, open the existing project ID, check its latest version and merge changes with any newer work. Keep the URL and access settings. If Sites is unavailable, provide a local preview and a patch or updated source for a Sites-enabled session.

## What is already here

The local site has 21 lessons with interactive examples, guided proofs and exam reminders. Practice has six-question mixed quizzes, five topic sets, a 63-question review and 23 written prompts. The first six lesson IDs and the first eight proof positions are stable. The formula sheet links both the original PDF and a six-page supplement with worked practice. The 22 entries at `#corrections` distinguish corrections, notation, missing conditions, proof details and points already crossed out. Raw camera photos stay in the ignored `convergence notes/` folder outside `dist`.

## Where to edit

| File | Role |
| --- | --- |
| `topics.js` | Lesson IDs, order, titles, source page references, estimated minutes and chart colors |
| `content.py` | Authoring source for explanations, equations, guided proofs, checks and written prompts |
| `first_steps.py` | Opening examples, predictions and explanations for all 21 lessons |
| `exam_review.py` | Adapted practice and unofficial worked answers for the 17 parts of the 2018 final. Keep the source PDF outside the repository. |
| `dist/revision.js` | Introductory examples, four-mode grid and `#exam` practice. Self-assessments use the optional exam2018 field in existing local state. |
| `proof_contexts.py` | Goals, motivations, strategies and links for all guided proofs and separate practice solutions |
| `continuation.py` | CLT supplement and lessons 7–21. Each block separates fields with a line of three dashes |
| `definitions.py` | Searchable terms, aliases and the meaning of symbols in each lesson |
| `dist/definitions.js` | Lesson symbol keys, definition lookup and the Bernoulli outcome table |
| `corrections.py` | Note checks linked to photos and permanent lesson IDs |
| `dist/labs.js` | Experiments and thumbnails for lessons 7–21 keyed by lesson ID |
| `revision.typ` | Typst source for `dist/SS9657_Convergence_02.pdf` |
| `dist/content.js` | Generated lesson data and native MathML. Regenerate after changing topics or any Python source |
| `dist/app.js` | Hash routes, navigation, proof steps, formula selection, quizzes, saved lessons and progress |
| `dist/plots.js` | Native canvas chart functions, numeric controls, simulations and lesson illustrations |
| `dist/styles.css` | Responsive layout, themes, equation formatting and print styles |
| `dist/index.html` | Application shell and script order |
| `icons.cjs` | Optional icon generator using Lucide. Existing icons are already bundled |
| `verify.cjs` | Source checks for lesson, quiz, prompt, icon and asset consistency |
| `dist/SS9657_Convergence_01.pdf` | First two pages of short notes plus practice and answers |

## Add the next batch

Introduce each new variable or distribution in the text where it first appears. Add a matching guide in `definitions.py` for “Symbols in this lesson”. In prose, write `[[bernoulli|Bernoulli trial]]` to open a specific definition and include its key in the guide. Keep interactive links out of answer buttons. A written prompt can specify a definition key in its optional sixth field when it needs a different reference from the lesson.

1. Read the new notes carefully. Map sections to their source pages, identify missing assumptions, and distinguish extra teaching examples from lecture content. Preserve correct theorem conditions and notation.
2. Append stable IDs in `topics.js`. Follow the `lesson()` format in `continuation.py`. Each check stores the correct answer first and the browser shuffles choices. The final field supplies a written prompt and hint. The guided proof is reused as the solution.
   Add a concrete opening case in `first_steps.py`. Add the proof introduction under the same ID in `proof_contexts.py`. Use `{{lesson-id}}` for a numbered link. Give any separate practice solution its own introduction as the seventh prompt field. To open the guided proof directly, use `#lesson/<id>/proof`.
3. Add an illustration, a meaningful interactive experiment, controls and accessible results. Add a lab and a thumbnail to `dist/labs.js` using the same lesson ID. Keep the first six experiments in `dist/plots.js`.
4. Update formula selections, photo ranges, and the coverage assertions in `verify.cjs`. Keep the two PDF ranges clearly labelled. Bump asset versions in `dist/index.html` to refresh cached previews.
5. Preserve hash links and local storage keys `limitlab-v1` and `limitlab-tone`. Do not reset a learner’s progress. Keep uploaded note photos outside the published directory, and exclude unrelated personal details.
6. Regenerate, verify and preview. Check mathematical correctness, graph limits, slider endpoints, both themes, proof reveals and quiz retries. Check phone widths of 320 and 390 pixels and a desktop layout. Confirm bookmarks and completion survive reload.

## Regenerate and verify

Python 3 and Pandoc on PATH are required to regenerate MathML. The prebuilt site can run without them. The original environment used Python 3.12, Pandoc 3.1.11.1 and Node.js 24. To regenerate icons only, the original Lucide version was 1.8.0.

```sh
python3 content.py
node verify.cjs
node --check dist/app.js
node --check dist/revision.js
node --check dist/definitions.js
node --check dist/plots.js
node --check dist/labs.js
node --check dist/content.js
```

To rebuild the supplement with Typst 0.15, run the following from the project root.

```sh
typst compile --font-path dist/fonts revision.typ dist/SS9657_Convergence_02.pdf
```
