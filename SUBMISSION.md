# Rootlet — Every mistake has a root

## Elevator pitch
Rootlet turns wrong answers into learning evidence by tracing a possible prerequisite gap, letting students test a visual counterexample, and requiring a teach-back plus novel transfer check before a concept is provisionally verified.

## Inspiration and educational problem
A learner may arrive at an incorrect answer for multiple reasons: an arithmetic slip, a misapplied rule, or a deeper misunderstanding. Answer-first tutoring often addresses the visible result rather than the reasoning behind it. Rootlet focuses on the gap between correct performance and durable understanding, especially for high-school and introductory college STEM learners. It draws on formative assessment, self-explanation and cognitive load research.

## What it does
Learners enter a question and their rough reasoning or open a curated case. Rootlet identifies an evidence-supported misconception hypothesis (or abstains), shows a navigable prerequisite map, and offers a related interactive visual simulation rather than the original solution. A gentle, step-by-step coach adapts to self-reported difficulty and repeated attempts. The learner then corrects a fictional peer's explanation and attempts a new transfer problem. A concept receives provisional verification only after both checks.

Four initial misconception families cover binomial expansion, compound derivatives, paired forces and recursive termination. Optional browser voice input supports think-aloud reasoning. Session metrics stay on-device by default.

## How we built it
An accessible responsive web interface contains original conceptual illustrations and four Canvas models. A deterministic, transparent classification engine maps learner reasoning to a bounded taxonomy; it abstains on unsupported or ambiguous cases. A consent-gated serverless Gemini classifier is included as an optional extension, validated against an exact evidence excerpt and a fixed set of concept families. It requires a configured provider key and model; the local engine needs neither. Session data is stored locally, with export and reset controls.

## Challenges
Avoiding confident false diagnosis, avoiding direct answers, distinguishing first attempts from repeated tries, and supporting low cognitive load without claiming to infer emotion. We use conservative hypotheses, explicit uncertainty, local scoring, adaptive hints and no misleading efficacy claims.

## Evaluation and evidence
The app records first-attempt transfer separately from later success, diagnostic root distance, completed sessions and subjective difficulty change. A single successful session is not proof of improvement. In the proposed four-phase evaluation:
1. Collect balanced expert-labeled reasoning examples. Measure diagnostic precision, recall, abstention and disagreements.
2. Conduct 5–8 consented usability sessions to identify navigation and explanation failures.
3. Pilot a randomized comparison with 30 consenting learners using identical topics and matched novel transfer items. Report sample sizes, uncertainty and first-attempt transfer rates rather than invented baseline numbers.
4. Run a delayed retention check one week later and have teachers review aggregated outcomes; protect identifiable learner data.

Design research: Black & Wiliam, Assessment and Classroom Learning (1998), https://doi.org/10.1080/0969595980050102; Chi et al., Eliciting Self-Explanations Improves Understanding (1994), https://doi.org/10.1207/s15516709cog1803_3; Sweller, Cognitive Load During Problem Solving (1988), https://doi.org/10.1207/s15516709cog1202_4. These motivate the interaction, not claimed product effectiveness.

## What's next
Expand the expertly reviewed misconception curriculum, measure diagnostic accuracy on held-out examples, strengthen written-feedback evaluation, and add an educator-controlled aggregated classroom dashboard with consent and deletion policies. Enable the optional AI integration after free-tier and privacy verification.

## ConstructEd themes
Understand and Diagnose: explicit misconception hypotheses and prerequisite mapping.
Explain and Explore: manipulable counterexamples.
Support and Empower: nonjudgmental coaching, calm mode and agency in teach-back.

## Disclosure
AI coding assistance was used. The current local engine is deterministic and auditable. Gemini-assisted classification is optional and requires server-side configuration. No fabricated classroom results or baseline learning gains are presented.

Live app: https://rootlet-constructed.vercel.app
Source: https://github.com/adeelfalaksher/rootlet
