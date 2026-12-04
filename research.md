---
layout: default
title: Research
---

## Research

 My current research interests are broadly within <a href="https://www.science.org/doi/10.1126/science.1167742">Computational Social Science</a>, and span several domains including <a href="https://dl.acm.org/doi/10.5555/3692070.3693952">pluralistic alignment</a>, <a href="https://arxiv.org/pdf/1606.06565">scalable oversight</a> and algorithms with <a href="https://humancompatible.ai/news/2024/01/18/the-prosocial-ranking-challenge-60000-in-prizes-for-better-social-media-algorithms/">pro-social</a> objectives. In particular, I study how AI can improve social algorithms that mediate human interaction at scale, and design new interaction paradigms and systems that have been deployed in real-world settings.<br/><br/>

### Published Work

<div class="tab-container">
    <button class="tab-button active" data-tab="selected">Selected</button>
    <button class="tab-button" data-tab="all">All</button>
</div>
Most recent publications on <a href="https://scholar.google.com/citations?user=i1ad6GmN4uoC">Google Scholar</a>. <br/>
‡ indicates equal contribution. <br/> <br/>

<div id="selected" class="tab-content active">
    {% assign selected_pubs = site.data.publications | where: "selected", true | where_exp: "pub", "pub.type != 'media'" %}
    {% assign selected_pubs = selected_pubs | sort: "date" | reverse %}
    {% for pub in selected_pubs %}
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
</div>

<div id="all" class="tab-content">
    <div class="publications-main">
        
        {% assign all_pubs = site.data.publications | where_exp: "pub", "pub.type != 'media'" | sort: "date" | reverse %}
        {% for pub in all_pubs %}
        <div class="publication" data-tags="{{ pub.tags | join: ',' }}">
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
    </div>
</div>

## Selected Media Coverage

<div class="media-list">
    {% assign media = site.data.publications | where: "type", "media" | sort: "date" | reverse %}
    {% for item in media %}
    <div class="media-item">
        <h3><a href="{{ item.links.html }}">{{ item.title }}</a></h3>
        <p class="media-meta">
            {% for author in item.authors %}
                {%- if author == "Soham De" -%}
                    <strong>{{ author }}</strong>
                {%- else -%}
                    {{ author }}
                {%- endif -%}
                {%- unless forloop.last %}, {% endunless %}
            {%- endfor %}
            • {{ item.venue }}, {{ item.year }}
        </p>
    </div>
    {% endfor %}
</div> 