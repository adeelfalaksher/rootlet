# Rootlet

Every mistake has a root.

Rootlet is a misconception-first educational web app for ConstructEd 2026. Instead of providing an answer, it helps learners pinpoint a plausible foundational gap, manipulate a visual counterexample, explain the rule back and test independent transfer.

**Live app:** https://rootlet-constructed.vercel.app

## Run
Open `index.html` using any local HTTP server, e.g. `python -m http.server 8000` then visit http://localhost:8000. No build or dependencies needed. Vercel serves the static frontend and optional API endpoint.

```sh
node engine.test.cjs
```

## Core workflow
- Four curated misconception families: binomial expansion, chain rule, Newton's third law, recursive base cases.
- Custom step-level input and optional browser speech recognition. The deterministic classifier abstains when evidence is missing or unsupported.
- Clickable prerequisite concept map. Suspected nodes are not assumed mastered. The root only changes to provisional verification after teach-back and transfer.
- Interactive Canvas simulations with live numeric controls, accessible text descriptions and a simplified coach.
- Low-load mode triggered by self-report or retry count, not clinical emotion inference.
- A rubric checks a choice plus key conceptual terms in the learner's written explanation. Independent first-attempt transfer is tracked separately from retries.
- Browser-local session telemetry, JSON export, reset and a classroom evaluation research plan.

## Architecture
```mermaid
flowchart LR
 A[Problem and reasoning] --> B[Local bounded classifier]
 B -->|Supported hypothesis| C[Prerequisite map]
 B -->|Uncertain| U[Clarify or optional consented AI]
 U -->|Validated family and exact excerpt| C
 C --> D[Canvas visual exploration]
 D --> E[Socratic coach]
 E --> F[Teach-back rubric]
 F --> G[Novel transfer]
 G --> H[Local session metrics]
```
`index.html`, `styles.css`, `app.js`: responsive user interface and simulation logic. `engine.js`: all deterministic curriculum, diagnosis and measurement logic. `api/diagnose.js`: optional bounded server-side Gemini classification with input validation, timeouts, exact excerpt constraint, consent, best-effort in-instance rate limiting and no raw input logging. It is unavailable until a provider key/model is configured. No secret is included.

## Optional AI configuration
On the new Vercel project, configure `GEMINI_API_KEY` and `GEMINI_MODEL` using the environment variable dashboard. Choose a currently available free-tier model and confirm provider terms, quotas and data handling before enabling. Never put the key in the repository or frontend. Without configuration, the entire curated workflow still works; the opt-in AI check returns an explicit unavailable state. The AI classifies only the four supported families and does not generate arbitrary simulations or answers. Browser speech uses the browser's speech service, where available.

## Evaluation
The evidence lab reports local event data, including number of sessions, first-attempt transfer rate, root distance and self-reported difficulty before/after. These are not demonstrated learning gains. The proposed comparative pilot uses expert-labeled synthetic cases, usability sessions, randomized transfer measures and delayed retention. See [ConstructEd write-up](SUBMISSION.md).

## Privacy and limitations
No account, tracking scripts, database or hidden telemetry. Draft text and records are stored in browser local storage; records export excludes free-text input. The optional AI service transmits question and reasoning only after explicit user consent. Browser local storage is not encrypted at rest and may persist on a shared device; clear progress after use. The pattern classifier and keyword rubric are bounded heuristics, not validated pedagogical assessments. The local rate limiter is not distributed and should be supplemented with platform-level controls before broad public AI rollout. The current four curriculum modules are intentionally narrow.

Created for ConstructEd 2026. AI-assisted implementation and design; educational content and deterministic rules are inspectable and auditable.



### Visual design
Rootlet adapts the free-remix Brightpath Framer template by Webestica, supplied as an editable design by the project owner. Template imagery is incorporated through its original Framer CDN, not redistributed as a standalone asset pack. The application implementation and diagnostic engine are Rootlet's own. Bricolage Grotesque and Instrument Sans are distributed under their included SIL Open Font License.
