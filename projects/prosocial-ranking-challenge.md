---
layout: project
title: "The Prosocial Ranking Challenge: Reducing Polarization on Social Media without Sacrificing Engagement"
description: "A six-month field experiment with 9,386 users comparing five alternative ranking algorithms across Facebook, X/Twitter and Reddit during the 2024 US presidential election."
permalink: /projects/prosocial-ranking-challenge/
image: /assets/projects/prosocial-ranking-challenge/system.png
pub: "The Prosocial Ranking Challenge: Reducing Polarization on Social Media without Sacrificing Engagement"
short_title: The Prosocial Ranking Challenge
mark_notes:
  - "Author affiliations are listed in the paper"
arxiv: "https://arxiv.org/abs/2603.19626"
teaser:
  img: /assets/projects/prosocial-ranking-challenge/system.png
  caption: "Participants installed a custom browser extension that took the top 30–50 items each platform served and sent them to our ranking server, which reordered, removed or added items in real time before the feed was shown."
tldr: "We ran **five alternative ranking algorithms** on the real feeds of **9,386 people** across Facebook, X/Twitter and Reddit for six months around the 2024 US election. Together they **reduced affective polarization**, and on X/Twitter they even **increased time spent**."
abstract: |
  We report the first direct comparisons of multiple alternative social media algorithms on multiple platforms on outcomes of societal interest. We used a browser extension to modify which posts were shown to desktop social media users, randomly assigning 9,386 users to a control group or one of five alternative ranking algorithms which simultaneously altered content across three platforms for six months during the US 2024 presidential election. This reduced our preregistered index of affective polarization by an average of 0.03 standard deviations (*p* < 0.05), including a 1.5 degree decrease in differences between the 100 point inparty and outparty feeling thermometers. We saw reductions in active use time for Facebook (−0.37 min/day) and Reddit (−0.2 min/day), but an *increase* of 0.32 min/day (*p* < 0.01) for X/Twitter. We saw an increase in reports of negative social media experiences but found no effects on well-being, news knowledge, outgroup empathy, perceptions of and support for partisan violence. This implies that bridging content can improve some societal outcomes without necessarily conflicting with the engagement-driven business model of social media.
---

## The five algorithms

Each participant was randomly assigned to the platforms' default ranking (control) or to one of five algorithms. Each uses language-model-based classifiers to find and promote "prosocial" content: posts or comments that are informative, constructive, pro-democracy or divide-bridging. Two were chosen by the authors, and three through a peer-reviewed competition.

- **Uprank Bridging:** rerank posts and comments by how "bridging" they are, using experimental classifiers added to Jigsaw's Perspective API.
- **Uprank Bridging, Downrank Toxic:** the same, and also push down content flagged as toxic or outrage-inducing.
- **Challenging Stereotypes:** replace political content with ideologically surprising posts that challenge stereotypes of Democrats and Republicans.
- **Diverse Approval:** replace political content with posts predicted to be interesting and engaging to both Republicans and Democrats.
- **Add News:** add personally relevant news from factual, ideologically diverse news organizations.

{% include figure.html img="/assets/projects/prosocial-ranking-challenge/timeline.png" caption="Experiment timeline. Participants took a baseline survey at signup (W1), a midline survey before the November 2024 election (W2), and an endline survey before the January 2025 inauguration (W3)." %}

## What we found

- **Less polarization.** Pooled across all five algorithms, affective polarization fell by 0.03 standard deviations. Participants felt both warmer toward the other side and cooler toward their own. Every algorithm's estimate pointed the same way; the effects of *Uprank Bridging, Downrank Toxic* and *Add News* were statistically significant on their own.
- **Engagement isn't always the cost.** Active time fell on Facebook and Reddit but *rose* on X/Twitter. Platforms are not necessarily on the frontier between "good for society" and "good for business".
- **Some trade-offs.** Participants reported more negative social media experiences, driven mainly by *Add News* and *Challenging Stereotypes*. We found no effects on well-being, news knowledge, outgroup empathy, or perceptions of and support for partisan violence.

{% include figure.html img="/assets/projects/prosocial-ranking-challenge/results.png" width="medium" caption="Effects on affective polarization (left, in standard deviations) and active time per platform (right, in minutes per day), pooled across all algorithms (top) and per algorithm (bottom). \"Bridging Pooled\" combines the two Uprank Bridging algorithms. (* p < 0.1, ** p < 0.05, *** p < 0.01)" %}
