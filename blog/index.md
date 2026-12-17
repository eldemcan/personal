---
layout: page
title: Writing
description: "Notes on software, AI, and working life by Can Eldem."
permalink: /blog/
---

<p class="page-intro">Notes on software, AI, and working life.</p>

{% if site.posts.size > 0 %}
<ul class="post-list">
  {% for post in site.posts %}
  <li class="post-list__item">
    <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%-d %B %Y' }}</time>
    <h2><a class="text-link" href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h2>
  </li>
  {% endfor %}
</ul>
{% else %}
<p>No posts yet.</p>
{% endif %}
