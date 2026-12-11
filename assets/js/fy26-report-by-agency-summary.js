(async function () {
  "use strict";

  // The 2026-13-agency-summary.html template provides the report sections and cloneable markup.
  // The functions below populate that markup, wire up component navigation, and load the data.
  // The template loads fy26-report-animation.js first to share meter fills and motion preferences.
  const { animateSweep, animateWhenVisible, setSegmentFill } = window.fy26ReportAnimation;

  const baseURL = document.currentScript.dataset.baseUrl;
  const byId = (id) => document.getElementById(id);
  const missing = "—";
  // Look up the exact JSON key and trim its value. Header casing and whitespace are significant.
  const value = (row, key) => String(row?.[key] ?? "").trim();
  // Strip display formatting before parsing. Null distinguishes unavailable data from a reported zero.
  const number = (input) => {
    const normalized = String(input ?? "").trim().replaceAll(",", "").replace(/^\$/, "").replace(/%$/, "");
    return /^-?\d+(?:\.\d+)?$/.test(normalized) ? Number(normalized) : null;
  };
  const slug = (input) => input.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const initials = (row) => value(row, "Agency-Component Initials").toUpperCase();
  const agencyName = (row) => value(row, "Agency name");
  const componentName = (row) => value(row, "Component Name");
  const componentLabel = (row) => initials(row) || componentName(row);
  const submissionStatus = (row) => value(row, "No submitted data in FY26");
  const isCentralizedComponent = (row) =>
    submissionStatus(row) === "Section 508 is centralized; refer to parent agency performance";
  const hasComponentPanel = (row) => !submissionStatus(row) || isCentralizedComponent(row);
  const set = (element, content) => { element.textContent = content || missing; };
  const percent = (amount) => `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(amount)}%`;
  const form = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 0 });
  const currency = (input) => number(input) === null ? input : form.format(number(input));
  const trendKey = (prefix) => `${prefix} (Improving, No significant change, Regressing)`;
  const svgSprite = `${baseURL}/assets/img/sprite.svg`;
  const agencyLevels = ["policy", "acq", "test"].map((area) => `Agency Level of Performance (${area})`);

  // Keep values in template row and column order. The template supplies the row headers.
  function fillRows(table, values, selector = "tbody tr") {
    table.querySelectorAll(selector).forEach((row, index) => {
      row.querySelectorAll("td").forEach((cell, column) => set(cell, values[index]?.[column]));
    });
  }

  // Set the reported ARIA value once and return the visual fills for animation.
  function segments(meter, amount, max) {
    meter.hidden = amount === null || amount < 0 || amount > max;
    if (meter.hidden) return;
    meter.setAttribute("aria-valuenow", String(amount));
    const bars = Array.from(meter.children, (segment) => {
      const bar = document.createElement("span");
      bar.className = "five-part-progress__fill";
      segment.replaceChildren(bar);
      return bar;
    });
    setSegmentFill(bars, amount, max);
    return bars;
  }

  // Populate the four index cards, overall outcomes, and any reported priorities or findings.
  function renderIndices(row) {
    const implementationScore = number(value(row, "Agency implementation score"));
    byId("implementation-mean").textContent = implementationScore === null
      ? " — agency mean unavailable"
      : ` — agency mean ${implementationScore.toFixed(2)} of 5.0`;

    const scores = [
      "Agency conformance score category",
      "Agency Number outcome for Policy Integration",
      "Agency Number outcome for Acquisition and Procurement",
      "Agency Number outcome for Testing and Remediation"
    ];
    const levels = ["Accessibility Conformance", ...agencyLevels];
    const animatedCards = [];
    byId("indices").querySelectorAll(".index-card").forEach((card, i) => {
      const score = number(value(row, scores[i]));
      const level = value(row, levels[i]);
      const badge = card.querySelector(".index-card__status");
      const meter = card.querySelector(".five-part-progress");
      set(badge, level);
      if (level) {
        badge.classList.add(`index-card__status--${slug(level)}`);
      }
      const scoreLabel = card.querySelector(".index-card__score");
      const bars = segments(meter, score, 5);
      if (score === null) {
        set(scoreLabel, "");
      } else {
        const amount = document.createElement("span");
        amount.textContent = score.toFixed(2);
        amount.setAttribute("aria-hidden", "true");
        // Give screen readers the final score while the visible value animates.
        const reported = document.createElement("span");
        reported.className = "usa-sr-only";
        reported.textContent = amount.textContent;
        scoreLabel.append(amount, reported, " out of 5.0");
        if (bars) animatedCards.push({ amount, bars, score });
      }
    });
    if (animatedCards.length) {
      animateSweep(200, (rise, fall) => {
        animatedCards.forEach(({ amount, bars, score }) => {
          const displayed = 5 * rise - (5 - score) * fall;
          amount.textContent = displayed.toFixed(2);
          setSegmentFill(bars, displayed, 5);
        });
      });
    }
    set(byId("outcome-implementation"), value(row, "Accessibility Implementation Category"));
    set(byId("outcome-conformance"), value(row, "Accessibility Conformance"));
    set(byId("conformance-trend"), value(row, "YOY Trend Conformance Index (Improving/ No Significant Change/Regressing)"));
    set(byId("implementation-trend"), value(row, "YOY Trend Implementation Index (Improving/ No Significant Change/Regressing)"));
    set(byId("recommended-priority"), value(row, "Recommended Priority"));
    byId("recommended-priority").closest("li").hidden = !value(row, "Recommended Priority");
    const findings = byId("key-findings");
    findings.querySelectorAll("li").forEach((item, i) => {
      const finding = value(row, `Key Finding ${i + 1} (Agency)`);
      item.hidden = !finding;
      set(item.querySelector(".usa-icon-list__content"), finding);
    });
    byId("key-findings-heading").hidden = !findings.querySelector("li:not([hidden])");
  }

  // Plot implementation (x) and conformance (y) from the interactive report's score dataset.
  async function renderOutcomesChart(agency) {
    const scores = await loadOutcomesScores(agency);
    const points = ["FY25", "FY26"].map((year) => ({
      year, x: number(scores?.[year]?.implementation), y: number(scores?.[year]?.conformance)
    })).filter(({ x, y }) => [x, y].every((score) => score !== null && score >= 0 && score <= 5));
    const chart = byId("outcomes-chart");
    const legend = byId("outcomes-legend");
    if (!points.length) {
      chart.textContent = "Accessibility index scores unavailable.";
      return;
    }
    const markerRadius = 9;
    const marker = (year, cx, cy) => year === "FY25"
      ? `<circle class="text-blue" cx="${cx}" cy="${cy}" r="8" fill="white" stroke="currentColor" stroke-width="2"/>`
      : `<path class="fy26-red-dark-text" d="M${cx} ${cy - markerRadius} L${cx + markerRadius} ${cy} ${cx} ${cy + markerRadius} ${cx - markerRadius} ${cy} Z" fill="currentColor"/>`;
    legend.innerHTML = [...points].reverse().map(({ year }) => {
      return `<span class="text-no-wrap"><svg class="text-middle" width="14" height="14" viewBox="0 0 18 18" aria-hidden="true" focusable="false">${marker(year, 9, 9)}</svg> <span class="usa-sr-only">${year === "FY25" ? "Circle" : "Diamond"} </span>${year}</span>`;
    }).join(' <span aria-hidden="true">·</span> ');
    legend.hidden = false;
    const ticks = Array.from({ length: 6 }, (_, i) => {
      const x = 65 + 52 * i;
      const y = 240 - 44 * i;
      return `<path d="M${x} 20V240 M65 ${y}H325" stroke="#8b8b8b"/><text x="${x}" y="259" text-anchor="middle">${i}</text><text x="53" y="${y + 4}" text-anchor="end">${i}</text>`;
    }).join("");
    // Convert scores to offsets from the lower-left plot origin. SVG y coordinates increase downward.
    const [first, second] = points.map(({ x, y }) => ({ x: 52 * x, y: 44 * y }));
    const overlapsFirst = (x, y) => {
      const dx = Math.abs(first.x - x);
      const dy = Math.abs(first.y - y);
      // Find the closest point on the diamond's edge in the circle's quadrant.
      const edgeX = Math.max(0, Math.min(markerRadius, (dx - dy + markerRadius) / 2));
      const edgeY = markerRadius - edgeX;
      return dx + dy <= markerRadius || Math.hypot(dx - edgeX, dy - edgeY) < markerRadius;
    };
    // Draw FY26 last so its diamond remains visible when the markers overlap.
    const markers = points.map(({ year }) => `<g data-outcome-marker>${marker(year, 0, 0)}</g>`).join("");
    const description = points.map(({ year, x, y }) =>
      `${year} implementation ${x.toFixed(2)}, conformance ${y.toFixed(2)}.`).join(" ");
    chart.innerHTML = `<svg width="100%" viewBox="0 0 350 302" role="img" aria-labelledby="outcomes-title outcomes-description">
      <title id="outcomes-title">Agency accessibility outcomes</title>
      <desc id="outcomes-description">${description}</desc>
      <g font-size="12">${ticks}</g>
      <path data-outcomes-arrow fill="none" stroke="#565c65" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"/>
      ${markers}
      <text x="195" y="287" text-anchor="middle" font-size="13">Accessibility Implementation</text>
      <text x="19" y="130" transform="rotate(-90 19 130)" text-anchor="middle" font-size="13">Accessibility Conformance</text>
    </svg>`;
    const [firstMarker, secondMarker] = chart.querySelectorAll("[data-outcome-marker]");
    const arrow = chart.querySelector("[data-outcomes-arrow]");
    const dx = second ? second.x - first.x : 0;
    const dy = second ? first.y - second.y : 0;
    const distance = Math.hypot(dx, dy);
    const markerClearance = markerRadius + 3;
    const arrowhead = 7;
    const minimumArrowDistance = 2 * markerClearance + 2 * arrowhead;
    // Leave clearance at both markers and draw the arrow only when it has room for its head.
    const drawArrow = (progress) => {
      if (distance * progress < minimumArrowDistance) {
        arrow.removeAttribute("d");
        return;
      }
      const ux = dx / distance;
      const uy = dy / distance;
      const startX = 65 + first.x + markerClearance * ux;
      const startY = 240 - first.y + markerClearance * uy;
      const endX = 65 + first.x + dx * progress - markerClearance * ux;
      const endY = 240 - first.y + dy * progress - markerClearance * uy;
      const headX = endX - arrowhead * ux;
      const headY = endY - arrowhead * uy;
      const halfWidth = arrowhead / 2;
      arrow.setAttribute("d", `M${startX} ${startY} L${endX} ${endY} M${headX - halfWidth * uy} ${headY + halfWidth * ux} L${endX} ${endY} L${headX + halfWidth * uy} ${headY - halfWidth * ux}`);
    };
    let printing = false;
    const display = (progress) => {
      // Place the first marker, then move the second from that point toward the FY26 scores.
      // Print always uses the final positions, even if the animation is still running.
      const time = printing ? 1 : progress;
      const firstProgress = second ? Math.min(1, time / 0.45) : time;
      firstMarker.setAttribute("transform", `translate(${65 + first.x * firstProgress} ${240 - first.y * firstProgress})`);
      if (!second) return;

      secondMarker.setAttribute("visibility", time >= 0.45 ? "visible" : "hidden");
      const moveStart = 0.55;
      const secondProgress = Math.max(0, (time - moveStart) / (1 - moveStart));
      const x = first.x + (second.x - first.x) * secondProgress;
      const y = first.y + (second.y - first.y) * secondProgress;
      const scale = overlapsFirst(x, y) ? 6 / markerRadius : 1;
      secondMarker.setAttribute("transform", `translate(${65 + x} ${240 - y}) scale(${scale})`);
      drawArrow(secondProgress);
    };
    display(1);
    window.addEventListener("beforeprint", () => {
      printing = true;
      display(1);
    });
    window.addEventListener("afterprint", () => { printing = false; });
    animateWhenVisible(new Map([[chart, [{ score: 1, maximum: 1, display }]]]), 500, 3000);
  }

  // Show how the department and its components share responsibility for each activity.
  function renderActivities(row, components) {
    const section = byId("activity-distribution");
    section.hidden = !components.length;
    if (section.hidden) return;
    // Use the agency's reported component count as the denominator.
    const total = number(value(row, "Total number of reporting Components"));
    const activities = {
      acquisition: ["Acqusition", "acq", {
        centralized: "The Department provides acquisition support.",
        decentralized: "Components manage their own acquisition activities.",
        hybrid: "Both the Department and some components support acquisition activities."
      }],
      training: ["Training", "train", {
        centralized: "The Department provides training.",
        decentralized: "Components provide their own training.",
        hybrid: "Both the Department and some components provide training."
      }],
      testing: ["Testing", "test", {
        centralized: "The Department conducts accessibility testing.",
        decentralized: "Components conduct their own accessibility testing.",
        hybrid: "Both the Department and some components conduct accessibility testing."
      }],
      remediation: ["Remediation", "remediation", {
        centralized: "The Department provides remediation support.",
        decentralized: "Components manage their own remediation activities.",
        hybrid: "Both the Department and some components support remediation."
      }],
      complaints: ["Complaints", "complaint", {
        centralized: "The Department manages complaints.",
        decentralized: "Components manage their own complaints",
        hybrid: "Both the Department and some components manage complaints."
      }]
    };
    const activityMeters = new Map();
    section.querySelectorAll("[data-activity]").forEach((card) => {
      const [field, short, descriptions] = activities[card.dataset.activity];
      const label = card.querySelector("h3").textContent;
      const model = value(row, `${field} activities (Hybrid, Centralized, Decentralized)`);
      const independent = number(value(row, `Number of components who perform the activity (${short})`));
      const description = descriptions[slug(model)];
      const ratio = total > 0 && independent >= 0 && independent !== null && independent <= total
        ? Math.round(100 * independent / total) : null;
      if (model) {
        card.dataset.model = slug(model);
        card.classList.add(`activity-distribution--${slug(model)}`);
      }
      const tag = card.querySelector(".assessment-pill");
      set(tag, model);
      const modelIcon = { hybrid: "contrast-circle.svg", centralized: "rhombus-solid.svg" }[slug(model)];
      if (modelIcon) {
        const icon = document.createElement("img");
        icon.src = `${baseURL}/assets/images/icons/${modelIcon}`;
        icon.width = 12;
        icon.height = 12;
        icon.alt = "";
        tag.prepend(icon, " ");
      } else if (slug(model) === "decentralized") {
        tag.insertAdjacentHTML("afterbegin", `<svg class="usa-icon" width="12" height="12" aria-hidden="true"><use href="${svgSprite}#radio_button_unchecked"></use></svg> `);
      }
      const body = card.querySelector(".usa-card__body");
      const detail = document.createElement("p");
      detail.className = "margin-0";
      detail.textContent = independent === null || total === null
        ? "Component counts unavailable."
        : `${independent} of ${total} components perform this independently`;
      body.append(detail);
      if (ratio !== null) {
        const meter = document.createElement("div");
        meter.className = "display-flex flex-align-center margin-top-1 margin-bottom-105";

        const progress = document.createElement("div");
        progress.className = "flex-1 bg-base-lighter radius-md overflow-hidden";
        progress.style.height = "0.75rem";
        progress.setAttribute("role", "progressbar");
        progress.setAttribute("aria-label", `${label} components performing independently`);
        progress.setAttribute("aria-valuemin", "0");
        progress.setAttribute("aria-valuemax", "100");
        progress.setAttribute("aria-valuenow", String(ratio));

        const fill = document.createElement("div");
        fill.className = "height-full bg-base-dark";
        fill.style.width = `${ratio}%`;
        progress.append(fill);

        const amount = document.createElement("span");
        amount.className = "text-bold margin-left-1";
        amount.setAttribute("aria-hidden", "true");
        amount.textContent = `${ratio}%`;
        meter.append(progress, amount);
        body.append(meter);

        activityMeters.set(meter, [{
          score: ratio,
          display(percentage) {
            fill.style.width = `${percentage}%`;
            amount.textContent = `${Math.round(percentage)}%`;
          }
        }]);
      }
      if (description) {
        const support = document.createElement("p");
        support.className = "margin-0 text-serif-detail";
        support.textContent = description;
        body.append(support);
      }
    });
    animateWhenVisible(activityMeters);
  }

  // Each ICT row maps the source keys for owned, tested, conforming, tracking, defects, and trend.
  // The source uses different suffixes for the same ICT type across those fields.
  const ict = [
    ["HW", "HW", "HW", "HW", "% of hardware that has no critical defects (Q29m)", "Hardware"],
    ["SW", "SW", "SW", "SW", "% of software that has no critical defects (Q30m)", "Software"],
    ["Docs", "Docs", "Doc", "doc", "% of docs that have no critical defects", "DOCS"],
    [" public web", "Public web", "Public Web", "public web", "% of public web pages without critical defects)", "PUBLIC WEB"],
    ["intranet", "Intranet", "intranet", "intranet", "% of internal web pages that has no critical defects", "INTERNAL"]
  ];
  const practices = [
    ["Conducts usability testing with people with disabilities prior to publication or deployment", trendKey("Usability testing YOY Trend for all ICTs")],
    ["Uses a standardized test process to determine Section 508 conformance", trendKey("Uses Standard Test process YOY Trend for all ICTs")],
    ["Uses a risk-based framework or approach to prioritize Section 508 remediation", "Risk based framework YOY trend for all ICTs"],
    ["Require specific timelines for defect remediation", trendKey("require timelines for all ICTs YOY trend")],
    ["How often are all defects remediated within the specific timelines?", trendKey("Remediate defects for all ICTs YOY trend")],
    ["How often is manual Section 508 testing performed prior to publication or deployment?", trendKey("Manual testing for all ICTs YOY Trend")],
    ["How often is automated Section 508 testing performed prior to publication or deployment?", trendKey("Automated Testing YOY trend  for all ICTs")]
  ];

  // Both practice tables use five ICT columns followed by the overall year-over-year trend.
  function practiceValues(row) {
    return practices.map(([field, trend], i) => [
      // The automated testing header for hardware joins the question and suffix without a space.
      ...["HW", "SW", "Doc", "Web", "INTRANET"].map((type) => value(row, field + (i === 6 && type === "HW" ? "" : " ") + type)),
      value(row, trend)
    ]);
  }

  // Populate the testing and conformance table, practices heatmap, and top-viewed content list.
  function renderICT(row) {
    const conformanceTable = byId("table-2");
    fillRows(conformanceTable, ict.map(([owned, tested, conforming, tracking, defects, trend]) => {
      const testedValue = value(row, tested === "SW" ? "Total tested for Section 508 SW" : `Total tested for Section 508 in the past year ${tested}`);
      const conformingValue = value(row, conforming === "intranet"
        ? "Total tested that fully conform intranet" : `Total tested that fully conform to Section 508 ${conforming}`);
      const count = number(testedValue);
      const passing = number(conformingValue);
      return [
        value(row, `Mechanism for Tracking Testing and Results ${tracking}`),
        value(row, `Total owned or operated ${owned}`),
        testedValue,
        count > 0 && passing !== null ? percent(100 * passing / count) : "",
        value(row, defects),
        value(row, trendKey(`Total ${trend} tested that fully conform YOY Trend `))
      ];
    }));
    decorateTrendColumn(conformanceTable, "td:last-child");

    const practiceTable = byId("table-3");
    fillRows(practiceTable, practiceValues(row));
    const strengths = {
      yes: "strong", always: "strong", "almost-always": "strong",
      often: "partial", sometimes: "partial",
      no: "weak", never: "weak", rarely: "weak"
    };
    practiceTable.querySelectorAll("tbody tr").forEach((item) => {
      const cells = [...item.querySelectorAll("td")];
      const trendCell = cells.pop();
      decoratedTrend(trendCell, trendCell.textContent);
      cells.forEach((cell) => {
        cell.classList.add(`practices-heatmap__cell--${strengths[slug(cell.textContent)] || "na"}`);
      });
    });

    const types = [
      ["Public web pages", "public web pages", "public web"],
      ["Internal web pages", "INTERNAL web pages", "INTERNAL web"],
      ["Videos", "videos", "public Videos"],
      ["Public electronic documents", "Docs", "public Docs"]
    ];
    const list = byId("top-viewed-content").querySelector(".top-viewed-report__list");
    const topViewedBars = new Map();
    const items = types.map(([label, key, trend]) => ({
      label,
      count: value(row, `Top ten viewed ${key} # of items tested`),
      result: value(row, `Top ten viewed ${key}  % fully conforms`),
      trend: value(row, trendKey(`Top viewed ${trend} YOY Trend`))
    })).map((item) => ({ ...item, score: number(item.result) }));
    // Show the lowest reported conformance first and put unavailable scores last.
    items.sort((a, b) => (a.score ?? Infinity) - (b.score ?? Infinity));
    items.forEach(({ label, count, result, score, trend }) => {
      const item = byId("top-viewed-item-template").content.cloneNode(true);
      set(item.querySelector(".top-viewed-report__label"), count ? `${label} (${count} items tested)` : label);
      const progress = item.querySelector("[role=progressbar]");
      progress.setAttribute("aria-label", `${label} conformance`);
      const bars = segments(progress, score, 100);
      const trendBox = item.querySelector(".top-viewed-report__trend");
      const amount = trendBox.querySelector(".top-viewed-report__percentage");
      set(amount, score === null ? result : percent(score));
      if (bars) {
        amount.setAttribute("aria-hidden", "true");
        topViewedBars.set(item.firstElementChild, [{
          score,
          display(percentage) {
            setSegmentFill(bars, percentage, 100);
            amount.textContent = percent(percentage);
          }
        }]);
      }
      const detail = score === null ? "FY26 conformance unavailable" : trend || "FY25 comparison unavailable";
      decoratedTrend(trendBox.querySelector(".top-viewed-report__trend-label"), detail);
      list.append(item);
    });
    animateWhenVisible(topViewedBars);
  }

  // The focus-area table includes component comparisons for policy, acquisition, and testing.
  function renderFocus(row) {
    const fields = [["policy", "Policy"], ["acq", "Acquisition"], ["test", "testing"], ["conformance", "conformance"]];
    const table = byId("table-1");
    fillRows(table, fields.map(([key, trend], i) => [
      value(row, i === 3 ? "Level of Performance (Conformance)" : agencyLevels[i]),
      value(row, trendKey(`Agency YOY ${i === 2 ? "trend" : "Trend"} for ${trend}`)),
      i === 3 ? "N/A" : value(row, `# of components performing above Agency (${key})`),
      i === 3 ? "N/A" : value(row, `# of components performing below Agency (${key})`),
      value(row, `Recommendations (${key})`)
    ]));
    decorateTrendColumn(table, "td:nth-of-type(2)");
  }

  // Budget uses FY25 and FY24 figures, one year earlier than the other profile comparisons.
  function budget(row) {
    return [
      currency(value(row, "FY25 Section 508 Budget")),
      currency(value(row, "FY24 Section 508 Budget"))
    ];
  }

  const pair = (row, current, historical) => [value(row, current), value(row, historical)];
  const joined = (...items) => items.filter(Boolean).join("; ");
  const training = (row, requiredField, frequencyField, parenthesize = false) => {
    const required = value(row, requiredField);
    const frequency = /^yes$/i.test(required) ? value(row, frequencyField) : "";
    return parenthesize && frequency ? `${required} (${frequency})` : joined(required, frequency);
  };
  const complaints = (row, receivedField, adjudicatedField) => {
    const received = value(row, receivedField);
    const adjudicated = value(row, adjudicatedField);
    return joined(received && `${received} received`, adjudicated && `${adjudicated} adjudicated`);
  };

  // Match the agency or component profile template, which have different rows and training fields.
  function renderProgram(container, row, component = false) {
    const cio = pair(row, "Located in CIO Office (FY26)", "Located in CIO Office (FY25)");
    const total = pair(row, "Total FTE (FY26)", "Total FTE (FY25)");
    const federal = pair(row, "Federal FTE (FY26)", "Federal FTE (FY25)");
    const contractor = pair(row, "Contractor FTE (FY26)", "Contractor FTE (FY25)");
    const hours = pair(row, "508 PM hours (FY26)", "508 PM (FY25)");
    const consult = pair(row, "Process to consult with PWDs (FY26)", "Process to consult with PWDs (FY25)");
    const grc = pair(row, "Uses GRC tool (FY26)", "Uses GRC tool (FY25)");
    const programs = component ? [
      cio, budget(row), total, federal, contractor, hours,
      [
        training(row, "Comp. Mandatory Section 508 training (yes or no) (FY26)", "Comp. Type of mandatory training (FY26)"),
        training(row, "Comp. Mandatory Section 508 training (yes or no)(FY25)", "Comp. Type of mandatory training(FY25)")
      ],
      pair(row, "Component has 508 policy(FY26)", "Component has 508 policy(FY25)"),
      consult, grc
    ] : [
      pair(row, "Type of Section 508 program (FY26)", "Type of Section 508 program (FY25)"),
      cio, budget(row), total, federal, contractor, hours,
      [
        training(row, "Agency Mandatory Section 508 training (FY26)", "Agency Type of mandatory training (FY26)", true),
        training(row, "Agency Mandatory Section 508 training (FY25)", "Agency Type of mandatory training (FY25)", true)
      ],
      pair(row, "Agency has 508 policy (FY26)", "Agency has 508 policy (FY25)"),
      consult, grc,
      [
        complaints(row, "508 complaints received (Fy26)", "508 complaints adjudicated(FY26)"),
        complaints(row, "508 complaints received (Fy25)", "508 complaints adjudicated(FY25)")
      ]
    ];
    fillRows(container, programs);
  }

  const policy = [
    ["Acquisition and Procurement policy integration outcomes", "Acq Policy YOY Trend"],
    ["Administration Services", "Admin  Policy YOY Trend"],
    ["Budget and Finance", "Budget Policy YOY trend"],
    ["Communications", "Comms YOY trend"],
    ["Emergency Response", "E-response Policy YOY Trend"],
    ["HR Management", "HR YOY trend"],
    ["IT Services", "IT YOY trend"],
    ["Legal", "Legal YOY trend"],
    ["Real Property Management", "Real prop YOY trend"]
  ];
  const trendSymbols = new Map([
    ["improving", "▲"],
    ["no-significant-change", "■"],
    ["regressing", "▼"]
  ]);
  const trendType = (trend) => {
    const key = slug(trend);
    return key === "declining" ? "regressing" : key;
  };

  function createTrendIcon(symbol) {
    const icon = document.createElement("span");
    icon.className = "fy26-trend-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = symbol;
    return icon;
  }

  // Add a decorative symbol while keeping the trend text available to screen readers.
  function decoratedTrend(element, trend) {
    const type = trendType(trend);
    const symbol = trendSymbols.get(type);
    if (!symbol) {
      set(element, trend);
      return;
    }
    // Color the label inside its cell so USWDS table and sort styles can color the cell itself.
    const label = document.createElement("span");
    label.dataset.fy26Trend = type;
    label.append(createTrendIcon(symbol), `\u00a0${trend}`);
    element.replaceChildren(label);
  }

  function decorateTrendColumn(table, column, sortable = false) {
    table.querySelectorAll(`tbody ${column}`).forEach((cell) => {
      const trend = cell.textContent;
      // USWDS falls back to the cell text when no sort value is supplied.
      if (sortable) cell.dataset.sortValue = trend;
      decoratedTrend(cell, trend);
    });
  }

  // Show current integration levels and include comparisons for applicable factors with valid trends.
  function renderPolicy(container, row) {
    const levels = ["not applicable", "not integrated", "somewhat integrated", "moderately integrated", "mostly integrated", "fully integrated"];
    const noPreviousSubmission = value(row, "No submitted data in FY25");
    const trends = policy.map(([field, key]) => {
      const current = levels.indexOf(value(row, field).toLowerCase());
      const reported = value(row, trendKey(key));
      return !noPreviousSubmission && current > 0 && trendSymbols.has(trendType(reported)) ? reported : "";
    });
    const hasComparison = trends.some(Boolean);
    container.dataset.hasFy25Data = String(hasComparison);
    container.querySelector(".policy-integration-summary-column").hidden = !hasComparison;
    container.querySelector(".policy-integration-details-column .usa-card__heading").textContent =
      hasComparison ? "YoY Details" : "Details";
    // Prefer reported totals and derive missing totals from the displayed factor trends.
    container.querySelectorAll(".policy-integration-summary__item").forEach((item, i) => {
      const field = ["Improved", "had no change", "Regressed"][i];
      const type = trendType(item.querySelector(".policy-integration-summary__label").textContent);
      const derived = trends.filter((trend) => trendType(trend) === type).length;
      const count = item.querySelector(".policy-integration-summary__count");
      set(count, value(row, `Total Number of Policy Factors that ${field}`) ||
        (hasComparison ? String(derived) : ""));
      item.dataset.fy26Trend = type;
      item.querySelector(".policy-integration-summary__metric").append(createTrendIcon(trendSymbols.get(type)));
    });
    container.querySelectorAll(".policy-integration-details__item").forEach((item, i) => {
      const level = value(row, policy[i][0]);
      const badge = item.querySelector(".policy-integration-level");
      const colors = levels.indexOf(level.toLowerCase());
      if (colors >= 0) badge.classList.add(`tag-likert-${colors}`);
      badge.append(level || missing);
      const trend = item.querySelector(".policy-integration-trend");
      trend.hidden = !trends[i];
      decoratedTrend(trend.querySelector(".policy-integration-trend__current"), trends[i]);
    });
  }

  const acquisition = [
    ["Includes Section 508 compliance considered in market research", "Market research YOY Trend"],
    ["Includes all applicable ICT accessibility requirements in ICT solicitations", "Solicitations YOY Trend"],
    ["Considers Section 508 compliance in the technical evaluation", "TE YOY Trend"],
    ["Includes compliance or performance clauses in contracts", "Clauses YOY Trend"],
    ["Escalates non-conformance issues", "Escalate YOY Trend"],
    ["Verifies ICT deliverables from a contract for Section 508 conformance", "Verifies YOY Trend"]
  ];

  // Share the frequency and trend field mapping between the agency scorecard and component tables.
  function acquisitionValues(row) {
    return acquisition.map(([field, trend]) => [value(row, field), value(row, trendKey(trend))]);
  }

  // Translate reported frequencies into scorecard meter fills and display the trend alongside each.
  function renderAcquisition(row) {
    const values = acquisitionValues(row);
    const frequencySegments = { never: 0, rarely: 2, sometimes: 3, often: 4, "almost-always": 5 };
    const meters = new Map();
    byId("acquisition-procurement").querySelectorAll(".acquisition-scorecard__item").forEach((item, i) => {
      const [frequency, trend] = values[i];
      const meter = item.querySelector(".acquisition-scorecard__meter");
      const key = slug(frequency);
      const filledSegments = frequencySegments[key];
      meter.hidden = filledSegments === undefined;
      if (!meter.hidden) {
        meter.classList.add(`acquisition-scorecard__meter--${key}`);
        meter.setAttribute("aria-label", `Frequency: ${frequency}`);
        const bars = Array.from(meter.children, (segment) => {
          const fill = document.createElement("span");
          fill.className = "five-part-progress__fill";
          segment.append(fill);
          return fill;
        });
        setSegmentFill(bars, filledSegments, bars.length);
        meters.set(meter, [{
          score: filledSegments,
          maximum: bars.length,
          display(amount) {
            setSegmentFill(bars, amount, bars.length);
          }
        }]);
      }
      set(item.querySelector(".acquisition-scorecard__frequency"), frequency);
      const indicator = item.querySelector(".acquisition-scorecard__trend");
      decoratedTrend(indicator, trend);
    });
    animateWhenVisible(meters);
  }

  // Use the source URL's path to load the seal from this site's image directory.
  function seal(image, row) {
    const raw = value(row, "Seal Image Source");
    if (!raw) {
      image.hidden = true;
      return;
    }
    try {
      const path = new URL(raw, location.href).pathname;
      if (!path.startsWith("/assets/images/")) throw new Error("Invalid seal path");
      image.src = baseURL + path;
      image.addEventListener("error", () => { image.hidden = true; }, { once: true });
    } catch {
      image.hidden = true;
    }
  }

  // Hide optional detail tables when every cell is blank or has an unavailable-data response.
  function renderComponentTable(panel, type, values) {
    const section = panel.querySelector(`[data-component-${type}-section]`);
    const unavailable = new Set(["", "na", "n-a", "not-applicable", "no-data", "no-response-provided",
      "no-fy25-data", "no-fy26-data", "does-not-perform-function"]);
    const hasData = values.some((row) => row.some((cell) => !unavailable.has(slug(cell))));
    section.hidden = !hasData;
    if (hasData) {
      fillRows(section, values);
      decorateTrendColumn(section, "td:last-child", true);
    }
  }

  // Link each summary row to its component panel and label functions handled by the department.
  function appendSummaryRow(table, component, values, pills = false) {
    const row = table.tBodies[0].insertRow();
    const name = document.createElement("th");
    name.scope = "row";
    const label = componentLabel(component);
    const centralized = isCentralizedComponent(component);
    const link = document.createElement("a");
    link.href = `#${encodeURIComponent(label)}`;
    link.textContent = label;
    name.append(link);
    row.append(name);
    values.forEach((reported) => {
      const result = centralized ? "Does not perform function" : reported;
      const cell = row.insertCell();
      cell.className = "center";
      if ((pills || centralized) && result) {
        const tag = document.createElement("span");
        const style = { above: "above", same: "same", below: "below" }[slug(result)] || "not-performed";
        tag.className = `usa-tag assessment-pill assessment-pill--${style}`;
        tag.textContent = result;
        cell.dataset.sortValue = result;
        cell.append(tag);
      } else {
        set(cell, result);
      }
    });
  }

  // Build both summary tables and the detail accordions. Keep centralized components in the report
  // so their panels can direct readers to the department's performance.
  function renderComponents(agency, components) {
    const listedComponents = components.filter(hasComponentPanel);
    byId("component-summary").hidden = !listedComponents.length;
    const panelButtons = new Map();
    const insightList = byId("component-insights");
    [1, 2].forEach((i) => {
      const insight = value(agency, `Component Insight ${i}`);
      if (!insight) return;
      const li = document.createElement("li");
      li.textContent = insight;
      insightList.append(li);
    });
    insightList.hidden = !insightList.children.length;
    const compareFields = [
      "Component Policy Integration Performance compared to Dept (outcomes should be Above, Same, Below or Does not perform function)",
      "Component Acquisition and Procurement \nPerformance compared to Dept\n(outcomes should be Above, Same, Below or Does not perform function)",
      "Component Testing and Remediation performance compared to Dept  (outcomes should be Above, Same, Below or Does not perform function)"
    ];
    fillRows(byId("table-5"), [agencyLevels.map((field) => value(agency, field))], "#dept-ref");
    // Summary tables use the short display label. Detail panels are ordered by full component name.
    const sortedComponents = [...listedComponents].sort((a, b) => componentLabel(a).localeCompare(componentLabel(b), "en"));
    sortedComponents.forEach((row) => {
      appendSummaryRow(byId("table-5"), row, compareFields.map((field) => value(row, field)), true);
      appendSummaryRow(byId("table-6"), row, [
        value(row, "COMPONENT: Has a 508 program?"), budget(row)[0],
        value(row, "508 PM hours (FY26)"), value(row, "Total FTE (FY26)")
      ]);
    });

    const accordionComponents = [...listedComponents].sort((a, b) => componentName(a).localeCompare(componentName(b), "en"));
    accordionComponents.forEach((row, index) => {
      const centralized = isCentralizedComponent(row);

      const fragment = byId("component-panel-template").content.cloneNode(true);
      const panel = fragment.querySelector(".usa-accordion__content");
      const template = centralized ? "centralized-component-summary-template" : "component-detail-template";
      panel.querySelector("[data-component-body]").append(byId(template).content.cloneNode(true));
      // Give each clone unique IDs and update its ARIA references to match.
      const suffix = `${slug(initials(row))}-${index + 1}`;
      fragment.querySelectorAll("[id], [aria-controls], [aria-labelledby]").forEach((element) => {
        ["id", "aria-controls", "aria-labelledby"].forEach((attribute) => {
          if (element.hasAttribute(attribute)) {
            const ids = element.getAttribute(attribute).split(" ").map((id) => `${id}-${suffix}`);
            element.setAttribute(attribute, ids.join(" "));
          }
        });
      });
      const button = fragment.querySelector("[data-component-toggle]");
      const name = componentName(row);
      const formerName = name.match(/\s+\((formerly [^()]+)\)$/i);
      const currentName = formerName ? name.slice(0, formerName.index) : name;
      const title = `${currentName} (${initials(row)})`;
      button.id = initials(row);
      set(button, title);
      set(fragment.querySelector("[id^=component-name-]"), title);
      if (formerName) {
        const detail = panel.querySelector("[data-former-component-name]");
        set(detail, formerName[1]);
        detail.hidden = false;
      }
      seal(fragment.querySelector("img"), centralized && !value(row, "Seal Image Source") ? agency : row);
      set(panel.querySelector("[data-agency-size]"), value(row, "Department or Agency Size") || value(agency, "Department or Agency Size"));
      if (!centralized) {
        const levels = ["policy", "Acq", "test"];
        const trends = ["policy", "Acquisition", "testing"];
        const focusTable = fragment.querySelector("[id^=table-a-]");
        fillRows(focusTable, levels.map((level, i) => [
          value(row, `Component level of performance (${level})`),
          value(row, `Component YOY trend for ${trends[i]} (Improving, No significant change, Regressing or N/A (if they don't perform that function)`)
        ]));
        decorateTrendColumn(focusTable, "td:last-child");
        renderProgram(fragment.querySelector("[id^=table-b-]"), row, true);
        renderPolicy(fragment.querySelector(".policy-integration-assessment"), row);
        const acquisitionStatus = slug(value(row, "Component performs Acquisition"));
        const acquisitionUnavailable = ["no", "not-applicable"].includes(acquisitionStatus);
        renderComponentTable(panel, "acquisition", acquisitionUnavailable ? [] : acquisitionValues(row));
        const testingStatus = slug(value(row, "Component performs testing"));
        const testingUnavailable = ["no", "not-applicable"].includes(testingStatus);
        renderComponentTable(panel, "practices", testingUnavailable ? [] : practiceValues(row));
      }
      byId("accordion-group-a").append(fragment);
      panelButtons.set(initials(row), { button, panel });
    });
    byId("component-details").hidden = !panelButtons.size;
    return panelButtons;
  }

  // The URL fragment stores comma-separated component IDs for deep links and multi-panel views.
  function hashTokens() {
    return location.hash.slice(1).split(",").flatMap((token) => {
      try {
        return [decodeURIComponent(token).trim().toUpperCase()].filter(Boolean);
      } catch {
        return [];
      }
    });
  }

  // Keep the controls, panel visibility, and URL fragment in sync.
  function setupAccordions(panels, requested) {
    function open(item, expanded) {
      item.button.setAttribute("aria-expanded", String(expanded));
      item.panel.hidden = !expanded;
    }
    function syncHash() {
      // Update the shareable URL without adding a history entry for each toggle.
      const openIds = [...panels].filter(([, { panel }]) => !panel.hidden).map(([id]) => encodeURIComponent(id));
      history.replaceState(null, "", location.pathname + location.search + (openIds.length ? `#${openIds.join(",")}` : ""));
    }
    function openRequested(tokens) {
      panels.forEach((item, id) => open(item, tokens.includes(id)));
      const target = tokens.map((id) => panels.get(id)).find(Boolean)?.button;
      if (target) {
        target.scrollIntoView?.({ block: "start" });
        target.focus({ preventScroll: true });
      }
    }
    byId("accordion-group-a").addEventListener("click", (event) => {
      const button = event.target.closest("[data-component-toggle]");
      if (!button) return;
      // Handle the toggle here so the site-wide delegated USWDS listener does not toggle it again.
      event.stopPropagation();
      const item = panels.get(button.id);
      open(item, item.panel.hidden);
      syncHash();
    });
    ["expand-all", "collapse-all"].forEach((id) => {
      byId(id).addEventListener("click", () => {
        panels.forEach((item) => open(item, id === "expand-all"));
        syncHash();
      });
    });
    window.addEventListener("hashchange", () => openRequested(hashTokens()));
    if (requested.length) openRequested(requested);
  }

  function initializeAgencyBannerOffset(banner) {
    const report = banner.parentElement;
    const updateOffset = () => {
      report.style.setProperty("--agency-banner-height", `${banner.getBoundingClientRect().height}px`);
    };
    updateOffset();
    // Seals and wrapped agency names can change the space available above a component banner.
    if ("ResizeObserver" in window) new ResizeObserver(updateOffset).observe(banner);
  }

  function initializeComponentSorting() {
    const button = byId("table-5").querySelector(".usa-table__header__button");
    if (!button) return;
    // Reuse a control from the static table so USWDS can handle sort clicks in cloned tables.
    byId("accordion-group-a").querySelectorAll("th[data-sortable]").forEach((header) => {
      if (header.querySelector(".usa-table__header__button")) return;
      const label = header.textContent.trim();
      const control = button.cloneNode(true);
      header.setAttribute("aria-label", `${label}, sortable column, currently unsorted`);
      control.title = `Click to sort by ${label} in ascending order.`;
      header.append(control);
    });
  }

  async function load(year) {
    const response = await fetch(`${baseURL}/assets/${year}-entity-data.json`);
    if (!response.ok) throw new Error(`Could not load FY${year} assessment data`);
    return response.json();
  }

  function setupAgencyPicker(agencies, components) {
    const picker = byId("agency-report-picker");
    const input = byId("agency-report-picker-input");
    const dropdown = byId("agency-report-picker-results");
    const empty = byId("agency-report-picker-empty");
    const list = dropdown.querySelector("ul");
    const status = picker.querySelector("[role=status]");
    const normalize = (text) => text.trim().toLowerCase().replace(/\s+/g, " ");
    const displayName = (name, id) => id ? `${name} (${id})` : name;
    const byName = (a, b) => a.name.localeCompare(b.name, "en");
    const componentsByAgency = new Map();
    components.forEach((row) => {
      const parentName = agencyName(row);
      if (!componentsByAgency.has(parentName)) componentsByAgency.set(parentName, []);
      componentsByAgency.get(parentName).push({
        name: displayName(componentName(row), initials(row)),
        id: initials(row),
        hasPanel: hasComponentPanel(row)
      });
    });
    const directory = agencies.filter(initials).map((row) => ({
      name: displayName(agencyName(row), initials(row)),
      id: initials(row),
      submitted: !submissionStatus(row),
      components: (componentsByAgency.get(agencyName(row)) || []).sort(byName)
    })).sort(byName);

    function reportOption(name, agencyId, componentId = "") {
      const url = new URL(location.href);
      url.searchParams.set("id", agencyId);
      url.hash = encodeURIComponent(componentId);
      const button = document.createElement("button");
      button.className = "agency-report-picker__option";
      button.type = "button";
      button.tabIndex = -1;
      button.dataset.reportUrl = url.href;
      button.textContent = name;
      return button;
    }

    let options = [];
    function showResults() {
      const query = normalize(input.value);
      const matches = (entry) => normalize(entry.name).includes(query);
      const results = document.createDocumentFragment();
      directory.forEach((agency) => {
        // A matching parent reveals all its components. A component match keeps its parent for context.
        const parentMatches = matches(agency);
        const children = parentMatches ? agency.components : agency.components.filter(matches);
        if (!parentMatches && !children.length) return;
        const group = document.createElement("li");
        group.append(reportOption(agency.name, agency.id));
        if (children.length) {
          const nested = document.createElement("ul");
          nested.className = "agency-report-picker__components add-list-reset";
          nested.setAttribute("role", "list");
          nested.setAttribute("aria-label", `Components of ${agency.name}`);
          children.forEach((component) => {
            const item = document.createElement("li");
            if (agency.submitted && component.hasPanel && component.id) {
              item.append(reportOption(component.name, agency.id, component.id));
            } else {
              const unavailable = document.createElement("span");
              unavailable.className = "agency-report-picker__unavailable";
              unavailable.textContent = `${component.name} — No component report available`;
              item.append(unavailable);
            }
            nested.append(item);
          });
          group.append(nested);
        }
        results.append(group);
      });
      list.replaceChildren(results);
      options = [...list.querySelectorAll("button")];
      if (options.length) options[0].tabIndex = 0;
      empty.hidden = options.length > 0;
      dropdown.hidden = false;
      dropdown.scrollTop = 0;
      status.textContent = options.length
        ? `${options.length} report options available.`
        : empty.textContent;
    }

    function openResults() {
      if (dropdown.hidden) showResults();
    }

    function closeResults() {
      dropdown.hidden = true;
      status.textContent = "";
    }

    input.addEventListener("focus", openResults);
    input.addEventListener("click", openResults);
    input.addEventListener("input", showResults);
    list.addEventListener("focusin", (event) => {
      // Only one result is in the Tab order. Arrow keys move focus between the result buttons.
      const previous = list.querySelector('button[tabindex="0"]');
      if (previous) previous.tabIndex = -1;
      event.target.tabIndex = 0;
    });
    picker.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !dropdown.hidden) {
        event.preventDefault();
        input.focus();
        closeResults();
      } else if (event.target === input && event.key === "ArrowDown") {
        event.preventDefault();
        openResults();
        list.querySelector('button[tabindex="0"]')?.focus();
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const index = options.indexOf(event.target);
        if (index < 0) return;
        event.preventDefault();
        if (event.key === "ArrowUp" && index === 0) input.focus();
        else options[index + (event.key === "ArrowDown" ? 1 : -1)]?.focus();
      }
    });
    list.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-report-url]");
      if (!button) return;
      input.focus();
      closeResults();
      location.assign(button.dataset.reportUrl);
    });
    picker.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !picker.contains(event.relatedTarget)) closeResults();
    });
    document.addEventListener("pointerdown", (event) => {
      if (!picker.contains(event.target)) closeResults();
    });
    picker.hidden = false;
  }

  async function loadOutcomesScores(agency) {
    // Reconcile agency names in the entity data with labels in the interactive score dataset.
    const labels = new Map([
      ["U.S. Access Board", "Access Board"],
      ["Court Services and Offender Supervision Agency", "Court Services and Offender Supervision Agency for the District"],
      ["U.S. Postal Service", "Postal Service"],
      ["U.S. Trade and Development Agency", "Trade and Development Agency"]
    ]);
    const name = agencyName(agency);
    const label = labels.get(name) ?? name;
    try {
      const response = await fetch(`${baseURL}/manage/annual-assessment/agency-interactive-data.json`);
      if (!response.ok) throw new Error("Could not load agency interactive data");
      const { agencies } = await response.json();
      return agencies.find((row) => row.label === label)?.scores;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }

  const status = byId("agency-report-status");
  const indexLink = byId("agency-report-index-link");

  function redirectToIndex(reason) {
    const message = `${reason} You will be redirected to Agency Summary Reports to select a report.`;
    status.textContent = message;
    indexLink.hidden = false;
    window.alert(message);
    window.location.replace(indexLink.querySelector("a").href);
  }

  // Page entry point. Resolve the selected entity before rendering or initializing controls.
  try {
    const id = (new URLSearchParams(location.search).get("id") || "").trim().toUpperCase();
    if (!id) {
      redirectToIndex("This page requires an agency or component ID.");
      return;
    }
    const data = await load(2026);
    const rows = data.filter(agencyName);
    const agencies = rows.filter((row) => !componentName(row));
    const children = rows.filter(componentName);
    let agency = agencies.find((row) => initials(row) === id);
    let requested = hashTokens();
    // A unique component ID can also select its parent report and open that component's panel.
    if (!agency) {
      const matches = children.filter((row) => initials(row) === id);
      if (matches.length === 1) {
        agency = agencies.find((row) => agencyName(row) === agencyName(matches[0]));
        if (agency) {
          requested = [id];
          history.replaceState(null, "", `${location.pathname}?id=${encodeURIComponent(initials(agency))}#${encodeURIComponent(id)}`);
        }
      }
    }
    if (!agency) {
      redirectToIndex("The selected agency or component could not be found.");
      return;
    }
    setupAgencyPicker(agencies, children);
    set(byId("agency-name"), agencyName(agency));
    const agencyBanner = byId("agency-banner");
    seal(byId("agency-seal"), agency);
    agencyBanner.hidden = false;
    initializeAgencyBannerOffset(agencyBanner);
    status.hidden = true;
    // Agencies without an FY26 submission display the banner and submission notice only.
    if (submissionStatus(agency)) {
      byId("agency-data-not-submitted").hidden = false;
      return;
    }
    const components = children.filter((row) => agencyName(row) === agencyName(agency));
    renderIndices(agency);
    renderActivities(agency, components);
    renderFocus(agency);
    renderICT(agency);
    renderProgram(byId("table-4-caption").parentElement, agency);
    renderPolicy(byId("policy-integration-assessment"), agency);
    renderAcquisition(agency);
    const panels = renderComponents(agency, components);
    byId("agency-data-submitted").hidden = false;
    setupAccordions(panels, requested);
    // Component sorting needs a header button that USWDS creates during page initialization.
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initializeComponentSorting, { once: true });
    } else {
      initializeComponentSorting();
    }
    // The main report can display while the separate chart data is loading.
    await renderOutcomesChart(agency);
  } catch (error) {
    console.error(error);
    status.hidden = false;
    status.textContent = "The agency report could not be loaded.";
    indexLink.hidden = false;
  }
})();
