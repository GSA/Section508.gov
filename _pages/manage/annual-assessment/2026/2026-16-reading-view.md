---
layout: page
sidenav: false
type: report2026
title: FY 2026 Section 508 Assessment Report&mdash;Reading View
permalink: manage/section-508-assessment/2026/reading/
description: The FY 2026 Governmentwide Section 508 Assessment, prepared and submitted by the General Services Administration to Congress in coordination with OMB and the U.S. Access Board, presents federal ICT accessibility findings, highlights agency implementation and conformance, and outlines strategic opportunities to enhance digital accessibility and IT modernization. The report is presented here in a single-page format for ease of reading and printing.
disclaimer: true
audience: 
- Agency Heads
- Federal Employees
- Members of the Public
- Policy and Law Makers
- Section 508 Program Managers
topic: 
- Law
subtopic: 
- Annual Assessment
resource-type: 
- White Paper
format: HTML
created: 2026-12-11
updated: 
exclude-changelog: true
---

{% include fy26-motion-toggle.html %}

{% comment %}
  Each chapter is rendered from its report source.
{% endcomment %}
{% capture reading_chapters %}
message-from-the-gsa-administrator|2026-01-message-from-admin.md|Message from the GSA Administrator
executive-summary|2026-02-executive-summary.md|Executive Summary
about-the-assessment|2026-03-about.md|About the Assessment
at-a-glance-summary|2026-04-at-a-glance.md|At-a-Glance Summary
state-of-federal-digital-accessibility|2026-05-state-of-federal-a11y.md|The State of Federal Digital Accessibility
leadership-and-governance|2026-06-leadership-govern.md|Leadership and Governance
buying-accessible-technology|2026-07-buying-ict.md|Buying Accessible Technology
testing-and-fixing|2026-08-testing-fixing.md|Testing and Fixing &mdash; The Weakest Link
what-works|2026-09-what-works.md|What Works &mdash; Patterns of Success
recommendations|2026-10-recommendations.md|Recommendations
gsas-recent-and-upcoming-efforts|2026-11-recent-efforts.md|Recent GSA Efforts to Support Section 508 Compliance
upcoming-gsa-efforts-to-support-section-508-compliance|2026-12-upcoming-efforts.md|Upcoming GSA Efforts to Support Section 508 Compliance
agency-summary-reports|2026-13-agency-summary-overview.md|Agency Summary Reports
appendix-a-methods|2026-14-appendix-a.md|Appendix A: Methods
assessment-data-downloads|2026-15-assessment-data.md|Assessment Data & Downloads
{% endcapture %}
{% capture newline %}
{% endcapture %}
{% assign reading_chapters = reading_chapters | strip | split: newline %}
{% assign front_matter_end = newline | append: "---" | append: newline %}
{% assign appendix_path = "/manage/section-508-assessment/2026/appendix-a/" | relative_url %}
{% assign appendix_fragment_path = appendix_path | append: "#" %}

<style>
.fy26-reading-view #recent-efforts-summary-cards .summary-box-group {
  justify-content: center;
}

@media (min-width: 64rem) {
  .fy26-reading-view #recent-efforts-summary-cards .summary-box-group {
    flex-wrap: nowrap;
  }

  .fy26-reading-view #recent-efforts-summary-cards .usa-card {
    flex: 0 0 20%;
    width: 20%;
  }
}

@media print {
  body:has(.fy26-reading-view) .landing-page-banner,
  .fy26-reading-view [data-view-toggle],
  .fy26-reading-view section[id$="-defects-list"] {
    display: none !important;
  }

  .fy26-reading-view > section + section > h2 {
    break-before: page;
  }

  .fy26-reading-view #at-a-glance {
    break-before: auto;
  }

  .fy26-reading-view :is(
    #accessibility-performance-categories-table,
    #figure-2,
    div:has(> #table-4),
    #top-public-video-defects-table,
    #c-index-movement-table,
    #program-manager-status-table,
    #program-manager-hours-figure,
    div:has(> #table-16),
    #figure-9,
    #figure-11,
    div:has(> #table-19),
    div:has(> #table-21),
    #appendix-assessment-scope-table,
    div:has(> #table-a2, > #table-a3)
  ) {
    break-before: page;
    break-inside: avoid;
  }

  .fy26-reading-view :is(h2, h3, h4, h5, h6, caption) {
    break-after: avoid;
  }

  .fy26-reading-view :is(figure:has(img, [data-fy26-scatter], #figure-5-sweep), .usa-card, tr) {
    break-inside: avoid;
  }

  .fy26-reading-view figcaption {
    break-before: avoid;
  }

  .fy26-reading-view :is(img, svg, table) {
    max-width: 100%;
  }

  .fy26-reading-view :is(.usa-table-container--scrollable, .usa-table--scrollable) {
    max-height: none !important;
    overflow: visible !important;
  }

  .fy26-reading-view section[id$="-defects-table"][hidden] {
    display: block !important;
  }

  .fy26-reading-view table {
    width: 100% !important;
    min-width: 0 !important;
  }

  .fy26-reading-view thead {
    display: table-header-group;
  }

  .fy26-reading-view :is(th, td) {
    white-space: normal !important;
    overflow-wrap: anywhere;
  }

  .fy26-reading-view :is(#at-a-glance, #recent-efforts-at-a-glance, .summary-box, .usa-alert, .usa-card__container, .index-card__status) {
    background: none !important;
  }

  .fy26-reading-view :is(figure, img, svg, .summary-box, .usa-alert, .usa-card__container, .index-card) {
    box-shadow: none !important;
  }

  .fy26-reading-view :is(#at-a-glance, #recent-efforts-at-a-glance) .summary-box {
    border-color: #767676 !important;
  }

  /* Keep fills that represent data when the browser suppresses backgrounds. */
  .fy26-reading-view :is(figure, #donuts, .five-part-progress, .top-viewed-card__progress, .print-bg) {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

<div class="fy26-reading-view grid-col-12">
  <div class="display-none yes-print-flex flex-align-center margin-bottom-3">
    <img src="{{ site.baseurl }}/assets/images/seals-logos/gsa-seal.png" height="75" alt="Seal of the U.S. General Services Administration">
    <h1 class="margin-y-0 padding-left-2">FY 2026 Governmentwide Section 508 Assessment</h1>
  </div>

  <details class="no-print margin-bottom-3">
    <summary>Table of Contents</summary>
    <nav aria-label="Table of Contents">
      <ol>
        {% for chapter in reading_chapters %}
          {% assign chapter_fields = chapter | split: "|" %}
          <li><a href="#{{ chapter_fields[0] }}">{{ chapter_fields[2] }}</a></li>
        {% endfor %}
      </ol>
    </nav>
  </details>

  {% assign hide_report_motion_toggle = true %}
  {% capture report_animation_script %}<script defer src="{{ site.baseurl }}/assets/js/fy26-report-animation.js"></script>{% endcapture %}
  {% for chapter in reading_chapters %}
    {% assign chapter_fields = chapter | split: "|" %}
    {% assign chapter_id = chapter_fields[0] %}
    {% assign chapter_file = chapter_fields[1] %}
    {% capture chapter_source %}{% include_relative {{ chapter_file }} %}{% endcapture %}
    {% comment %}Remove the source page's YAML front matter before rendering its body.{% endcomment %}
    {% assign chapter_front_matter = chapter_source | split: front_matter_end | first | append: front_matter_end %}
    {% assign chapter_body = chapter_source | remove_first: chapter_front_matter | strip %}
    {% comment %}Omit the standalone chapter navigation from the combined report.{% endcomment %}
    {% assign chapter_body = chapter_body | split: '<nav id="prev-next-section"' | first | strip %}
    {% assign chapter_body = chapter_body | remove: report_animation_script %}
    {% assign chapter_start = chapter_body | slice: 0, 28 %}
    {% if chapter_start contains 'class="usa-breadcrumb' %}
      {% assign chapter_breadcrumb = chapter_body | split: "</nav>" | first | append: "</nav>" %}
      {% assign chapter_body = chapter_body | remove_first: chapter_breadcrumb | strip %}
    {% endif %}

    {% comment %}Keep standalone-page IDs unique within the combined report.{% endcomment %}
    {% assign chapter_html = chapter_body | markdownify %}
    {% assign takeaways_heading = chapter_id | append: '-key-takeaways"' | prepend: '<h2 id="' %}
    {% assign chapter_html = chapter_html | replace: '<h2 id="key-takeaways"', takeaways_heading | remove: ' id="key-takeaways"' %}
    {% case chapter_id %}
      {% when "executive-summary" %}
        {% assign chapter_html = chapter_html | replace: 'id="recommendations-to-', 'id="summary-recommendations-to-' %}
      {% when "about-the-assessment" %}
        {% comment %}Point the chapter links in How We Organized This Report to this page's headings. Appendix A is handled below for all chapters.{% endcomment %}
        {% capture about_chapter_links %}
          state-of-accessibility|state-of-federal-digital-accessibility
          leadership-governance|leadership-and-governance
          buying-technology|buying-accessible-technology
          testing-fixing|testing-and-fixing
          what-works|what-works
          recommendations|recommendations
          recent-gsa-efforts|gsas-recent-and-upcoming-efforts
          upcoming-gsa-efforts|upcoming-gsa-efforts-to-support-section-508-compliance
          agency-summary-reports|agency-summary-reports
        {% endcapture %}
        {% assign about_chapter_links = about_chapter_links | strip | split: newline %}
        {% for link in about_chapter_links %}
          {% assign link_fields = link | strip | split: "|" %}
          {% assign page_href = '/manage/section-508-assessment/2026/' | append: link_fields[0] | append: '/' | relative_url | prepend: 'href="' | append: '"' %}
          {% assign section_href = link_fields[1] | prepend: 'href="#' | append: '"' %}
          {% assign chapter_html = chapter_html | replace: page_href, section_href %}
        {% endfor %}
      {% when "leadership-and-governance" %}
        {% assign chapter_html = chapter_html | replace: 'id="policy-adoption-callout"', 'id="leadership-policy-adoption-callout"' %}
      {% when "buying-accessible-technology" %}
        {% assign agency_report_href = '/manage/section-508-assessment/2026/agency-summary-reports/' | relative_url | prepend: 'href="' | append: '"' %}
        {% assign chapter_html = chapter_html | replace: agency_report_href, 'href="#agency-summary-reports"' %}
      {% when "gsas-recent-and-upcoming-efforts" %}
        {% assign chapter_html = chapter_html | replace: 'id="summary-cards"', 'id="recent-efforts-summary-cards"' %}
    {% endcase %}
    {% assign chapter_html = chapter_html | replace: appendix_fragment_path, "#" | replace: appendix_path, "#appendix-a-methods" %}
    {% assign chapter_html = chapter_html | replace: "<h5", "<h6" | replace: "</h5>", "</h6>" | replace: "<h4", "<h5" | replace: "</h4>", "</h5>" | replace: "<h3", "<h4" | replace: "</h3>", "</h4>" | replace: "<h2", "<h3" | replace: "</h2>", "</h3>" %}
    {% assign h4_parts = chapter_html | split: "<h4" %}
    {% capture chapter_html %}{{ h4_parts.first }}{% for h4_part in h4_parts offset: 1 %}
      {%- assign attributes = h4_part | split: ">" | first -%}
      {%- assign opening = attributes | append: ">" -%}
      {%- if attributes contains 'class="' -%}
        {%- assign existing_classes = attributes | split: 'class="' | last | split: '"' | first | split: " " -%}
        {%- capture heading_classes -%}font-sans-xs
          {%- for heading_class in existing_classes -%}
            {%- assign class_prefix = heading_class | slice: 0, 10 -%}
            {%- unless class_prefix == "font-sans-" %} {{ heading_class }}{% endunless -%}
          {%- endfor -%}
        {%- endcapture -%}
        {%- assign old_class = existing_classes | join: " " | prepend: 'class="' | append: '"' -%}
        {%- assign new_class = heading_classes | prepend: 'class="' | append: '"' -%}
        <h4{{ attributes | replace_first: old_class, new_class }}>{{ h4_part | remove_first: opening }}
      {%- else -%}
        <h4 class="font-sans-xs"{{ h4_part }}
      {%- endif -%}
    {% endfor %}{% endcapture %}

    <section aria-labelledby="{{ chapter_id }}">
      <h2 id="{{ chapter_id }}"{% unless forloop.first %} class="page-break-before"{% endunless %}>{{ chapter_fields[2] }}</h2>
      {{ chapter_html }}
    </section>
  {% endfor %}
</div>

{{ report_animation_script }}
