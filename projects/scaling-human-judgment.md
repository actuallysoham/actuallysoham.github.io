---
layout: project
title: "Scaling Human Judgment in Community Notes with LLMs"
description: "A research agenda for integrating AI within Community Notes while preserving human judgement."
permalink: /projects/scaling-human-judgment/
image: /assets/projects/scaling-human-judgment/future.png
pub: "Scaling Human Judgment in Community Notes with LLMs"
affiliations:
  - Massachusetts Institute of Technology
  - University of Washington
  - Berkman Klein Center, Harvard University
  - Stanford University
  - X Community Notes
author_affils:
  "Haiwen Li": [1]
  "Soham De": [2]
  "Manon Revel": [3]
  "Andreas Haupt": [4]
  "Brad Miller": [5]
  "Keith Coleman": [5]
  "Jay Baxter": [5]
  "Martin Saveski": [2]
  "Michiel A. Bakker": [1]
arxiv: "https://arxiv.org/abs/2506.24118"
teaser:
  img: /assets/projects/scaling-human-judgment/future.png
  caption: "**From all-human to human–LLM Community Notes.** Today (top), people write notes and other people rate them; the bridging algorithm picks the notes found helpful across perspectives. In the future (bottom), LLMs also write notes or help human writers, while rating stays human-only, and feedback from raters flows back to improve the LLMs."
tldr: "Let both humans and LLMs write Community Notes, but keep **humans as the judges** of what is helpful. Their feedback can then train better note-writing models, which we call **Reinforcement Learning from Community Feedback (RLCF)**."
abstract: |
  This paper argues for a new paradigm for Community Notes in the LLM era: an open ecosystem where both humans and LLMs can write notes, and the decision of which notes are helpful enough to show remains in the hands of humans. This approach can accelerate the delivery of notes, while maintaining trust and legitimacy through Community Notes' foundational principle: A community of diverse human raters collectively serve as the ultimate evaluator and arbiter of what is helpful. Further, the feedback from this diverse community can be used to improve LLMs' ability to produce accurate, unbiased, broadly helpful notes—what we term Reinforcement Learning from Community Feedback (RLCF). This becomes a two-way street: LLMs serve as an asset to humans—helping deliver context quickly and with minimal effort—while human feedback, in turn, enhances the performance of LLMs. This paper describes how such a system can work, its benefits, key new risks and challenges it introduces, and a research agenda to solve those challenges and realize the potential of this approach.
---

## A two-way street

- **LLMs help humans.** AI note writers can deliver context quickly and at scale, including on posts that human writers never get to.
- **Humans help LLMs.** A diverse community of human raters stays the final judge of what is helpful, and their ratings become a training signal for better note-writing models.

## Research agenda

The paper lays out the risks this approach introduces and six directions for research to address them.

{% include figure.html img="/assets/projects/scaling-human-judgment/agenda.png" caption="A research agenda for LLM-powered Community Notes: (1) customized LLMs for note generation; (2) AI co-pilots for human writers; (3) AI assistance for human raters; (4) note matching, which adapts existing helpful notes to new, similar contexts; (5) evolving the core algorithm for AI-generated content; (6) building robust, open infrastructure." %}

Parts of this vision are now live on X, where AI-written notes are rated by the same human community as every other note. For a first look at how human feedback shapes them in practice, see our follow-up study on [Collaborative Notes](/projects/collaborative-notes/).
