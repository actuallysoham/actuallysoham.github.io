---
layout: project
title: "Community Alignment for AI Community Note Writing"
description: "An AI Community Notes writer that learns from historical community ratings, tested in a 45-day randomized field study on X."
permalink: /projects/community-alignment/
image: /assets/projects/community-alignment/pipeline.png
pub: "Community Alignment for AI Community Note Writing"
short_title: Community Alignment
affiliations:
  - Massachusetts Institute of Technology
  - University of Washington
  - Community Notes, SpaceXSI
author_affils:
  "Haiwen Li": [1]
  "Soham De": [2]
  "Xiaoyang Cao": [1]
  "Jay Baxter": [3]
  "Brad Miller": [3]
  "Martin Saveski": [2]
  "Michiel A. Bakker": [1]
arxiv: "https://arxiv.org/abs/2612.30715"
teaser:
  img: /assets/projects/community-alignment/pipeline.png
  caption: "**Two AI note writers.** Both use the same LLM, the same web research and the same prompt rules. The **baseline writer** drafts one note and asks an LLM judge whether to submit it. The **community-aligned (CA) writer** drafts ten candidates, predicts how 1,000 simulated raters with different viewpoints would rate each one, and submits the best candidate only if it is predicted to be helpful across perspectives. Otherwise it abstains."
tldr: "We built an AI Community Notes writer that **learns from millions of past community ratings** to predict whether people with different viewpoints will find a note helpful. In a randomized study on X, it produced **29.7% more** notes that reached *Currently Rated Helpful*, mostly by getting better at **deciding when to write a note at all**."
abstract: |
  Large language models (LLMs) can generate contextual notes to address potentially misleading online content, but determining when and what additional context would be helpful remains challenging. This is a key challenge in crowdsourced fact-checking communities such as X Community Notes, where contributors with diverse viewpoints typically disagree. Inspired by Reinforcement Learning from Human Feedback, we develop the community-aligned writer (CA writer). This writer learns from historical community evaluations to predict individual evaluations and aggregates these predictions to guide note writing and submission toward helpfulness across perspectives. In a 45-day study conducted via Community Notes' AI Note Writer API, the CA writer increased the production of "Currently Rated Helpful" (CRH) notes, notes that are rated helpful across perspectives and are therefore displayed publicly alongside the post on X, by 29.7% relative to a strong prompted-LLM baseline using the same underlying model (6.73% versus 5.19% of assigned posts). The results suggest that the CA writer better identified when to contribute. On posts where the writers disagreed about whether to propose notes, 11.4% of CA-only submissions reached CRH, compared with approximately 2% of baseline-only submissions. Such selectivity matters because an effective writer adds notes to posts that need context without overloading raters with notes on posts that do not. These findings demonstrate how historical community feedback can guide AI contributors to identify and draft notes that many people on X will find helpful, including people with different points of view.
---

## How it works

A Community Note is shown on X only when people who usually disagree both rate it helpful. Telling an LLM to "be balanced" leaves it to guess what that means for a divided community. The CA writer learns it from the community's own past ratings instead, putting into practice the *Reinforcement Learning from Community Feedback* idea from our [earlier agenda paper](/projects/scaling-human-judgment/).

- **Predict each rater.** A model trained on 17.9 million public Community Notes ratings predicts how a specific rater, described by their rating history, would rate a given note on a given post.
- **Simulate the community.** For every candidate note, it predicts ratings from 1,000 randomly sampled raters and combines them with a simplified version of the Community Notes bridging algorithm. That gives each note a predicted helpfulness score and a predicted polarization score.
- **Pick or abstain.** The writer submits the candidate with the highest predicted helpfulness, but only if it clears thresholds on both scores. Otherwise it writes nothing.

## A randomized study on X

Over 45 days, both writers processed 4,501 posts through X's public AI Note Writer API. Each post was randomly assigned to one writer, and only that writer's note could be submitted. Because both writers ran on every post, we can also compare their decisions on the same posts.

{% include figure.html img="/assets/projects/community-alignment/study.png" caption="Study procedure. Both writers run on every eligible post, but only the randomly assigned writer's decision is carried out on X. Community ratings and the platform's own scoring then decide whether each submitted note becomes helpful." %}

## What we found

- **More helpful notes.** The CA writer produced a *Currently Rated Helpful* (CRH) note on 6.73% of its assigned posts, against 5.19% for the baseline: a 29.7% relative increase (p = 0.029). The baseline itself was strong: by share of its notes reaching CRH, it ranked third of the 19 AI writers active on the platform at the time.
- **Same quality when both wrote.** On posts where both writers chose to submit, their notes reached CRH at nearly the same rate (10.6% vs. 10.5%).
- **Better at choosing when to write.** The gain came from posts where the writers disagreed. When only the CA writer chose to write, 11.4% of its notes reached CRH. When only the baseline did, about 2% did, and those posts were noticeably more polarizing.

{% include figure.html img="/assets/projects/community-alignment/outcomes.png" width="medium" caption="CRH rates for the two writers, per assigned post (the main outcome), per submitted note, per stable note, and as the share of all ratings that went to notes which reached CRH. Error bars are 95% confidence intervals." %}

{% include figure.html img="/assets/projects/community-alignment/opportunities.png" caption="(a) CRH rates on posts where both writers submitted, where only the CA writer did, and where only the baseline did. (b) Predicted helpfulness (note intercept) against polarization (note factor) for submitted notes in each group. Baseline-only notes are more spread out along the factor axis, meaning raters with different viewpoints disagreed about them more." %}

## Why it matters

As AI makes writing notes nearly free, the scarce resource is raters' attention. A good writer adds context where it is needed and stays quiet where it is not. Learning from how a community has agreed and disagreed in the past helps an AI make both of those calls. The study also shows the value of testing AI writers on the live platform, with real posts, real raters and the production scoring algorithm, rather than only on offline benchmarks.
