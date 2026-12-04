---
layout: project
title: "How Human Feedback Shapes AI-generated Community Notes"
description: "An analysis of all Collaborative Notes on X and all instances of human feedback on them."
permalink: /projects/collaborative-notes/
image: /assets/projects/collaborative-notes/lifecycle.png
pub: "How Human Feedback Shapes AI-generated Community Notes"
short_title: Collaborative Notes
affiliations:
  - University of Washington
arxiv: "https://arxiv.org/abs/2606.30905"
teaser:
  img: /assets/projects/collaborative-notes/lifecycle.png
  caption: "**Lifecycle of a Collaborative Note on X.** (1) An LLM drafts a note for a potentially misleading post. (2) Human contributors rate it and may suggest revisions; the Community Notes algorithm scores it from the ratings. (3) A not-helpful verdict triggers an automated revision that incorporates rater suggestions, and the revised note is rated again."
tldr: "We analyze **all 19,146** Collaborative Notes on X and **211,850** instances of human feedback on them. Human feedback makes AI-drafted notes more helpful, but too few people take part for most of them to reach helpful status."
abstract: |
  Community Notes, a bridging-based crowd-sourced fact-checking system, has emerged as a new mechanism for moderating misleading information on social media and has been adopted by major platforms including X, Facebook, Instagram, Threads, and TikTok. Since its introduction, there has been an open question about what role AI could play in scaling and optimizing the system. Recently, X extended its Community Notes system by introducing *Collaborative Notes*: notes initially drafted by an LLM and iteratively refined based on feedback from human contributors. In this work, we systematically analyze the complete corpus of 19,146 collaborative notes and 211,850 instances of human feedback. First, we develop a taxonomy of human suggestions for improving AI-generated note drafts and find that suggestions involving factual corrections and additional context are most likely to be incorporated, while subjective policy judgments rarely are. Second, we examine changes in helpfulness across versions of collaborative notes and find that human feedback leads to more helpful notes, with the greatest impact coming from suggestions that challenge the main claim in the previous draft, particularly when submitted by more active contributors. Finally, we find that although collaborative notes improve through human feedback, they reach helpful status and are shown on the platform at lower rates than human-only or AI-only notes, with limited human participation emerging as a key bottleneck. Nevertheless, rather than serving as a weaker substitute, collaborative notes tend to play a complementary role, predominantly targeting posts that do not attract human-only or AI-only notes. Our analysis provides an initial description of efforts to use AI to improve crowdsourced content moderation in a real-world moderation system and outlines pathways for future improvements to such features.
---

## Which suggestions get used?

We built a taxonomy of the revision suggestions people leave on AI drafts. Suggestions that correct facts or add context are the most likely to be incorporated into the next version; suggestions that make subjective policy judgments rarely are.

{% include figure.html img="/assets/projects/collaborative-notes/incorporation.png" caption="Fraction of suggestions with a given intent, evidence level, or level of actionability that are incorporated into the collaborative note (n = 7,004)." %}

## Does feedback make notes better?

Yes. Notes become more helpful across versions, and notes with longer revision histories improve the most. The largest gains come from suggestions that challenge the main claim of the previous draft, especially when they come from more active contributors.

{% include figure.html img="/assets/projects/collaborative-notes/chain-length.png" width="medium" caption="Mean improvement in note helpfulness score relative to the first version, by chain length. Error bars are bootstrapped 95% CIs." %}

## How do they compare to other notes?

Even after improving, collaborative notes reach *Currently Rated Helpful* status, and are shown on the platform, at lower rates than human-only or AI-only notes. The main bottleneck is limited human participation. Still, collaborative notes mostly appear on posts that get no human-only or AI-only note, so they complement the other notes rather than standing in as a weaker substitute.

{% include figure.html img="/assets/projects/collaborative-notes/status.png" caption="Collaborative notes compared with non-collaborative notes. *Collab (all)* is every version of every collaborative note; *Collab (best)* is the best version of each. Left: helpfulness scores. Right: share of notes rated Currently Rated Helpful (CRH), Needs More Ratings (NMR), or Currently Rated Not Helpful (CRNH)." %}
