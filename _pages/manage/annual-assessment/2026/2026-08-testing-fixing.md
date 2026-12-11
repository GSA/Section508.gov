---
layout: page
sidenav: true
type: report2026
title: Testing and Fixing &mdash; The Weakest Link
permalink: manage/section-508-assessment/2026/testing-fixing/
description: 
audience:
- Agency Heads
- Chief Acquisition Officers (CAO)
- Chief Information Officers (CIO)
- Procurement Analysts
- Purchase Card Holders
- Risk Managers
- Section 508 Program Managers
topic:
- Manage
subtopic:
- Annual Assessment
resource-type:
- Article
format: HTML
created: 2026-12-11
updated: 
exclude-changelog: true
---

{% include fy26-motion-toggle.html %}

<h2 id="key-takeaways">Key Takeaways</h2>

<ul id="key-takeaways" class="usa-icon-list maxw-full">
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-green"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg></div>
    <div class="usa-icon-list__content">
      <strong>Testing and Remediation continues to be the weakest implementation factor, remaining Low</strong> without significant change (1.92 in FY26 from 2.00 in FY25 with a -0.08 change). This factor fell only slightly among the 57 agencies that reported both years (-0.10), but the decline concentrated almost entirely in one practice: risk-based remediation prioritization, which fell across all five ICT categories. Agencies generally continued testing but became less likely to prioritize identified defects based on risk. Without risk-based prioritization, testing may identify accessibility issues without ensuring that the most consequential issues are addressed first or at all.
    </div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-green"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg></div>
    <div class="usa-icon-list__content">
      <strong>Remediation timelines work &mdash; most agencies just don't set them. </strong> Between 74% and 96% of agencies that establish remediation timelines meet them. But only 23% to 35% of agencies set timelines at all, depending on ICT type. The constraint is not capability or technical difficulty. Between two-thirds and three-quarters of agencies never establish the deadline.
    </div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-green"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg></div>
    <div class="usa-icon-list__content">
      <strong>Usability testing with people with disabilities is nearly absent,</strong> with only 7 to 13 agencies reporting such activities, depending on ICT type. Specifically, just 7 agencies conduct usability testing on public-facing web pages. Agencies routinely test technical conformance against accessibility requirements but rarely assess whether federal technology is usable by people with disabilities.
    </div>
  </li>
</ul>

<div class="usa-alert usa-alert--info usa-alert--no-icon margin-y-4" style="border-left-color:#005ea2;">
  <div class="usa-alert__body">
    <h3 class="usa-alert__heading">What This Means for the American Public and Federal Employees</h3>
    <p class="margin-y-1">A federal website that passes an automated accessibility check can still present significant barriers for people with disabilities Very few agencies test their technology with users with disabilities before deployment.</p>
    <p class="margin-y-1">The gap is sharpest inside the workforce. Federal employees with disabilities navigate workplace technology their own agencies have not tested. Agencies test internal systems less often than public content and rarely set deadlines to repair what they find.</p>
  </div>
</div>

<h2 id="where-testing-and-remediation-stands-in-fy26">Where Testing and Remediation Stands in FY26</h2>

Agencies verify whether their technology works for people with disabilities primarily through testing. Federal performance is weakest in this factor — not necessarily because testing itself is technically difficult, but because many agencies lack the framework, staffing, and prioritization needed to test and remediate consistently. Testing and Remediation drove most of the movement in the implementation index this year, making it the government's highest-leverage intervention point. Unlike policy and contract requirements, which persist once written, testing depends on people doing the work consistently.

<div class="display-flex flex-column tablet:display-block clearfix">
  <div class="summary-box float-right order-1 tablet:grid-col-5 margin-0 tablet:margin-left-4 margin-bottom-2" style="padding:1rem;">
    Policy and contract language establish expectations for accessibility. Testing is the only factor that shows whether those commitments produced accessible technology.
  </div>
  <div class="order-2">
    <p>Agencies averaged 1.92 out of 5.00 (Low) in FY26, the lowest of the three implementation factors. In fact, almost two-thirds of agencies are Very Low or Low in Testing and Remediation practices. Through Policy Integration and Acquisition, agencies embed accessibility requirements into policies, practices, and acquisition processes. Through Testing and Remediation, they evaluate whether technology meets those requirements and address the accessibility issues they find. Agencies at the bottom of Testing and Remediation sit almost uniformly at the bottom of the Conformance Index, producing the distinct bottom cluster visible in Figure 10 between 0 and 2.</p>

    <p>Practices and conformance do not always coincide. Some agencies report few formal practices yet have higher conformance, often because they lack certain ICT categories entirely or achieve partial conformance without formal testing. Others have stronger reported practices but lower conformance, indicating that practices alone do not produce fully conformant ICT.</p>
  </div>
</div>

<figure class="tablet:grid-col" style="margin: auto; max-width: 100%; text-align: center; padding: 10px 0px">
    <div class="margin-top-1">
      {% comment %}FY26 agency score pairs from assets/2026-entity-data.json, sorted by Testing and Remediation score.{% endcomment %}
      {% assign scatter_scores = "0.07|0.00 0.19|0.56 0.29|1.67 0.29|0.00 0.30|0.00 0.32|0.43 0.32|2.22 0.38|0.00 0.39|0.00 0.40|0.56 0.54|0.56 0.58|0.83 0.65|1.11 0.80|0.00 0.88|0.89 0.92|1.56 0.93|0.00 0.98|1.11 0.98|0.41 1.00|1.67 1.00|1.06 1.10|1.11 1.14|2.66 1.18|1.36 1.19|1.08 1.23|1.67 1.29|3.22 1.31|0.56 1.36|1.11 1.36|0.06 1.37|1.56 1.40|1.87 1.40|1.06 1.47|0.61 1.48|1.75 1.48|3.06 1.57|1.25 1.60|1.04 1.68|0.75 1.68|3.89 1.78|3.89 1.79|2.06 1.82|2.44 2.11|4.16 2.17|3.73 2.17|0.61 2.18|2.11 2.39|0.31 2.46|1.30 3.05|2.22 3.07|2.78 3.13|2.51 3.26|3.33 3.29|4.12 3.31|1.67 3.44|4.43 3.49|4.46 3.57|1.06 3.61|1.19 3.63|2.76 3.79|1.44 3.81|3.44 3.88|3.42 3.95|3.33 4.15|1.81 4.33|0.59 4.55|4.11 4.80|2.73 5.00|4.94" | split: " " %}
      <svg data-fy26-scatter class="display-block width-full border-2px border-base-light shadow-2 padding-1" viewBox="0 0 600 455" role="img" aria-labelledby="figure-10" aria-describedby="figure-10-description" focusable="false">
        <desc id="figure-10-description">Testing and Remediation vs Conformance Index scatterplot. Testing and Remediation is on the x axis with accessibility conformance on the y axis.  Agencies at the bottom of Testing sit almost uniformly at the bottom of Conformance, producing the small top cluster and distinct bottom cluster. A trendline shows a slight correlation; the higher the testing and remediation outcome, the higher the conformance index.</desc>
        <rect width="600" height="455" fill="#fff"/>
        <g fill="#1b1b1b" font-family="sans-serif" font-size="17">
          <text x="300" y="27" text-anchor="middle" font-size="20" font-weight="bold">Testing and Remediation vs. Conformance Index</text>
          {% for tick in (0..5) %}
            {% assign grid_x = tick | times: 103.6 | plus: 62 %}
            {% assign y_offset = tick | times: 68.2 %}
            {% assign grid_y = 389 | minus: y_offset %}
            <path d="M{{ grid_x }} 48V389 M62 {{ grid_y }}H580" fill="none" stroke="#929292"/>
            <text x="{{ grid_x }}" y="412" text-anchor="middle">{{ tick }}</text>
            <text x="48" y="{{ grid_y | plus: 6 }}" text-anchor="end">{{ tick }}</text>
          {% endfor %}
          <text x="321" y="440" text-anchor="middle" font-weight="bold">Testing and Remediation Outcome</text>
          <text transform="translate(22 219) rotate(-90)" text-anchor="middle" font-weight="bold">Accessibility Conformance Index</text>
        </g>
        <defs>
          <clipPath id="figure-10-trend-clip">
            <rect data-trend-clip data-sweep-start="67.25" x="0" y="0" width="600" height="455"/>
          </clipPath>
        </defs>
        <path d="M69.25 346.52L580 140.33" fill="none" stroke="#005a75" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 4" clip-path="url(#figure-10-trend-clip)"/>
        <g fill="#b50909" data-scatter-points>
          {% for score in scatter_scores %}
            {% assign pair = score | split: "|" %}
            {% assign point_x = pair[0] | times: 103.6 | plus: 62 | round: 2 %}
            {% assign point_y_offset = pair[1] | times: 68.2 %}
            {% assign point_y = 389 | minus: point_y_offset | round: 2 %}
            <circle cx="{{ point_x }}" cy="{{ point_y }}" r="3.6"/>
          {% endfor %}
        </g>
      </svg>
    </div>
    <figcaption id="figure-10" class="font-mono-3xs text-center margin-top-1"><strong>Figure 10.</strong> Testing and Remediation vs. Conformance Index (n=69).</figcaption>
</figure>

Agencies are better at finding accessibility problems than fixing them. In FY26, they cut back on the step that decides which problems get fixed first.

All outcomes are out of 5.00.

**Practices for finding accessibility issues: Group average: 2.29 (Moderate)**
<ul id="finding-accessibility-issues" class="usa-icon-list">
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-red"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#remove_circle"></use></svg></div>
    <div class="usa-icon-list__content">Standardized test process: 2.44</div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-red"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#remove_circle"></use></svg></div>
    <div class="usa-icon-list__content">Automated conformance testing: 2.24</div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-red"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#remove_circle"></use></svg></div>
    <div class="usa-icon-list__content">Manual conformance testing: 2.18</div>
  </li>
</ul>

**Practices for fixing accessibility issues: Group average: 1.33 (Low)**
<ul id="fixing-accessibility-issues" class="usa-icon-list">
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-red"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#remove_circle"></use></svg></div>
    <div class="usa-icon-list__content">Risk-based remediation framework: 1.64</div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-red"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#remove_circle"></use></svg></div>
    <div class="usa-icon-list__content">Remediation timelines required: 1.26</div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-red"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#remove_circle"></use></svg></div>
    <div class="usa-icon-list__content">Defects remediated within timelines: 1.08</div>
  </li>
</ul>

**Practice for confirming ICT works for users with disabilities**
<ul id="confirming-ict-usability" class="usa-icon-list">
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-red"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#remove_circle"></use></svg></div>
    <div class="usa-icon-list__content">Usability testing with people with disabilities: 0.63 (Very Low)</div>
  </li>
</ul>

The order tracks how much sustained labor each practice requires. Automated scanning runs on a schedule. Remediation requires a person, a decision about which defects matter most, and time.

<div class="callout-box-left-icon border-right-1 padding-2 margin-bottom-2" style="background-color:#d9e8f6; border-color:#162E51;">
  <div class="callout-box-img font-sans-3xl"><svg class="usa-icon" aria-hidden="true" focusable="false" role="img"><use href="{{site.baseurl}}/assets/images/icons/compare.svg"></use></svg>
  </div>
  <div class="callout-box-text padding-left-2">Among the 57 agencies that reported both years, performance is mixed. Agencies with the largest declines dropped most sharply in internal web, software, and hardware. The change is not that agencies stopped meeting remediation timelines. The change is that fewer agencies maintain the governance structures that make remediation happen at all: standardized test processes, risk-based prioritization, and required timelines.</div>
</div>

<h2 id="testing-coverage-by-ict-type">Testing Coverage by ICT Type</h2>

Testing maturity varies significantly by ICT type. Agencies concentrate testing effort where automated tools exist and public visibility is highest. They test less where the work requires manual expertise or specialized tooling. Across all questions, agencies reported testing hardware least and public-facing electronic documents most, followed closely by public-facing web pages.

<div class="usa-table-container--scrollable margin-y-5" tabindex="0">
  <table id="table-18" class="usa-table usa-table--borderless usa-table--striped">
    <caption aria-describedby="table-18-desc">Table 18: Percentage of agencies that have a test process and conduct testing prior to deployment (n=69*).</caption>
    <thead>
      <tr>
        <th scope="col">ICT type</th>
        <th scope="col" class="text-center">% of agencies that have a standardized Section 508 test process</th>
        <th scope="col" class="text-center">% of agencies that perform manual testing Often or Almost Always</th>
        <th scope="col" class="text-center">% of agencies that perform automated testing Often or Almost Always</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Hardware</th>
        <td class="text-center">29%</td>
        <td class="text-center">22%</td>
        <td class="text-center">N/A</td>
      </tr>
      <tr>
        <th scope="row">Software</th>
        <td class="text-center">55%</td>
        <td class="text-center">35%</td>
        <td class="text-center">N/A</td>
      </tr>
      <tr>
        <th scope="row">Internal web pages*</th>
        <td class="text-center">59%</td>
        <td class="text-center">35%</td>
        <td class="text-center">33%</td>
      </tr>
      <tr>
        <th scope="row">Public-facing web pages</th>
        <td class="text-center">70%</td>
        <td class="text-center">51%</td>
        <td class="text-center">55%</td>
      </tr>
      <tr>
        <th scope="row">Public-facing electronic documents</th>
        <td class="text-center">72%</td>
        <td class="text-center">54%</td>
        <td class="text-center">45%</td>
      </tr>
    </tbody>
  </table>
  <p id="table-18-desc" class="text-serif-detail center">*Six agencies reported no internal web pages and were removed from the denominator.</p>
</div>

<ul class="usa-icon-list maxw-full">
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-green">
      <svg class="usa-icon" aria-hidden="true" focusable="false" role="img"><use href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg>
    </div>
    <div class="usa-icon-list__content">
      <strong>Public-facing web pages and electronic documents are the most-tested ICT types</strong>. They lead on every measure: standardized test processes (70% and 72%, respectively), manual testing (51% and 54%, respectively), and automated testing (55% and 45%, respectively). These results suggest agencies place greater testing emphasis on the ICT the public encounters most often and that generates complaints, although testing is not yet consistently reported across agencies.
    </div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-green">
      <svg class="usa-icon" aria-hidden="true" focusable="false" role="img"><use href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg>
    </div>
    <div class="usa-icon-list__content">
      <strong>Internal web pages lag behind public-facing content in a pattern that repeats across nearly every agency</strong>. In some cases, an agency that tests its public website will leave its internal web pages largely untested. Automated testing coverage drops to 33%. Agencies attribute this to security boundaries that external scanning tools cannot reach, which points to a tooling and configuration constraint rather than a governance constraint.
    </div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-green">
      <svg class="usa-icon" aria-hidden="true" focusable="false" role="img"><use href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg>
    </div>
    <div class="usa-icon-list__content">
      <strong>Software testing is moderate and the most consistent ICT category year over year</strong>. Software accessibility testing attaches to procurement and authorization workflows, which persist through resource changes.
    </div>
  </li>
  <li class="usa-icon-list__item">
    <div class="usa-icon-list__icon text-green">
      <svg class="usa-icon" aria-hidden="true" focusable="false" role="img"><use href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg>
    </div>
    <div class="usa-icon-list__content">
      <strong>Hardware is the weakest ICT category by a wide margin</strong>. Twenty-three agencies (33%) received an outcome of 0.00 on the entire set of hardware questions. Only 29% of agencies report a standardized Section 508 testing process for hardware and only 22% often or almost always perform manual testing on hardware prior to deployment.
    </div>
  </li>
</ul>

<h2 id="risk-based-prioritization-has-uneven-adoption">Risk-Based Prioritization Has Uneven Adoption</h2>

Fewer than half of responding agencies apply a risk-based framework to remediation. Hardware and software trail at 28% and 38%, respectively; web pages and electronic documents cluster near 43% (Figure 11).

<figure id="figure-11" class="width-full maxw-full margin-x-0 border-1px border-base-light radius-lg padding-2 tablet:padding-3 margin-y-4" aria-labelledby="figure-11-title" aria-describedby="figure-11-description figure-11-caption">
  <h3 id="figure-11-title" class="font-sans-md text-center margin-top-0 margin-bottom-1">Percentage of Agencies Who Use Risk-Based Framework for Remediation</h3>
  <p id="figure-11-description" class="usa-sr-only">Segmented bar chart using a 0% to 100% scale. Each of the five segments represents 20 percentage points. Yes and No percentages are provided for each ICT category.</p>
  <div class="grid-row flex-align-end margin-top-2" aria-hidden="true">
    <div class="grid-col-5 tablet:grid-col-3"></div>
    <div class="grid-col-7 tablet:grid-col-9 display-flex">
      <div class="display-flex flex-justify flex-fill text-serif-detail">
        <span>0%</span>
        <span>20%</span>
        <span>40%</span>
        <span>60%</span>
        <span>80%</span>
        <span>100%</span>
      </div>
      <div class="width-5 margin-left-1"></div>
    </div>
  </div>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-11-hardware">
    <h4 id="figure-11-hardware" class="font-sans-xs margin-y-0">Hardware</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Yes</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Hardware, Yes: 28%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="28">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 40%;"></span></span><span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">28%</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">No</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Hardware, No: 72%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 60%;"></span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">72%</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-11-software">
    <h4 id="figure-11-software" class="font-sans-xs margin-y-0">Software</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Yes</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Software, Yes: 38%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 90%;"></span></span><span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">38%</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">No</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Software, No: 62%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 10%;"></span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">62%</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-11-internal-web">
    <h4 id="figure-11-internal-web" class="font-sans-xs margin-y-0">Internal web pages<sup>*</sup></h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Yes</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Internal web pages, Yes: 43%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="43">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 15%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">43%</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">No</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Internal web pages, No: 57%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="57">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 85%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">57%</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-11-public-web">
    <h4 id="figure-11-public-web" class="font-sans-xs margin-y-0">Public-facing web pages</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Yes</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing web pages, Yes: 42%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 10%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">42%</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">No</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing web pages, No: 58%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="58">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 90%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">58%</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-11-documents">
    <h4 id="figure-11-documents" class="font-sans-xs margin-y-0">Public-facing electronic documents</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Yes</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing electronic documents, Yes: 43%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="43">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 15%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">43%</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">No</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing electronic documents, No: 57%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="57">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 85%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">57%</span>
        </dd>
      </div>
    </dl>
  </section>
  <figcaption id="figure-11-caption" class="font-mono-3xs text-center margin-top-2"><strong>Figure 11.</strong> Percentage of all agencies that use a risk-based approach or framework to prioritize remediation by ICT type (n=69<sup>*</sup>). <sup>*</sup>Six agencies reported no internal web pages and were removed from the denominator.</figcaption>
</figure>

<div class="callout-box-left-icon border-right-1 padding-2 margin-bottom-2" style="background-color:#d9e8f6; border-color:#162E51;">
  <div class="callout-box-img font-sans-3xl"><svg class="usa-icon" aria-hidden="true" focusable="false" role="img"><use href="{{site.baseurl}}/assets/images/icons/compare.svg"></use></svg>
  </div>
  <div class="callout-box-text padding-left-2">The Testing and Remediation factor fell only slightly among the 57 agencies that reported both years (−0.10), but that figure conceals a concentrated pattern: the risk-based framework practice accounts for nearly the entire decline. The risk-based remediation framework question fell across all five ICT categories without exception: hardware −0.56, public web −0.56, documents −0.49, internal web −0.42, software −0.35 — dropping from 2.12 to 1.64 overall.</div>
</div>

This year, agencies stepped back from risk evaluation practices that help determine which defects get fixed first. Without prioritization, remediation becomes first-come-first-served or whatever-is-easiest. The defects blocking the most people from the most consequential services do not necessarily move to the front of the queue.

<h2 id="remediation-timelines-work-where-agencies-set-them">Remediation Timelines Work Where Agencies Set Them</h2>

Most agencies set no specific remediation timelines. Public web and documents lead hardware and software, but even there only about one-third of agencies require them. Consistent with FY25, agencies that do set timelines generally meet them. Documents and web content clear deadlines most reliably, likely because content is fastest to fix. Hardware and software timelines are harder to meet because remediation is more complex and often depends on a vendor.

<div class="usa-table-container--scrollable" tabindex="0">
  <table id="table-19" class="usa-table usa-table--borderless usa-table--striped">
    <caption>Table 19: Agencies with timelines and how often they meet them (n=69*).</caption>
    <thead>
      <tr>
        <th scope="col">ICT type</th>
        <th scope="col" class="text-center">Agencies with timelines</th>
        <th scope="col" class="text-center">Agencies meeting timelines Often/Almost Always</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Hardware</th>
        <td class="text-center">16 (23%)</td>
        <td class="text-center">12 (75%)</td>
      </tr>
      <tr>
        <th scope="row">Software</th>
        <td class="text-center">19 (28%)</td>
        <td class="text-center">14 (74%)</td>
      </tr>
      <tr>
        <th scope="row">Internal web pages*</th>
        <td class="text-center">18 (29%)</td>
        <td class="text-center">17 (94%)</td>
      </tr>
      <tr>
        <th scope="row">Public-facing web pages</th>
        <td class="text-center">24 (35%)</td>
        <td class="text-center">23 (96%)</td>
      </tr>
      <tr>
        <th scope="row">Public-facing electronic documents</th>
        <td class="text-center">23 (33%)</td>
        <td class="text-center">21 (91%)</td>
      </tr>
    </tbody>
  </table>
  <p id="table-18-desc" class="text-serif-detail center">*Six agencies reported no internal web pages and were removed from the denominator.</p>
</div>

Between 74% and 96% of agencies that set remediation timelines meet them. The constraint is not agency capability but that between two-thirds and three-quarters of agencies never establish the deadline (depending on ICT type). Agencies that set timelines may be the same agencies with the staff and processes to meet them, so these rates likely reflect existing maturity as well as the effect of the timeline itself. Requiring timelines without addressing capacity may not reproduce these rates governmentwide.

<h2 id="testing-with-end-users-is-rare">Testing with End Users is Rare</h2>

Usability testing with people with disabilities ranks last among every measured practice in the assessment, across all five ICT types. Most agencies test against a technical standard and stop. Whether a person using a screen reader, voice control, or a switch access device can complete a task is a question most agencies never evaluate.

<div class="display-flex flex-column tablet:display-block clearfix">
  <div class="summary-box float-right order-1 tablet:grid-col-5 margin-0 tablet:margin-left-4 margin-bottom-2" style="padding:1rem;">
    Fewer than 1 in 5 agencies validate that federal technology actually works for users with disabilities on any ICT type. Technical conformance and real-world usability are not the same thing.   
  </div>
  <div class="order-2">
    <p>Only a small number of agencies conduct usability testing:</p>
    <ul id="usability-testing-by-ict" class="usa-icon-list">
      <li class="usa-icon-list__item">
        <div class="usa-icon-list__icon text-green"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg></div>
        <div class="usa-icon-list__content">Electronic documents: 13 agencies</div>
      </li>
      <li class="usa-icon-list__item">
        <div class="usa-icon-list__icon text-green"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg></div>
        <div class="usa-icon-list__content">Software: 11 agencies</div>
      </li>
      <li class="usa-icon-list__item">
        <div class="usa-icon-list__icon text-green"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg></div>
        <div class="usa-icon-list__content">Hardware: 9 agencies</div>
      </li>
      <li class="usa-icon-list__item">
        <div class="usa-icon-list__icon text-green"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg></div>
        <div class="usa-icon-list__content">Internal web pages: 8 agencies</div>
      </li>
      <li class="usa-icon-list__item">
        <div class="usa-icon-list__icon text-green"><svg class="usa-icon" aria-hidden="true" focusable="false"><use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#verified"></use></svg></div>
        <div class="usa-icon-list__content">Public web pages: 7 agencies</div>
      </li>
    </ul>
    
  </div>
</div>

Usability testing does not independently predict conformance outcomes. It predicts mature testing practices. Agencies that test with end users with disabilities are almost uniformly the same agencies that maintain standardized test processes, test manually and often, and meet their remediation timelines.

Technology can pass every automated check and still not be usable by the person filling out a benefits form, reviewing a website for information, or signing into an appointment via kiosk. Because so few agencies test with actual users, the federal government can report whether its digital services conform to a standard, but not necessarily whether they work for users with disabilities.


<h2 id="component-level-results-repeat-the-same-pattern-one-level-down">Component-Level Results Repeat the Same Pattern One Level Down</h2>

<div class="grid-col-12 summary-box--icon" style="background-color: #f8eff1; border-color: #7A0405; color:;">
    <ul class="usa-icon-list padding-right-2 force-max-width">
        <li class="usa-icon-list__item">
            <div class="usa-icon-list__icon"><svg class="usa-icon icon-size" aria-hidden="true" role="img"><use xlink:href="{{site.baseurl}}/assets/images/icons/sound.svg"></use></svg></div>
            <div class="usa-icon-list__content force-max-width">
                <div class="box-text"><strong>The Component Echo:</strong> Component testing outcomes mirror agency outcomes across every pattern. However, components performed higher than agencies governmentwide on every ICT type. Further drilling down to the average outcome of the 10 parent agencies with component-level testing data compared to their components showed that parent agencies only outperformed components in Hardware (2.29 average outcome).</div>
            </div>
        </li>
    </ul>
</div>

<figure id="figure-12" class="width-full maxw-full margin-x-0 border-1px border-base-light radius-lg padding-2 tablet:padding-3 margin-y-4" aria-labelledby="figure-12-title" aria-describedby="figure-12-description figure-12-caption">
  <h3 id="figure-12-title" class="font-sans-md text-center margin-top-0 margin-bottom-1">Average Component Testing Outcomes by ICT Compared to Agencies</h3>
  <p id="figure-12-description" class="usa-sr-only">Segmented bar chart using a 0 to 5 scale. Each of the five segments represents one point. Component, all-agency, and parent-agency outcomes are provided for each ICT category.</p>
  <div class="grid-row flex-align-end margin-top-2" aria-hidden="true">
    <div class="grid-col-5 tablet:grid-col-3"></div>
    <div class="grid-col-7 tablet:grid-col-9 display-flex">
      <div class="display-flex flex-justify flex-fill text-serif-detail">
        <span>0</span>
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
        <span>5</span>
      </div>
      <div class="width-5 margin-left-1"></div>
    </div>
  </div>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-12-hardware">
    <h4 id="figure-12-hardware" class="font-sans-xs margin-y-0">Hardware</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Components</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Hardware, Components: 1.66 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="1.66">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 66%;"></span></span><span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">1.66</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">All agencies (n=69)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Hardware, All agencies (n=69): 1.20 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="1.20">
            <span><span class="five-part-progress__fill" style="background-color: #d44e4b;"></span></span><span><span class="five-part-progress__fill" style="background-color: #d44e4b; --segment-value: 20%;"></span></span><span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">1.20</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Parent agencies (n=10)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Hardware, Parent agencies (n=10): 2.29 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.29">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 29%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.29</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-12-software">
    <h4 id="figure-12-software" class="font-sans-xs margin-y-0">Software</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Components</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Software, Components: 2.71 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.71">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 71%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.71</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">All agencies (n=69)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Software, All agencies (n=69): 1.73 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="1.73">
            <span><span class="five-part-progress__fill" style="background-color: #d44e4b;"></span></span><span><span class="five-part-progress__fill" style="background-color: #d44e4b; --segment-value: 73%;"></span></span><span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">1.73</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Parent agencies (n=10)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Software, Parent agencies (n=10): 2.27 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.27">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 27%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.27</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-12-internal-web">
    <h4 id="figure-12-internal-web" class="font-sans-xs margin-y-0">Internal web pages</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Components</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Internal web pages, Components: 2.91 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.91">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 91%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.91</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">All agencies (n=69)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Internal web pages, All agencies (n=69): 2.17 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.17">
            <span><span class="five-part-progress__fill" style="background-color: #d44e4b;"></span></span><span><span class="five-part-progress__fill" style="background-color: #d44e4b;"></span></span><span><span class="five-part-progress__fill" style="background-color: #d44e4b; --segment-value: 17%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.17</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Parent agencies (n=10)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Internal web pages, Parent agencies (n=10): 2.79 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.79">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 79%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.79</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-12-public-web">
    <h4 id="figure-12-public-web" class="font-sans-xs margin-y-0">Public-facing web pages</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Components</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing web pages, Components: 3.23 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="3.23">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 23%;"></span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">3.23</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">All agencies (n=69)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing web pages, All agencies (n=69): 2.22 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.22">
            <span><span class="five-part-progress__fill" style="background-color: #d44e4b;"></span></span><span><span class="five-part-progress__fill" style="background-color: #d44e4b;"></span></span><span><span class="five-part-progress__fill" style="background-color: #d44e4b; --segment-value: 22%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.22</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Parent agencies (n=10)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing web pages, Parent agencies (n=10): 3.18 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="3.18">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 18%;"></span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">3.18</span>
        </dd>
      </div>
    </dl>
  </section>

  <section class="border-top-1px border-base-lighter padding-top-2 margin-top-2" aria-labelledby="figure-12-documents">
    <h4 id="figure-12-documents" class="font-sans-xs margin-y-0">Public-facing electronic documents</h4>
    <dl class="margin-y-1">
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Components</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing electronic documents, Components: 3.17 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="3.17">
            <span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c;"></span></span><span><span class="five-part-progress__fill" style="background-color: #f2938c; --segment-value: 17%;"></span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">3.17</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">All agencies (n=69)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing electronic documents, All agencies (n=69): 2.28 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.28">
            <span><span class="five-part-progress__fill" style="background-color: #d44e4b;"></span></span><span><span class="five-part-progress__fill" style="background-color: #d44e4b;"></span></span><span><span class="five-part-progress__fill" style="background-color: #d44e4b; --segment-value: 28%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.28</span>
        </dd>
      </div>
      <div class="grid-row flex-align-center margin-y-1">
        <dt class="grid-col-5 tablet:grid-col-3 text-serif-detail">Parent agencies (n=10)</dt>
        <dd class="grid-col-7 tablet:grid-col-9 display-flex flex-align-center margin-0">
          <div class="five-part-progress flex-fill" role="progressbar" aria-label="Public-facing electronic documents, Parent agencies (n=10): 2.92 out of 5" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2.92">
            <span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909;"></span></span><span><span class="five-part-progress__fill" style="background-color: #b50909; --segment-value: 92%;"></span></span><span></span><span></span>
          </div>
          <span class="text-serif-detail width-5 text-right margin-left-1">2.92</span>
        </dd>
      </div>
    </dl>
  </section>
  <figcaption id="figure-12-caption" class="font-mono-3xs text-center margin-top-2"><strong>Figure 12.</strong> Average component testing outcomes by ICT compared to agencies.</figcaption>
</figure>

That gap confirms where the work happens: hands-on testing concentrates in components rather than department-level programs. The same structural weaknesses persist at both levels. Hardware goes nearly untested, usability testing approaches zero across every ICT type, and internal web content continues to lag. Departments cannot fix these gaps through headquarters policy alone. The testing capacity sits in the components, which means remediation requirements, timelines, and resources have to reach that level to change outcomes.

<script defer src="{{ site.baseurl }}/assets/js/fy26-report-animation.js"></script>

<nav id="prev-next-section" class="flex-wrap padding-y-2 no-print" aria-label="Report chapter navigation">
  <a class="prev-page margin-y-05" rel="prev" href="{{site.baseurl}}/manage/section-508-assessment/2026/buying-technology/" aria-label="Previous chapter: Buying Accessible Technology">
    <span aria-hidden="true">&lt;</span> Previous
  </a>
  <a class="prev-page next-page margin-y-05" rel="next" href="{{site.baseurl}}/manage/section-508-assessment/2026/what-works/" aria-label="Next chapter: What Works">
    Next <span aria-hidden="true">&gt;</span>
  </a>
</nav>
