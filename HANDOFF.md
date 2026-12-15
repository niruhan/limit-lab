# Limit Lab | Codex handoff

This folder contains the source of the SS 9657 probability revision website and its ready-to-run static files. The student is preparing for a December 21, 2026 exam, with about 80% expected to cover convergence. The course references follow the 61 lecture photos in filename order. Photo 1 is IMG_1552 and photo 61 is IMG_1612. The first ten repeat the original material. The live version remains separate. Preserve the lessons, links, progress and current audience.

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

The exam revision follows the 61 lecture photos. It omits the resampling material at the student's request, including all of photo 16. The 20 lessons retain their permanent IDs. There are 15 guided class proofs, five statement-only lessons and one separate tower-property proof from photo 3. Numerical controls illustrate lecture formulas. Practice contains 60 quiz questions and 16 proof prompts. The 20 note checks distinguish corrections, notation, missing conditions, proof details and crossed-out lines.

Keep past exams, supplementary solutions and the unfiltered PDF packs outside the active site. The formula sheet can be filtered and printed or saved as a PDF. Older study material is available in Git history. Raw photos stay in the ignored `convergence notes/` directory outside `dist`.

## Class notation

Use “convergence in distribution” and $X_n\xrightarrow{D}X$ throughout. Reserve $X_n\overset{D}{=}X$ for equality in distribution. Use $C_X$ for the continuity points of $F_X$ and $L_r$ with a subscript. Match the notation on photos 9, 19, 25 and 27. Keep permanent lesson IDs such as `probability-law` unchanged. The formula sheet and four-mode grid share `convergenceKey` in `content.py`.

## Adaptive study plan

The original checklist covers 20 lessons from Dec 14 through Dec 19. Each Toronto day, unfinished lessons from earlier dates take priority. The plan distributes the remaining work through Saturday at up to four lessons per day. Sunday absorbs any overflow alongside final review. If the remaining days including Sunday would need more than four per day, split the load evenly and show a stronger warning. Exam morning stays at 30 minutes. Added lessons get an estimated 30 minutes each.

Only lesson completion triggers rollover. Daily tasks stay with their dates and self-checks follow lesson IDs. The existing `limitlab-v1` entry stores the adjusted dates under `plan.schedule`. Past lists retain their practice questions and scores. The last appearance of each lesson is its active assignment. Keep mixed review at 60 questions even when Sunday has catch-up lessons. Test date changes with `node verify.cjs`.

## Where to edit

| File | Role |
| --- | --- |
| `topics.js` | Lesson IDs, order, titles, source page references, estimated minutes and chart colors |
| `lessons.py` | Ordered lessons, proof photo numbers, steps or statement focus, interactive prompts, reminders and quizzes |
| `content.py` | Compile native MathML, lesson links and proof prompts, including the separate tower property |
| `dist/revision.js` | Class proof and statement labels, four-mode grid, practice shortcut |
| `dist/plan.js` | Toronto study dates, completion and lesson-specific self-checks |
| `proof_contexts.py` | Goals, motivations, strategies and links for all guided proofs and separate practice solutions |
| `definitions.py` | Searchable terms, aliases and the meaning of symbols in each lesson |
| `dist/definitions.js` | Lesson symbol keys, definition lookup and the Bernoulli outcome table |
| `corrections.py` | Note checks linked to photos and permanent lesson IDs |
| `dist/labs.js` | Experiments and thumbnails for lessons 7–20 keyed by lesson ID |
| `dist/content.js` | Generated lesson data and native MathML. Regenerate after changing topics or any Python source |
| `dist/app.js` | Hash routes, navigation, proof steps, formula selection, quizzes, saved lessons and progress |
| `dist/plots.js` | Native canvas chart functions, numeric controls, simulations and lesson illustrations |
| `dist/styles.css` | Responsive layout, themes, equation formatting and print styles |
| `dist/index.html` | Application shell and script order |
| `icons.cjs` | Optional icon generator using Lucide. Existing icons are already bundled |
| `verify.cjs` | Source checks for lesson, quiz, prompt, icon and asset consistency |

## Add the next batch

Introduce each new variable or distribution in the text where it first appears. Add a matching guide in `definitions.py` for “Symbols in this lesson”. In prose, write `[[bernoulli|Bernoulli trial]]` to open a specific definition and include its key in the guide. Keep interactive links out of answer buttons. A written prompt can specify a definition key in its optional sixth field when it needs a different reference from the lesson.

1. Read the new notes carefully. Map sections to their source pages, identify missing assumptions, and distinguish extra teaching examples from lecture content. Preserve correct theorem conditions and notation.
2. Use stable IDs in `topics.js` and `lessons.py`. Store the correct answer first. For a proof worked in class add the goal, motivation, idea and connections in `proof_contexts.py`. For a result given without a derivation, use empty steps and a short focus paragraph. Add its photo reference in either case. The compiler fills in links using `{{lesson-id}}`.
3. Add an illustration, a meaningful interactive experiment, controls and accessible results. Use `prompt` to explain the axes, `tryIt` for a concrete comparison and `takeaway` to connect the result to the lecture. Add a lab and a thumbnail to `dist/labs.js` using the same lesson ID. Keep the first six experiments and all `comparisons` presets in `dist/plots.js`. Link directly to an experiment with `#lesson/<id>/experiment`.
4. Update the study plan and coverage checks. Bump asset versions in `dist/index.html`.
5. Preserve hash links and local storage keys `limitlab-v1` and `limitlab-tone`. Do not reset a learner’s progress. Keep uploaded note photos outside the published directory, and exclude unrelated personal details.
6. Regenerate, verify and preview. Check mathematical correctness, graph limits, slider endpoints, both themes, proof reveals and quiz retries. Check phone widths of 320 and 390 pixels and a desktop layout. Confirm bookmarks and completion survive reload.

## Regenerate and verify

Python 3 and Pandoc on PATH are required to regenerate MathML. The prebuilt site can run without them. The original environment used Python 3.12, Pandoc 3.1.11.1 and Node.js 24. To regenerate icons only, the original Lucide version was 1.8.0.

```sh
python3 content.py
node verify.cjs
node --check dist/plan.js
node --check dist/app.js
node --check dist/revision.js
node --check dist/definitions.js
node --check dist/plots.js
node --check dist/labs.js
node --check dist/content.js
```
