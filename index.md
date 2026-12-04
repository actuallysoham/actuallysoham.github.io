---
layout: default
---

<section class="home-hero" markdown="1">

{% include profile-header.html %}

## About Me

I'm a PhD candidate at the <a href="https://www.washington.edu">University of Washington</a>, advised by <a href="https://faculty.washington.edu/msaveski">Martin Saveski</a>. I study <a href="https://dl.acm.org/doi/10.5555/3692070.3693952">pluralistic alignment</a> and <a href="https://arxiv.org/pdf/1606.06565">scalable oversight</a> in algorithmic systems that mediate human interaction at scale. My research evaluates existing approaches that use AI to steer these systems toward <a href="https://humancompatible.ai/news/2024/01/18/the-prosocial-ranking-challenge-60000-in-prizes-for-better-social-media-algorithms/">pro-social</a> objectives ({% include cite.html pub="How Human Feedback Shapes AI-generated Community Notes" label="ICWSM 2027" %}) and designs new ones ({% include cite.html pub="Supernotes: Driving Consensus in Crowd-Sourced Fact-Checking" label="WWW 2025" %}, {% include cite.html pub="Scaling Human Judgment in Community Notes with LLMs" label="JOTS 2025" %}, {% include cite.html pub="The Prosocial Ranking Challenge: Reducing Polarization on Social Media without Sacrificing Engagement" label="arXiv 2026" %}). Some of my work is now deployed on platforms used widely across the world ({% include cite.html pub="Question the Questions: Auditing Representation in Online Deliberative Processes" label="WWW 2026" %}).

Previously, I was a Visiting Student Researcher and Research Scientist Intern at <a href="https://ai.meta.com/research/">Meta Superintelligence Labs (FAIR)</a>, and a Research Intern at <a href="https://www.microsoft.com/en-us/research/lab/microsoft-research-india/">Microsoft Research India</a>. I graduated magna cum laude from <a href="https://www.ashoka.edu.in/">Ashoka University</a> with a Gold Medal in Computer Science. Beyond academics, I'm a competent artist, photographer, archer and an incompetent pianist.

If you're interested in my research (and even if you aren't) let's chat 💬, get <a href="https://sohamde.in/seattle-cafe-list.html">coffee</a>  ☕ and/or <a href="https://www.corner.inc/list/e95b5dee-3a77-4c01-b562-9b9d0417e5c8">hike</a> up a mountain ⛰️!

<div class="scroll-cue-wrap">
    <a class="scroll-cue" href="#more" aria-label="Scroll to recent research, news and more">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
    </a>
</div>

</section>

<div class="home-more" id="more" markdown="1">

<section class="reveal" markdown="1">

## Recent Research <a href="/research" class="link-button">View all</a>

{% for pub in site.data.publications limit:3 %}
<div class="publication">
    <div class="pub-thumbnail">
        <img src="{{ pub.thumbnail }}" alt="Thumbnail for {{ pub.title }}">
    </div>
    <div class="pub-content">
        <h3>{{ pub.title }}</h3>
        <p class="authors">{% include authors.html pub=pub %}</p>
        <p class="venue"><em>{{ pub.venue }}. {{ pub.year }}</em></p>
        <div class="pub-links">
            {% if pub.links.website %}<a class="pub-website" href="{{ pub.links.website }}">Website</a>{% endif %}
            {% if pub.links.abstract %}<a href="{{ pub.links.abstract }}">Abstract</a>{% endif %}
            {% if pub.links.paper %}<a href="{{ pub.links.paper }}">PDF</a>{% endif %}
            {% if pub.links.code %}<a href="{{ pub.links.code }}">Code</a>{% endif %}
            <a class="bibtex-btn" data-bibtex="{{ pub.bibtex | default: 'No BibTeX available' }}">
                Copy BibTeX
            </a>
        </div>
    </div>
</div>
{% endfor %}

</section>

<section class="reveal" markdown="1">

## Recent News <a href="/news" class="link-button">View all</a>

<div class="news-list">
    {% assign news_sorted = site.data.news | sort: "date" | reverse %}
    {% for item in news_sorted limit:3 %}
        <div class="news-item">
            <div class="news-date">{{ item.date | date: "%b %Y" }}</div>
            <div class="news-content">{{ item.content | markdownify }}</div>
        </div>
    {% endfor %}
</div>

</section>

<section class="reveal" markdown="1">

## Teaching & Service 

I serve as a reviewer and/or PC member for CHI, CSCW, WWW, ICWSM, CACM and IC2S2. I co-organise the <a href="https://joyojeet.people.si.umich.edu/influencers.htm">Social Media and Society in India conference</a> annually, where I also chair the student session. I'm a teaching assistant for <a href="https://www.washington.edu/students/crscat/imt.html#imt573">IMT 573: Data Science I</a> taught by <a href="https://faculty.washington.edu/msaveski">Martin Saveski</a> (usually, every Autumn quarter). For more information, refer to my <a href="/assets/pdf/cv.pdf"> CV</a>. <br/><br/>

Inspired by <a href="https://faculty.washington.edu/msaveski">Martin Saveski</a>, <a href="https://debarghyadas.com/">Deedy Das</a>, <a href="https://vis.csail.mit.edu/">The MIT Visualization Group</a> and <a href="https://gwern.net/">Gwern</a>, I <s>created</s> "vibe-coded" this Jekyll template now used by some others [<a href="https://kduskin.github.io/">1</a>, <a href="https://swapnanilmukherjee.github.io/">2</a>, <a href="https://bhumikamittal.in/">3</a>, <a href="https://chrisyuefu.com/">4</a>]. You can find the <a href="https://github.com/actuallysoham/actuallysoham.github.io">full code on Github</a> — feel free to use or modify it. If you do, I’d love to hear from you!

</section>

</div>
