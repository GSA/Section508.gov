---
permalink: /manage/section-508-assessment/interactive-agency-performance.js
---
/* ==========================================================================
   Interactive Agency Performance - External JavaScript
   Part 1 of 2 (constants, state, utilities, data load, year selector,
   legend, shape factory, audio engine, tab order)
   ========================================================================== */

var DATA_URL = window.DATA_URL || "{{ '/manage/annual-assessment/agency-interactive-data.json' | relative_url }}";
/* --------------------------------------------------------------------------
   CONSTANTS
   -------------------------------------------------------------------------- */
var SVG_W = 700;
var SVG_H = 500;
var MARGIN_TOP = 30;
var MARGIN_RIGHT = 40;
var MARGIN_BOTTOM = 65;
var MARGIN_LEFT = 75;
var PLOT_W = SVG_W - MARGIN_LEFT - MARGIN_RIGHT;
var PLOT_H = SVG_H - MARGIN_TOP - MARGIN_BOTTOM;

var DOT_RADIUS = 6;
var DOT_RADIUS_ON = 8;
var HALO_PAD = 2;
var AVG_RADIUS = 11;
var AVG_HALO_PAD = 3;
var VISUAL_ROW_BAND_PX = 18;
var TIE_WINDOW_MS = 40;
var TIE_SEPARATION_MS = 60;
var CLUSTER_WINDOW = 0.20;
var SPREAD_INCREMENT = 0.06;

var YEAR_STYLES = {
  FY25: { shape: "circle",   color: "#003087", label: "FY25 (dark blue circle)" },
  FY26: { shape: "square",   color: "#00796B", label: "FY26 (teal square)" },
  FY27: { shape: "triangle", color: "#C85000", label: "FY27 (orange triangle)" },
  FY28: { shape: "diamond",  color: "#6A0DAD", label: "FY28 (purple diamond)" },
  FY29: { shape: "pentagon", color: "#8B1A1A", label: "FY29 (dark red pentagon)" },
  FY30: { shape: "cross",    color: "#1A5C2A", label: "FY30 (dark green cross)" },
  FY31: { shape: "tridown",  color: "#7B4F2E", label: "FY31 (brown triangle down)" },
  FY32: { shape: "hexagon",  color: "#2C4A7C", label: "FY32 (slate blue hexagon)" }
};

function getYearStyle(y) {
  return YEAR_STYLES[y] || { shape: "circle", color: "#555", label: y };
}

var TIMBRE_PROFILES = [
  { wave: "sine",     harmonic: false, extraHarmonic: false, desc: "pure sine tone" },
  { wave: "triangle", harmonic: false, extraHarmonic: false, desc: "bright triangle tone" },
  { wave: "sine",     harmonic: true,  extraHarmonic: false, desc: "sine with soft harmonic" },
  { wave: "triangle", harmonic: true,  extraHarmonic: false, desc: "triangle with harmonic" },
  { wave: "sine",     harmonic: true,  extraHarmonic: true,  desc: "sine with doubled harmonic" },
  { wave: "triangle", harmonic: true,  extraHarmonic: true,  desc: "triangle with doubled harmonic" }
];

var CENTS_OFFSETS = [0, 8, -8, 16, -16, 24, -24, 32];

var QUADRANTS = [
  { id: "qI",   label: "Quadrant I",   name: "Lower Implementation, Lower Conformance",  implMin: 0,   implMax: 2.5, confMin: 0,   confMax: 2.5, color: "#D63F1F", textX: 0.1, textY: 2.35 },
  { id: "qII",  label: "Quadrant II",  name: "Lower Implementation, Higher Conformance", implMin: 0,   implMax: 2.5, confMin: 2.5, confMax: 5,   color: "#F5A623", textX: 0.1, textY: 4.85 },
  { id: "qIII", label: "Quadrant III", name: "Higher Implementation, Higher Conformance",implMin: 2.5, implMax: 5,   confMin: 2.5, confMax: 5,   color: "#2A7A3B", textX: 2.6, textY: 4.85 },
  { id: "qIV",  label: "Quadrant IV",  name: "Higher Implementation, Lower Conformance", implMin: 2.5, implMax: 5,   confMin: 0,   confMax: 2.5, color: "#005EA2", textX: 4,   textY: 0.5 }
];

function getQuadrant(conf, impl) {
  for (var i = 0; i < QUADRANTS.length; i++) {
    var q = QUADRANTS[i];
    if (impl >= q.implMin && impl <= q.implMax && conf >= q.confMin && conf <= q.confMax) {
      return q;
    }
  }
  return null;
}

var SPEED_MAP = { slow: 12, medium: 7, fast: 3 };
var PITCH_RANGES = {
  low:  { base: 110, top: 440 },
  mid:  { base: 220, top: 880 },
  high: { base: 440, top: 1760 }
};

/* --------------------------------------------------------------------------
   STATE
   -------------------------------------------------------------------------- */
var ALL_AGENCIES = [];
var FISCAL_YEARS = [];
var DATA = [];
var selectedYearA = "";
var selectedYearB = "";
var GW_AVERAGES = {};
var showGovAverage = false;
var avgPointEls = {};
var pointEls = {};
var tableRowOrder = [];
var currentTabOrder = "position";
var currentSearchTerm = "";
var quadrantsVisible = false;
var calmMode = false;
var pitchRange = PITCH_RANGES.mid;

var audioCtx = null;
var sonificationOn = false;
var currentTool = null;   // which tool panel is open: "table" | "sound" | "scan" | null
var masterVolume = 0.6;
var blipVolume = 0.7;
var gridMarkerVolume = 0.45;

var scanRAF = null;
var scanStartTime = null;
var scanDuration = 7;
var scanPaused = false;
var scanPauseOffset = 0;
var scanScheduled = [];
var scanRunning = false;
var scanTimeout = null;
var isSummaryScan = false;
var lastScanSnapshot = null;
var lastProgressUpdate = 0;

var tooltipHideTimer = null;
var gviClearTimer = null;
var descUpdateTimer = null;

var sortCol = null;
var sortDir = null;
var currentRows = [];

/* --------------------------------------------------------------------------
   DOM CACHE
   -------------------------------------------------------------------------- */
var DOM = {};

function cacheDOM() {
  var ids = [
    "loading-overlay", "load-error", "scatter-svg", "grid-value-indicator",
    "year-selector-row", "chart-legend", "year-a-select",
    "year-b-select", "year-selector-hint", "legend-items", "legend-arrow",
    "quadrants", "points-layer", "avg-layer", "connectors", "grid", "axes",
    "scan-line", "tooltip", "focus-label", "gvi-number", "gvi-text",
    "sound-info", "scan-panel", "scan-axis", "scan-dataset",
    "scan-speed", "blip-style", "blip-volume", "grid-marker-style",
    "grid-marker-volume", "grid-markers-on", "grid-announce-on",
    "density-notice", "scan-start-btn", "scan-stop-btn", "scan-pause-btn",
    "scan-replay-btn", "scan-summary-btn", "scan-progress-text",
    "sr-live", "sr-scan", "chart-status", "selected-count", "table-head",
    "table-body", "agency-search", "search-status", "table-empty-state", "gw-avg-summary",
    "gw-avg-tbody", "svg-desc", "chart-desc-content",
    "tab-order-hint", "volume-display", "blip-volume-display",
"year-selector-visible-notice",
    "grid-marker-volume-display", "calm-notice", "year-sound-legend-list"
  ];
  for (var i = 0; i < ids.length; i++) {
    DOM[ids[i]] = document.getElementById(ids[i]);
  }
}

/* --------------------------------------------------------------------------
   UTILITIES
   -------------------------------------------------------------------------- */
var NS = "http://www.w3.org/2000/svg";

function elSVG(tag, attrs) {
  var e = document.createElementNS(NS, tag);
  if (attrs) {
    for (var k in attrs) {
      if (attrs.hasOwnProperty(k)) {
        e.setAttribute(k, attrs[k]);
      }
    }
  }
  return e;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function avgOf(arr) {
  if (!arr.length) return 0;
  var sum = 0;
  for (var i = 0; i < arr.length; i++) sum += arr[i];
  return sum / arr.length;
}

function fmt(n) {
  return (+n).toFixed(2);
}

function scaleX(v) {
  return MARGIN_LEFT + (v / 5) * PLOT_W;
}

function scaleY(v) {
  return MARGIN_TOP + PLOT_H - (v / 5) * PLOT_H;
}

function getActiveYears() {
  var years = [selectedYearA];
  if (selectedYearB !== "none") years.push(selectedYearB);
  return years;
}

function getYearIndex(year) {
  var idx = FISCAL_YEARS.indexOf(year);
  return idx < 0 ? 0 : idx;
}

function getTimbreProfile(year) {
  return TIMBRE_PROFILES[getYearIndex(year) % TIMBRE_PROFILES.length];
}

function getCentsOffset(year) {
  return CENTS_OFFSETS[getYearIndex(year) % CENTS_OFFSETS.length];
}

function centsToRatio(cents) {
  return Math.pow(2, cents / 1200);
}

function announce(msg) {
  if (!DOM["sr-live"]) return;
  DOM["sr-live"].textContent = "";
  requestAnimationFrame(function () {
    DOM["sr-live"].textContent = msg;
  });
}

function announceScan(msg) {
  if (!DOM["sr-scan"]) return;
  DOM["sr-scan"].textContent = "";
  requestAnimationFrame(function () {
    DOM["sr-scan"].textContent = msg;
  });
}

/* --------------------------------------------------------------------------
   DATA LOADING
   -------------------------------------------------------------------------- */
function loadData() {
  fetch(DATA_URL)
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (json) {
      FISCAL_YEARS = json.metadata.fiscalYears;
      ALL_AGENCIES = json.agencies;
      GW_AVERAGES = json.governmentwideAverages || {};
      DATA = [];
      for (var i = 0; i < ALL_AGENCIES.length; i++) {
        var a = ALL_AGENCIES[i];
        DATA.push({ label: a.label, scores: a.scores, visible: true });
      }

      DOM["loading-overlay"].hidden = true;
      DOM["scatter-svg"].hidden = false;
      DOM["grid-value-indicator"].hidden = false;
      DOM["year-selector-row"].hidden = false;
      DOM["chart-legend"].hidden = false;

      buildYearDropdowns();
      drawAxes();
      buildQuadrantOverlay();
      DOM["quadrants"].setAttribute("visibility", "hidden");
      drawAllPoints();
      buildTable();
      buildAvgSummaryTable();
      initCalmMode();
      updateYearSoundLegend();
      updateScanDatasetDropdown();
      generateChartDescription();
    })
    .catch(function (err) {
      console.error("Failed to load agency-interactive-data.json:", err);
      DOM["loading-overlay"].hidden = true;
      DOM["load-error"].hidden = false;
    });
}

/* --------------------------------------------------------------------------
   YEAR SELECTOR
   -------------------------------------------------------------------------- */
function buildYearDropdowns() {
  var selA = DOM["year-a-select"];
  var selB = DOM["year-b-select"];
  selA.innerHTML = "";
  selB.innerHTML = "";
  for (var i = 0; i < FISCAL_YEARS.length; i++) {
    var fy = FISCAL_YEARS[i];
    var optA = document.createElement("option");
    optA.value = fy;
    optA.textContent = fy;
    selA.appendChild(optA);
  }
  var noneOpt = document.createElement("option");
  noneOpt.value = "none";
  noneOpt.textContent = "None (single year view)";
  selB.appendChild(noneOpt);
  for (var j = 0; j < FISCAL_YEARS.length; j++) {
    var fyB = FISCAL_YEARS[j];
    var optB = document.createElement("option");
    optB.value = fyB;
    optB.textContent = fyB;
    selB.appendChild(optB);
  }
  if (FISCAL_YEARS.length >= 2) {
    selA.value = FISCAL_YEARS[FISCAL_YEARS.length - 2];
    selB.value = FISCAL_YEARS[FISCAL_YEARS.length - 1];
  } else {
    selA.value = FISCAL_YEARS[0];
    selB.value = "none";
  }
  selectedYearA = selA.value;
  selectedYearB = selB.value;
  updateLegend();
}

function handleYearChange(which) {
  var selA = DOM["year-a-select"];
  var selB = DOM["year-b-select"];
  if (which === "a") selectedYearA = selA.value;
  if (which === "b") selectedYearB = selB.value;
  if (selectedYearB !== "none" && selectedYearA === selectedYearB) {
    if (which === "a") {
      var alt = null;
      for (var i = 0; i < FISCAL_YEARS.length; i++) {
        if (FISCAL_YEARS[i] !== selectedYearA) { alt = FISCAL_YEARS[i]; break; }
      }
      selectedYearB = alt || "none";
      selB.value = selectedYearB;
    } else {
      var alt2 = null;
      for (var j = 0; j < FISCAL_YEARS.length; j++) {
        if (FISCAL_YEARS[j] !== selectedYearB) { alt2 = FISCAL_YEARS[j]; break; }
      }
      selectedYearA = alt2 || FISCAL_YEARS[0];
      selA.value = selectedYearA;
    }
        var notice = DOM["year-selector-visible-notice"];
    if (notice) {
      notice.hidden = false;
      notice.textContent = "Same year selected in both - automatically changed to a different year.";
      setTimeout(function () {
        notice.textContent = "";
        notice.hidden = true;
      }, 4000);
    }
  }
  updateLegend();
  drawAllPoints();
  buildTable();
  scheduleDescriptionUpdate();
  drawAvgMarkers();
  updateYearSoundLegend();
  updateScanDatasetDropdown();
  var msg = "Comparing " + selectedYearA;
  if (selectedYearB !== "none") msg += " and " + selectedYearB;
  announce(msg + ".");
}

/* --------------------------------------------------------------------------
   LEGEND
   -------------------------------------------------------------------------- */
function updateLegend() {
  var itemsEl = DOM["legend-items"];
  var arrowEl = DOM["legend-arrow"];
  var styleA = getYearStyle(selectedYearA);
  var styleB = selectedYearB !== "none" ? getYearStyle(selectedYearB) : null;
  var html = buildLegendSwatch(styleA);
  if (styleB) html += buildLegendSwatch(styleB);
  if (showGovAverage) {
    var years = getActiveYears();
    for (var i = 0; i < years.length; i++) {
      var yr = years[i];
      if (!GW_AVERAGES[yr]) continue;
      var style = getYearStyle(yr);
      var svgShape = buildShapeSVG(style.color, style.shape, 9, 9, 7);
      html += '<span class="legend-item"><svg width="18" height="18" aria-hidden="true" focusable="false">' + svgShape + '</svg><span>' + escapeHTML(yr) + ' Gov. Average</span></span>';
    }
  }
  itemsEl.innerHTML = html;
  arrowEl.hidden = (selectedYearB === "none");
}

function buildLegendSwatch(style) {
  var svgShape = buildShapeSVG(style.color, style.shape, 9, 9, 6);
  return '<span class="legend-item"><svg width="18" height="18" aria-hidden="true" focusable="false">' + svgShape + '</svg><span>' + escapeHTML(style.label) + '</span></span>';
}

/* --------------------------------------------------------------------------
   YEAR SOUND LEGEND
   -------------------------------------------------------------------------- */
function updateYearSoundLegend() {
  var list = DOM["year-sound-legend-list"];
  if (!list) return;
  var years = getActiveYears();
  var html = "";
  for (var i = 0; i < years.length; i++) {
    var yr = years[i];
    var style = getYearStyle(yr);
    var timbre = getTimbreProfile(yr);
    var cents = getCentsOffset(yr);
    var centsText;
    if (cents === 0) centsText = "reference pitch";
    else centsText = (cents > 0 ? "+" : "") + cents + " cents offset";
    var svgShape = buildShapeSVG(style.color, style.shape, 7, 7, 5);

        // SVG play icon
        // SVG play icon (triangle)
    var playIconSVG =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" ' +
      'width="14" height="14" aria-hidden="true" focusable="false">' +
      '<polygon points="4,3 13,8 4,13" fill="#ffffff"></polygon>' +
      '</svg>';

        // Wrap button in USWDS tooltip component for a hover/focus description.
    // Accessible NAME comes from the explicit aria-label below (not the tooltip).
    // USWDS exposes the tooltip text as a DESCRIPTION via aria-describedby.
    html += '<li>' +
      '<svg width="14" height="14" aria-hidden="true" focusable="false">' + svgShape + '</svg>' +
      '<strong>' + escapeHTML(yr) + ':</strong> ' +
      '<span class="timbre-desc">' + escapeHTML(timbre.desc) + ', ' + centsText + '</span>' +
      '<button type="button" class="year-sound-preview-btn usa-tooltip" ' +
  'data-position="right" ' +
  'title="Preview ' + escapeHTML(yr) + ' sound" ' +
  'aria-label="Preview ' + escapeHTML(yr) + ' sound" ' +
  'onclick="playYearPreview(\'' + escapeHTML(yr) + '\', this)">' +
  playIconSVG +
'</button>' +
      '</li>';
  }
  list.innerHTML = html;

  // Initialize USWDS tooltips on the newly-created buttons
  if (window.uswdsComponents && window.uswdsComponents.tooltip) {
    window.uswdsComponents.tooltip.init(list);
  } else if (window.USWDS && window.USWDS.components && window.USWDS.components.tooltip) {
    window.USWDS.components.tooltip.init(list);
  }
  // If neither path is available, USWDS may auto-initialize via MutationObserver.
}

/* --------------------------------------------------------------------------
   SHAPE FACTORY
   -------------------------------------------------------------------------- */
function buildPolygonPoints(n, rad, cx, cy, startAngle) {
  var arr = [];
  for (var i = 0; i < n; i++) {
    var a = Math.PI * 2 * i / n + startAngle;
    arr.push((cx + rad * Math.cos(a)) + "," + (cy + rad * Math.sin(a)));
  }
  return arr.join(" ");
}

function buildShapeSVG(color, shape, cx, cy, r) {
  var h, h2, l, t, pts, pts2;
  switch (shape) {
    case "circle":
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + HALO_PAD) + '" fill="#fff"/>'
        + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + color + '"/>';
    case "square":
      h = r + HALO_PAD;
      return '<rect x="' + (cx - h) + '" y="' + (cy - h) + '" width="' + (h * 2) + '" height="' + (h * 2) + '" fill="#fff"/>'
        + '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (r * 2) + '" height="' + (r * 2) + '" fill="' + color + '"/>';
    case "triangle":
      h2 = r + HALO_PAD;
      return '<polygon points="' + cx + "," + (cy - (h2 + 2)) + " " + (cx - (h2 + 2)) + "," + (cy + h2) + " " + (cx + (h2 + 2)) + "," + (cy + h2) + '" fill="#fff"/>'
        + '<polygon points="' + cx + "," + (cy - r * 1.8) + " " + (cx - r) + "," + (cy + r) + " " + (cx + r) + "," + (cy + r) + '" fill="' + color + '"/>';
    case "diamond":
      h2 = r + HALO_PAD;
      return '<polygon points="' + cx + "," + (cy - (h2 + 2)) + " " + (cx + (h2 + 2)) + "," + cy + " " + cx + "," + (cy + (h2 + 2)) + " " + (cx - (h2 + 2)) + "," + cy + '" fill="#fff"/>'
        + '<polygon points="' + cx + "," + (cy - r * 1.4) + " " + (cx + r * 1.4) + "," + cy + " " + cx + "," + (cy + r * 1.4) + " " + (cx - r * 1.4) + "," + cy + '" fill="' + color + '"/>';
    case "pentagon":
      pts = buildPolygonPoints(5, r + 3, cx, cy, -Math.PI / 2);
      pts2 = buildPolygonPoints(5, r, cx, cy, -Math.PI / 2);
      return '<polygon points="' + pts + '" fill="#fff"/><polygon points="' + pts2 + '" fill="' + color + '"/>';
    case "cross":
      t = r * 0.38;
      l = r + HALO_PAD;
      return '<rect x="' + (cx - l) + '" y="' + (cy - l) + '" width="' + (l * 2) + '" height="' + (l * 2) + '" rx="2" fill="#fff" opacity="0.8"/>'
        + '<rect x="' + (cx - l) + '" y="' + (cy - t) + '" width="' + (l * 2) + '" height="' + (t * 2) + '" fill="' + color + '"/>'
        + '<rect x="' + (cx - t) + '" y="' + (cy - l) + '" width="' + (t * 2) + '" height="' + (l * 2) + '" fill="' + color + '"/>';
    case "tridown":
      h2 = r + HALO_PAD;
      return '<polygon points="' + cx + "," + (cy + (h2 + 2)) + " " + (cx - (h2 + 2)) + "," + (cy - h2) + " " + (cx + (h2 + 2)) + "," + (cy - h2) + '" fill="#fff"/>'
        + '<polygon points="' + cx + "," + (cy + r * 1.8) + " " + (cx - r) + "," + (cy - r) + " " + (cx + r) + "," + (cy - r) + '" fill="' + color + '"/>';
    case "hexagon":
      pts = buildPolygonPoints(6, r + 3, cx, cy, 0);
      pts2 = buildPolygonPoints(6, r, cx, cy, 0);
      return '<polygon points="' + pts + '" fill="#fff"/><polygon points="' + pts2 + '" fill="' + color + '"/>';
    default:
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + HALO_PAD) + '" fill="#fff"/>'
        + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + color + '"/>';
  }
}

function mergeAttrs(a, b) {
  var out = {};
  for (var k in a) { if (a.hasOwnProperty(k)) out[k] = a[k]; }
  for (var k2 in b) { if (b.hasOwnProperty(k2)) out[k2] = b[k2]; }
  return out;
}

function makeTriPoints(cx, cy, rad, down) {
  if (down) {
    return cx + "," + (cy + rad * 1.8) + " " + (cx - rad) + "," + (cy - rad) + " " + (cx + rad) + "," + (cy - rad);
  }
  return cx + "," + (cy - rad * 1.8) + " " + (cx - rad) + "," + (cy + rad) + " " + (cx + rad) + "," + (cy + rad);
}

function makeDiamondPoints(cx, cy, rad) {
  return cx + "," + (cy - rad * 1.4) + " " + (cx + rad * 1.4) + "," + cy + " " + cx + "," + (cy + rad * 1.4) + " " + (cx - rad * 1.4) + "," + cy;
}

function createShapeNode(cx, cy, style, variant) {
  var g = elSVG("g");
  var color = style.color;
  var isAvg = variant === "avg";
  var r = isAvg ? AVG_RADIUS : DOT_RADIUS;
  var haloPad = isAvg ? AVG_HALO_PAD : HALO_PAD;
  var haloR = r + haloPad;

  var haloAttrs, dotAttrs;
  if (isAvg) {
    haloAttrs = { fill: "#ffffff", stroke: color, "stroke-width": "2" };
    dotAttrs = { fill: color, stroke: "#ffffff", "stroke-width": "1.5" };
  } else {
    haloAttrs = { fill: "#ffffff", stroke: "none" };
    dotAttrs = { fill: color, stroke: "none" };
  }

  var halo, dot, h1, v1;

  switch (style.shape) {
    case "circle":
      halo = elSVG("circle", mergeAttrs({ cx: cx, cy: cy, r: haloR }, haloAttrs));
      dot = elSVG("circle", mergeAttrs({ cx: cx, cy: cy, r: r }, dotAttrs));
      g.appendChild(halo); g.appendChild(dot);
      break;
    case "square":
      halo = elSVG("rect", mergeAttrs({ x: cx - haloR, y: cy - haloR, width: haloR * 2, height: haloR * 2 }, haloAttrs));
      dot = elSVG("rect", mergeAttrs({ x: cx - r, y: cy - r, width: r * 2, height: r * 2 }, dotAttrs));
      g.appendChild(halo); g.appendChild(dot);
      break;
    case "triangle":
      halo = elSVG("polygon", mergeAttrs({ points: makeTriPoints(cx, cy, r + haloPad + 1, false) }, haloAttrs));
      dot = elSVG("polygon", mergeAttrs({ points: makeTriPoints(cx, cy, r, false) }, dotAttrs));
      g.appendChild(halo); g.appendChild(dot);
      break;
    case "diamond":
      halo = elSVG("polygon", mergeAttrs({ points: makeDiamondPoints(cx, cy, r + haloPad + 1) }, haloAttrs));
      dot = elSVG("polygon", mergeAttrs({ points: makeDiamondPoints(cx, cy, r) }, dotAttrs));
      g.appendChild(halo); g.appendChild(dot);
      break;
    case "pentagon":
      halo = elSVG("polygon", mergeAttrs({ points: buildPolygonPoints(5, r + haloPad + 1, cx, cy, -Math.PI / 2) }, haloAttrs));
      dot = elSVG("polygon", mergeAttrs({ points: buildPolygonPoints(5, r, cx, cy, -Math.PI / 2) }, dotAttrs));
      g.appendChild(halo); g.appendChild(dot);
      break;
    case "cross":
      var tc = r * 0.38;
      var lc = r;
      halo = elSVG("rect", mergeAttrs({ x: cx - (lc + haloPad), y: cy - (lc + haloPad), width: (lc + haloPad) * 2, height: (lc + haloPad) * 2, rx: "3" }, haloAttrs));
      h1 = elSVG("rect", { x: cx - lc, y: cy - tc, width: lc * 2, height: tc * 2, fill: color });
      v1 = elSVG("rect", { x: cx - tc, y: cy - lc, width: tc * 2, height: lc * 2, fill: color });
      g.appendChild(halo); g.appendChild(h1); g.appendChild(v1);
      dot = h1;
      break;
    case "tridown":
      halo = elSVG("polygon", mergeAttrs({ points: makeTriPoints(cx, cy, r + haloPad + 1, true) }, haloAttrs));
      dot = elSVG("polygon", mergeAttrs({ points: makeTriPoints(cx, cy, r, true) }, dotAttrs));
      g.appendChild(halo); g.appendChild(dot);
      break;
    case "hexagon":
      halo = elSVG("polygon", mergeAttrs({ points: buildPolygonPoints(6, r + haloPad + 1, cx, cy, 0) }, haloAttrs));
      dot = elSVG("polygon", mergeAttrs({ points: buildPolygonPoints(6, r, cx, cy, 0) }, dotAttrs));
      g.appendChild(halo); g.appendChild(dot);
      break;
    default:
      halo = elSVG("circle", mergeAttrs({ cx: cx, cy: cy, r: haloR }, haloAttrs));
      dot = elSVG("circle", mergeAttrs({ cx: cx, cy: cy, r: r }, dotAttrs));
      g.appendChild(halo); g.appendChild(dot);
  }

  g._halo = halo;
  g._dot = dot;
  g._shape = style.shape;
  g._cx = cx;
  g._cy = cy;
    // --- Focus ring (covers all shapes) ---
  // A circle large enough to enclose the shape's bounding box.
  // Hidden by default; shown by highlightShape() on focus/hover.
  var ringR = (isAvg ? AVG_RADIUS : DOT_RADIUS) + haloPad + 4;
  var focusRing = elSVG("circle", {
    cx: cx,
    cy: cy,
    r: ringR,
    fill: "none",
    stroke: "#FF8C00",
    "stroke-width": "2.5",
    visibility: "hidden",
    "pointer-events": "none"
  });
  g.appendChild(focusRing);
  g._focusRing = focusRing;

  g._halo = halo;
  g._dot = dot;
  g._shape = style.shape;
  g._cx = cx;
  g._cy = cy;
  return g;
}

function highlightShape(g, on) {
  var halo = g._halo;
  var dot = g._dot;
  var shape = g._shape;
  if (!halo || !dot) return;
  if (g._focusRing) {
    g._focusRing.setAttribute("visibility", on ? "visible" : "hidden");
  }
  // Detect whether this is an average marker (set by createShapeNode variant="avg")
  var isAvg = g._isAvg === true;

  // Use larger radii for average markers so they stay visually prominent
  var r = isAvg ? AVG_RADIUS : DOT_RADIUS;
  var rOn = isAvg ? AVG_RADIUS + 2 : DOT_RADIUS_ON;
  var haloPad = isAvg ? AVG_HALO_PAD : HALO_PAD;
  var haloR = r + haloPad;
  var haloRon = rOn + haloPad;

  var stroke = on ? "#FF8C00" : "none";
  var sw = on ? "2.5" : "0";

  // Average markers always keep their colored outline even when not focused.
  // Pass through its color via a cached reference for consistency.
  if (isAvg && !on) {
    // Restore the average marker's original stroke (its year color) and width
    var style = getYearStyle(g._year);
    halo.setAttribute("stroke", style.color);
    halo.setAttribute("stroke-width", "2");
  } else {
    halo.setAttribute("stroke", stroke);
    halo.setAttribute("stroke-width", sw);
  }

  switch (shape) {
    case "circle":
      halo.setAttribute("r", on ? String(haloRon) : String(haloR));
      dot.setAttribute("r", on ? String(rOn) : String(r));
      break;
    case "square":
      var cx = g._cx;
      var cy = g._cy;
      var hr = on ? haloRon : haloR;
      var dr = on ? rOn : r;
      halo.setAttribute("x", String(cx - hr));
      halo.setAttribute("y", String(cy - hr));
      halo.setAttribute("width", String(hr * 2));
      halo.setAttribute("height", String(hr * 2));
      dot.setAttribute("x", String(cx - dr));
      dot.setAttribute("y", String(cy - dr));
      dot.setAttribute("width", String(dr * 2));
      dot.setAttribute("height", String(dr * 2));
      break;
    default:
      // Non-rect shapes don't resize on highlight; stroke change is enough.
      // The orange focus outline provides the visual feedback.
      break;
  }
}

/* --------------------------------------------------------------------------
   AUDIO MAPPING
   -------------------------------------------------------------------------- */
function freqFromConf(conf) {
  return pitchRange.base * Math.pow(pitchRange.top / pitchRange.base, conf / 5);
}

function panFromImpl(impl) {
  return (impl / 5) * 2 - 1;
}

function calmDecay(n) {
  return calmMode ? n * 2.0 : n;
}

function freqForYearAndConf(year, conf) {
  return freqFromConf(conf) * centsToRatio(getCentsOffset(year));
}

function initCalmMode() {
  calmMode = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calmMode) applyCalmDefaults();
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", function (e) {
    calmMode = e.matches;
    if (calmMode) {
      applyCalmDefaults();
      announce("Calm audio mode activated.");
    }
  });
}

function applyCalmDefaults() {
  var s = DOM["scan-speed"];
  var b = DOM["blip-style"];
  var bv = DOM["blip-volume"];
  var gv = DOM["grid-marker-volume"];
  if (s) s.value = "slow";
  if (b) b.value = "ping";
  if (bv) {
    bv.value = "50";
    bv.setAttribute("aria-valuetext", "50 percent");
    blipVolume = 0.5;
    DOM["blip-volume-display"].textContent = "50%";
  }
  if (gv) {
    gv.value = "30";
    gv.setAttribute("aria-valuetext", "30 percent");
    gridMarkerVolume = 0.3;
    DOM["grid-marker-volume-display"].textContent = "30%";
  }
  DOM["calm-notice"].removeAttribute("hidden");
}

function setPitchRange(select) {
  pitchRange = PITCH_RANGES[select.value];
  announce("Pitch range set to " + select.options[select.selectedIndex].text);
}

/* --------------------------------------------------------------------------
   AUDIO ENGINE
   -------------------------------------------------------------------------- */
function getAudioCtx() {
  if (!audioCtx) {
    var Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) {
      // Web Audio API not supported in this browser
      return null;
    }
    try {
      audioCtx = new Ctor();
    } catch (e) {
      console.error("Could not create AudioContext:", e);
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(function () { /* resume may reject if no user gesture yet */ });
  }
  return audioCtx;
}

function playTone(conf, impl, year) {
  if (!sonificationOn) return;
  var ctx = getAudioCtx();
    if (!ctx) return;
  var now = ctx.currentTime;
  var decay = calmDecay(0.35);
  var timbre = year ? getTimbreProfile(year) :
 TIMBRE_PROFILES[0];
  var freq = year ? freqForYearAndConf(year, conf) : freqFromConf(conf);

  var panner = ctx.createStereoPanner();
  var master = ctx.createGain();
  panner.pan.value = panFromImpl(impl);
  master.gain.value = masterVolume;
  panner.connect(master);
  master.connect(ctx.destination);

  function makeOsc(f, waveType, gainLevel) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = waveType;
    osc.frequency.value = f;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(gainLevel, now + 0.02);
    gain.gain.setValueAtTime(gainLevel, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);
    osc.connect(gain);
    gain.connect(panner);
    osc.start(now);
    osc.stop(now + decay + 0.01);
  }

  makeOsc(freq, timbre.wave, 0.4);
  if (timbre.harmonic) {
    makeOsc(freq * 2, timbre.wave, 0.12);
    if (timbre.extraHarmonic) makeOsc(freq * 3, timbre.wave, 0.07);
  }
}

function playYearPreview(year, btn) {
  // Auto-initialize audio if not already on (user is on the sound-info panel so they expect audio)
  if (!sonificationOn) {
    getAudioCtx();
  }

  var ctx = getAudioCtx();
      if (!ctx) return;
  var now = ctx.currentTime;
  var timbre = getTimbreProfile(year);

  // Three sample positions: low pitch left pan, mid pitch center, high pitch right pan
  // Each tone lasts about 0.25s, 0.3s apart
  var samples = [
    { conf: 0.5, impl: 0.5, startOffset: 0 },     // low pitch, left pan
    { conf: 2.5, impl: 2.5, startOffset: 0.3 },   // mid pitch, center pan
    { conf: 4.5, impl: 4.5, startOffset: 0.6 }    // high pitch, right pan
  ];

  // Mark button as pressed during playback for visual feedback
    if (btn) {
    btn.classList.add("is-playing");
    setTimeout(function () {
      btn.classList.remove("is-playing");
    }, 900);
  }

  for (var s = 0; s < samples.length; s++) {
    var sample = samples[s];
    var startTime = now + sample.startOffset;
    var freq = freqForYearAndConf(year, sample.conf);
    var pan = panFromImpl(sample.impl);

    var panner = ctx.createStereoPanner();
    var master = ctx.createGain();
    panner.pan.value = pan;
    master.gain.value = Math.max(masterVolume, 0.3);  // ensure audible even if master volume is low
    panner.connect(master);
    master.connect(ctx.destination);

    (function (f, waveType, hasHarm, hasExtra, start) {
      var osc1 = ctx.createOscillator();
      var g1 = ctx.createGain();
      osc1.type = waveType;
      osc1.frequency.value = f;
      g1.gain.setValueAtTime(0, start);
      g1.gain.linearRampToValueAtTime(0.4, start + 0.02);
      g1.gain.setValueAtTime(0.4, start + 0.1);
      g1.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
      osc1.connect(g1);
      g1.connect(panner);
      osc1.start(start);
      osc1.stop(start + 0.26);

      if (hasHarm) {
        var osc2 = ctx.createOscillator();
        var g2 = ctx.createGain();
        osc2.type = waveType;
        osc2.frequency.value = f * 2;
        g2.gain.setValueAtTime(0, start);
        g2.gain.linearRampToValueAtTime(0.12, start + 0.02);
        g2.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
        osc2.connect(g2);
        g2.connect(panner);
        osc2.start(start);
        osc2.stop(start + 0.26);
      }

      if (hasExtra) {
        var osc3 = ctx.createOscillator();
        var g3 = ctx.createGain();
        osc3.type = waveType;
        osc3.frequency.value = f * 3;
        g3.gain.setValueAtTime(0, start);
        g3.gain.linearRampToValueAtTime(0.07, start + 0.02);
        g3.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
        osc3.connect(g3);
        g3.connect(panner);
        osc3.start(start);
        osc3.stop(start + 0.26);
      }
    })(freq, timbre.wave, timbre.harmonic, timbre.extraHarmonic, startTime);
  }

  announce("Playing sample tone for " + year + ": " + timbre.desc + ".");
}

function playBlip(conf, impl, year, style, atTime) {
  var ctx = getAudioCtx();
  if (!ctx) return;
  var freq = year ? freqForYearAndConf(year, conf) : freqFromConf(conf);
  var pan = panFromImpl(impl);
  var timbre = year ? getTimbreProfile(year) : TIMBRE_PROFILES[0];
  var panner = ctx.createStereoPanner();
  var master = ctx.createGain();
  panner.pan.value = pan;
  master.gain.value = blipVolume;
  panner.connect(master);
  master.connect(ctx.destination);

  if (style === "geiger") {
    var bufSize = ctx.sampleRate * 0.04;
    var buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
    var noise = ctx.createBufferSource();
    var filter = ctx.createBiquadFilter();
    var gain = ctx.createGain();
    noise.buffer = buf;
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = timbre.harmonic ? 4 : 2;
    gain.gain.setValueAtTime(0.5, atTime);
    gain.gain.exponentialRampToValueAtTime(0.001, atTime + calmDecay(0.04));
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    noise.start(atTime);
    noise.stop(atTime + calmDecay(0.05));
  } else if (style === "ping") {
    var osc = ctx.createOscillator();
    var g1 = ctx.createGain();
    osc.type = timbre.wave;
    osc.frequency.value = freq;
    g1.gain.setValueAtTime(0.35, atTime);
    g1.gain.exponentialRampToValueAtTime(0.001, atTime + calmDecay(0.25));
    osc.connect(g1);
    g1.connect(panner);
    osc.start(atTime);
    osc.stop(atTime + calmDecay(0.26));
    if (timbre.harmonic) {
      var osc2 = ctx.createOscillator();
      var g2 = ctx.createGain();
      osc2.type = timbre.wave;
      osc2.frequency.value = freq * 2;
      g2.gain.setValueAtTime(0.1, atTime);
      g2.gain.exponentialRampToValueAtTime(0.001, atTime + calmDecay(0.25));
      osc2.connect(g2);
      g2.connect(panner);
      osc2.start(atTime);
      osc2.stop(atTime + calmDecay(0.26));
    }
  } else {
    var ratios = [1, 1.5];
    for (var ri = 0; ri < ratios.length; ri++) {
      var oscC = ctx.createOscillator();
      var gC = ctx.createGain();
      oscC.type = timbre.wave;
      oscC.frequency.value = freq * ratios[ri];
      gC.gain.setValueAtTime(0.2, atTime);
      gC.gain.exponentialRampToValueAtTime(0.001, atTime + calmDecay(0.3));
      oscC.connect(gC);
      gC.connect(panner);
      oscC.start(atTime);
      oscC.stop(atTime + calmDecay(0.31));
    }
    if (timbre.harmonic) {
      var oscH = ctx.createOscillator();
      var gH = ctx.createGain();
      oscH.type = timbre.wave;
      oscH.frequency.value = freq * 2;
      gH.gain.setValueAtTime(0.08, atTime);
      gH.gain.exponentialRampToValueAtTime(0.001, atTime + calmDecay(0.3));
      oscH.connect(gH);
      gH.connect(panner);
      oscH.start(atTime);
      oscH.stop(atTime + calmDecay(0.31));
    }
  }
}

function playAvgChime(conf, impl, year, atTime) {
  var ctx = getAudioCtx();
  if (!ctx) return;
  var baseFreq = year ? freqForYearAndConf(year, conf) : freqFromConf(conf);
  var timbre = year ? getTimbreProfile(year) : TIMBRE_PROFILES[0];
  var panner = ctx.createStereoPanner();
  var master = ctx.createGain();
  panner.pan.value = panFromImpl(impl);
  master.gain.value = blipVolume * 0.9;
  panner.connect(master);
  master.connect(ctx.destination);

  var osc1 = ctx.createOscillator();
  var g1 = ctx.createGain();
  osc1.type = timbre.wave;
  osc1.frequency.value = baseFreq;
  g1.gain.setValueAtTime(0, atTime);
  g1.gain.linearRampToValueAtTime(0.45, atTime + 0.02);
  g1.gain.exponentialRampToValueAtTime(0.001, atTime + 0.35);
  osc1.connect(g1);
  g1.connect(panner);
  osc1.start(atTime);
  osc1.stop(atTime + 0.36);

  var osc2 = ctx.createOscillator();
  var g2 = ctx.createGain();
  osc2.type = timbre.wave;
  osc2.frequency.value = baseFreq * 1.5;
  g2.gain.setValueAtTime(0, atTime + 0.12);
  g2.gain.linearRampToValueAtTime(0.4, atTime + 0.14);
  g2.gain.exponentialRampToValueAtTime(0.001, atTime + 0.55);
  osc2.connect(g2);
  g2.connect(panner);
  osc2.start(atTime + 0.12);
  osc2.stop(atTime + 0.56);

  if (DOM["grid-announce-on"] && DOM["grid-announce-on"].checked) {
    var ctxNow = ctx.currentTime;
    var delay = Math.max(0, (atTime - ctxNow) * 1000) + 200;
    setTimeout(function () {
      if (!scanRunning && !isSummaryScan) return;
      announceScan(year + " Governmentwide average");
    }, delay);
  }
}

function showGridValueIndicator(axisValue, axisLabel) {
  if (!DOM["grid-value-indicator"]) return;
  clearTimeout(gviClearTimer);
  if (DOM["gvi-number"]) DOM["gvi-number"].textContent = axisValue;
  if (DOM["gvi-text"]) DOM["gvi-text"].textContent = axisLabel;
  DOM["grid-value-indicator"].classList.add("visible");
  gviClearTimer = setTimeout(function () {
    DOM["grid-value-indicator"].classList.remove("visible");
  }, calmMode ? 2000 : 1200);
}

function hideGridValueIndicator() {
  clearTimeout(gviClearTimer);
  DOM["grid-value-indicator"].classList.remove("visible");
}

function playGridMarker(axisValue, axisLabel, markerStyle, atTime) {
  if (!DOM["grid-markers-on"] || !DOM["grid-markers-on"].checked) return;
  var ctx = getAudioCtx();
  if (!ctx) return;
  var master = ctx.createGain();
  master.gain.value = gridMarkerVolume;
  master.connect(ctx.destination);
  var markerFreq = pitchRange.base / 2;

  if (markerStyle === "click") {
    var bufSize = Math.floor(ctx.sampleRate * 0.015);
    var buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
    var noise = ctx.createBufferSource();
    var gain = ctx.createGain();
    noise.buffer = buf;
    gain.gain.setValueAtTime(0.6, atTime);
    gain.gain.exponentialRampToValueAtTime(0.001, atTime + 0.015);
    noise.connect(gain);
    gain.connect(master);
    noise.start(atTime);
    noise.stop(atTime + 0.02);
  } else if (markerStyle === "lowping") {
    var osc = ctx.createOscillator();
    var gL = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = markerFreq;
    gL.gain.setValueAtTime(0.5, atTime);
    gL.gain.exponentialRampToValueAtTime(0.001, atTime + calmDecay(0.45));
    osc.connect(gL);
    gL.connect(master);
    osc.start(atTime);
    osc.stop(atTime + calmDecay(0.46));
  } else {
    var bufSizeW = Math.floor(ctx.sampleRate * 0.08);
    var bufW = ctx.createBuffer(1, bufSizeW, ctx.sampleRate);
    var dataW = bufW.getChannelData(0);
    for (var j = 0; j < bufSizeW; j++) dataW[j] = (Math.random() * 2 - 1);
    var noiseW = ctx.createBufferSource();
    var filterW = ctx.createBiquadFilter();
    var gainW = ctx.createGain();
    noiseW.buffer = bufW;
    filterW.type = "bandpass";
    filterW.frequency.value = 800;
    filterW.Q.value = 8;
    gainW.gain.setValueAtTime(0.6, atTime);
    gainW.gain.exponentialRampToValueAtTime(0.001, atTime + 0.08);
    noiseW.connect(filterW);
    filterW.connect(gainW);
    gainW.connect(master);
    noiseW.start(atTime);
    noiseW.stop(atTime + 0.09);
  }

  var ctxNow = ctx.currentTime;
  var toneDelay = Math.max(0, atTime - ctxNow);
  setTimeout(function () {
    if (!scanRunning && !isSummaryScan) return;
    showGridValueIndicator(axisValue, axisLabel);
  }, toneDelay * 1000);
    if (DOM["grid-announce-on"] && DOM["grid-announce-on"].checked) {
    setTimeout(function () {
      if (!scanRunning && !isSummaryScan) return;
      announceScan(axisLabel + " " + axisValue);
    }, (toneDelay + 0.08) * 1000);
  }
}

function playBoundaryBeep() {
  if (!sonificationOn) return;
  var ctx = getAudioCtx();
  if (!ctx) return;
  var now = ctx.currentTime;
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();
  var master = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.value = pitchRange.base / 2;
  master.gain.value = masterVolume * 0.5;
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain);
  gain.connect(master);
  master.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.19);
}

function playSweep() {
  var ctx = getAudioCtx();
  if (!ctx) return;
  var now = ctx.currentTime;
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();
  var master = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(pitchRange.base, now);
  osc.frequency.linearRampToValueAtTime(pitchRange.top, now + 0.4);
  master.gain.value = masterVolume * 0.4;
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.linearRampToValueAtTime(0, now + 0.45);
  osc.connect(gain);
  gain.connect(master);
  master.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.46);
}

function enableSound() {
  if (sonificationOn) return true;   // already on
  var ctx = getAudioCtx();
  if (!ctx) {
    announce("Sound navigation is not supported in this browser.");
    return false;
  }
  sonificationOn = true;
  // Enable the Sonic scan tab now that sound is available
  var scanTab = document.getElementById("tab-scan-btn");
  if (scanTab) scanTab.disabled = false;
  playSweep();
  updateYearSoundLegend();
  announce("Sound navigation enabled.");
  return true;
}

function disableSound() {
  if (!sonificationOn) return;
  sonificationOn = false;
  stopScan();

  var scanTab = document.getElementById("tab-scan-btn");
  if (scanTab) scanTab.disabled = true;

  // If the scan panel is open, close it directly (avoid re-entering switchTool,
  // which could cause a toggle loop with the sound-off path).
  if (currentTool === "scan") {
    var scanPanel = document.getElementById("tool-panel-scan");
    var scanBtn   = document.getElementById("tab-scan-btn");
    if (scanPanel) scanPanel.hidden = true;
    if (scanBtn) scanBtn.setAttribute("aria-pressed", "false");
    currentTool = null;
  }

  // 2.4.3: return focus to a stable anchor so keyboard users aren't dropped to <body>.
  var anchor = document.getElementById("tab-sound-btn") ||
               document.getElementById("chart-title");
  if (anchor && typeof anchor.focus === "function") anchor.focus();

  announce("Sound navigation disabled.");
}

function setVolume(input) {
  masterVolume = input.value / 100;
  input.setAttribute("aria-valuetext", input.value + " percent");
  DOM["volume-display"].textContent = input.value + "%";
}

function setBlipVolume(input) {
  blipVolume = input.value / 100;
  input.setAttribute("aria-valuetext", input.value + " percent");
  DOM["blip-volume-display"].textContent = input.value + "%";
}

function setGridMarkerVolume(input) {
  gridMarkerVolume = input.value / 100;
  input.setAttribute("aria-valuetext", input.value + " percent");
  DOM["grid-marker-volume-display"].textContent = input.value + "%";
}

/* --------------------------------------------------------------------------
   TAB ORDER (uses rendered pixel positions)
   -------------------------------------------------------------------------- */
function applyTabOrder(mode) {
  currentTabOrder = mode;

  // 2.4.3: capture focus before we reparent SVG dot nodes (reparenting can drop focus).
  var prevActive = document.activeElement;
  var hadDotFocus = prevActive &&
                    prevActive.classList &&
                    prevActive.classList.contains("data-point");

  var dotEntries = [];
  var activeYears = getActiveYears();
  for (var i = 0; i < DATA.length; i++) {
    var d = DATA[i];
    if (!d.visible) continue;
    if (currentSearchTerm && d.label.toLowerCase().indexOf(currentSearchTerm) === -1) continue;
    var dots = pointEls[i];
    if (!dots) continue;
    for (var y = 0; y < activeYears.length; y++) {
      var year = activeYears[y];
      var g = dots[year];
      var sc = d.scores[year];
      if (!g || !sc) continue;
      dotEntries.push({
        g: g,
        agencyIndex: i,
        year: year,
        label: d.label,
        conf: sc.conformance,
        impl: sc.implementation,
        cx: g._cx,
        cy: g._cy
      });
    }
  }

  if (mode === "table") {
    var orderMap = {};
    for (var t = 0; t < tableRowOrder.length; t++) {
      orderMap[tableRowOrder[t]] = t;
    }
    dotEntries.sort(function (a, b) {
      var pa = orderMap.hasOwnProperty(a.agencyIndex) ? orderMap[a.agencyIndex] : Infinity;
      var pb = orderMap.hasOwnProperty(b.agencyIndex) ? orderMap[b.agencyIndex] : Infinity;
      if (pa !== pb) return pa - pb;
      return getYearIndex(a.year) - getYearIndex(b.year);
    });
  } else if (mode === "conformance") {
    dotEntries.sort(function (a, b) {
      return (b.conf - a.conf) || (b.impl - a.impl);
    });
  } else if (mode === "implementation") {
    dotEntries.sort(function (a, b) {
      return (b.impl - a.impl) || (b.conf - a.conf);
    });
  } else {
    /* Position mode: strict visual top-to-bottom, left-to-right using pixel coords.
       Band cy into visual rows (18px), then sort left-to-right within row. */
    dotEntries.sort(function (a, b) {
      var rowA = Math.floor(a.cy / VISUAL_ROW_BAND_PX);
      var rowB = Math.floor(b.cy / VISUAL_ROW_BAND_PX);
      if (rowA !== rowB) return rowA - rowB;
      if (a.cx !== b.cx) return a.cx - b.cx;
      return getYearIndex(a.year) - getYearIndex(b.year);
    });
  }

  var group = DOM["points-layer"];
  var visibleSet = {};
  for (var v = 0; v < dotEntries.length; v++) {
    visibleSet[dotEntries[v].g._id || (dotEntries[v].g._id = "dot_" + v)] = true;
  }

  /* Append sorted visible dots in order */
  for (var s = 0; s < dotEntries.length; s++) {
    dotEntries[s].g.setAttribute("tabindex", "0");
    group.appendChild(dotEntries[s].g);
  }

  /* Append remaining (invisible) dots at the end with tabindex=-1 */
  for (var ai = 0; ai < DATA.length; ai++) {
    var ds = pointEls[ai];
    if (!ds) continue;
    for (var yr in ds) {
      if (ds.hasOwnProperty(yr)) {
        var gi = ds[yr];
        if (!visibleSet[gi._id]) {
          gi.setAttribute("tabindex", "-1");
          group.appendChild(gi);
        }
      }
    }
  }

  refreshDotVisibility();

  var labels = {
    position: "Top to bottom, left to right",
    conformance: "By Conformance score, highest first",
    implementation: "By Implementation score, highest first",
    table: "Matching current table order"
  };
  var hint = DOM["tab-order-hint"];
  if (hint) hint.textContent = "Tab order: " + (labels[mode] || mode) + ". Arrow keys unaffected.";
  announce("Chart dot tab order: " + (labels[mode] || mode) + ".");

  // 2.4.3: restore focus to the same dot if it was focused and is still visible.
  if (hadDotFocus && prevActive &&
      prevActive.getAttribute("visibility") !== "hidden" &&
      prevActive.getAttribute("tabindex") === "0" &&
      typeof prevActive.focus === "function") {
    prevActive.focus();
  }
}
/* --------------------------------------------------------------------------
   POINT DRAWING
   -------------------------------------------------------------------------- */
function drawAllPoints() {
  var group = DOM["points-layer"];
  group.innerHTML = "";
  pointEls = {};

  for (var i = 0; i < DATA.length; i++) {
    var d = DATA[i];
    var dotsByYear = {};
    for (var y = 0; y < FISCAL_YEARS.length; y++) {
      var year = FISCAL_YEARS[y];
      var sc = d.scores[year];
      if (!sc) continue;
      var conf = sc.conformance;
      var impl = sc.implementation;
      var cx = scaleX(impl);
      var cy = scaleY(conf);
      var style = getYearStyle(year);
      var g = createShapeNode(cx, cy, style, "point");
      g.setAttribute("class", "data-point");
      g.setAttribute("role", "button");
      g.setAttribute("tabindex", "0");
      g.setAttribute("aria-label", buildPointLabel(d, year, conf, impl));
      g.setAttribute("data-index", String(i));
      g.setAttribute("data-year", year);

      attachPointHandlers(g, d, year, conf, impl, cx, cy);

      group.appendChild(g);
      dotsByYear[year] = g;
    }
    pointEls[i] = dotsByYear;
  }

  refreshDotVisibility();
  drawConnectors();
  updateChartStatus();
  applyTabOrder(currentTabOrder);
}

function attachPointHandlers(g, d, year, conf, impl, cx, cy) {
  g.addEventListener("mouseenter", function (e) {
    clearTimeout(tooltipHideTimer);
    showTooltip(e, d, year, conf, impl);
    highlightShape(g, true);
  });
  g.addEventListener("mousemove", function (e) { moveTooltip(e); });
  g.addEventListener("mouseleave", function () {
    tooltipHideTimer = setTimeout(function () {
      DOM["tooltip"].classList.remove("visible");
    }, 300);
    if (document.activeElement !== g) highlightShape(g, false);
  });
  g.addEventListener("focus", function () {
    announcePoint(d, year, conf, impl);
    highlightShape(g, true);
    showFocusLabel(d, year, conf, impl, cx, cy);
    playTone(conf, impl, year);
  });
  g.addEventListener("blur", function () {
    highlightShape(g, false);
    hideFocusLabel();
  });
  g.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      announcePoint(d, year, conf, impl);
      playTone(conf, impl, year);
    } else if (e.key === "Escape") {
      e.preventDefault();
      hideFocusLabel();
      g.blur();
      announce("Focus released from chart.");
    } else if (e.key === "Home") {
      e.preventDefault();
      focusFirstOrLastDot("first");
    } else if (e.key === "End") {
      e.preventDefault();
      focusFirstOrLastDot("last");
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight" ||
               e.key === "ArrowUp" || e.key === "ArrowDown") {
      handleArrowKey(e, conf, impl);
    }
  });
}

function refreshDotVisibility() {
  var activeYears = getActiveYears();
  for (var i = 0; i < DATA.length; i++) {
    var d = DATA[i];
    var dots = pointEls[i];
    if (!dots) continue;
    var matchSearch = !currentSearchTerm || d.label.toLowerCase().indexOf(currentSearchTerm) !== -1;
    for (var y = 0; y < FISCAL_YEARS.length; y++) {
      var year = FISCAL_YEARS[y];
      var g = dots[year];
      if (!g) continue;
      var isActiveYear = activeYears.indexOf(year) !== -1;
      var show = d.visible && matchSearch && isActiveYear;
      g.setAttribute("visibility", show ? "visible" : "hidden");
      g.setAttribute("tabindex", show ? "0" : "-1");
      g.setAttribute("aria-hidden", show ? "false" : "true");
    }
  }
}

function drawConnectors() {
  var g = DOM["connectors"];
  g.innerHTML = "";
  if (selectedYearB === "none") return;
  for (var i = 0; i < DATA.length; i++) {
    var d = DATA[i];
    if (!d.visible) continue;
    var scA = d.scores[selectedYearA];
    var scB = d.scores[selectedYearB];
    if (!scA || !scB) continue;
    var x1 = scaleX(scA.implementation);
    var y1 = scaleY(scA.conformance);
    var x2 = scaleX(scB.implementation);
    var y2 = scaleY(scB.conformance);
    var dx = x2 - x1;
    var dy = y2 - y1;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 3) continue;
    var ux = dx / dist;
    var uy = dy / dist;
    g.appendChild(elSVG("line", {
      x1: x1 + ux * 10,
      y1: y1 + uy * 10,
      x2: x2 - ux * 12,
      y2: y2 - uy * 12,
      stroke: "#555",
      "stroke-width": "1.5",
      "stroke-dasharray": "4,3",
      "marker-end": "url(#arrowhead)"
    }));
  }
}

/* --------------------------------------------------------------------------
   GOVERNMENTWIDE AVERAGE MARKERS
   -------------------------------------------------------------------------- */
function drawAvgMarkers() {
  var group = DOM["avg-layer"];
  group.innerHTML = "";
  avgPointEls = {};
  if (!showGovAverage) return;
  var years = getActiveYears();
  for (var y = 0; y < years.length; y++) {
    var year = years[y];
    var avgData = GW_AVERAGES[year];
    if (!avgData) continue;
    var conf = avgData.conformance;
    var impl = avgData.implementation;
    var cx = scaleX(impl);
    var cy = scaleY(conf);
    var style = getYearStyle(year);
    var g = createShapeNode(cx, cy, style, "avg");
    g.setAttribute("class", "data-point");
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    g.setAttribute("aria-label", year + " Governmentwide Average: Conformance " + conf + ", Implementation " + impl);
    g._isAvg = true;
    g._year = year;
    g._conf = conf;
    g._impl = impl;

    var labelText = year + " Avg";
    var labelX = cx + AVG_RADIUS + 5;
    var labelY = cy + 4;
    var labelBg = elSVG("rect", {
      x: labelX - 2,
      y: labelY - 11,
      width: labelText.length * 6.5 + 4,
      height: 14,
      rx: "3",
      fill: "rgba(255,255,255,0.85)",
      stroke: style.color,
      "stroke-width": "0.5"
    });
    var labelEl = elSVG("text", {
      "class": "avg-label",
      x: labelX,
      y: labelY,
      fill: style.color
    });
    labelEl.textContent = labelText;
    g.appendChild(labelBg);
    g.appendChild(labelEl);

    attachAvgHandlers(g, year, conf, impl, cx, cy);
    group.appendChild(g);
    avgPointEls[year] = g;
  }
}

function attachAvgHandlers(g, year, conf, impl, cx, cy) {
  g.addEventListener("mouseenter", function (e) {
    clearTimeout(tooltipHideTimer);
    showAvgTooltip(e, year, conf, impl);
    highlightShape(g, true);
  });
  g.addEventListener("mousemove", function (e) { moveTooltip(e); });
  g.addEventListener("mouseleave", function () {
    tooltipHideTimer = setTimeout(function () {
      DOM["tooltip"].classList.remove("visible");
    }, 300);
    if (document.activeElement !== g) highlightShape(g, false);
  });
  g.addEventListener("focus", function () {
    highlightShape(g, true);
    announceAvg(year, conf, impl);
    showAvgFocusLabel(year, conf, impl, cx, cy);
    playTone(conf, impl, year);
  });
  g.addEventListener("blur", function () {
    highlightShape(g, false);
    hideFocusLabel();
  });
  g.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      announceAvg(year, conf, impl);
      playTone(conf, impl, year);
    } else if (e.key === "Escape") {
      e.preventDefault();
      hideFocusLabel();
      g.blur();
      announce("Focus released from chart.");
    }
  });
}

function showAvgTooltip(e, year, conf, impl) {
  var style = getYearStyle(year);
  DOM["tooltip"].innerHTML =
    "<strong>" + escapeHTML(year) + " Governmentwide Average</strong><br>" +
    escapeHTML(style.label) + "<br>" +
    "Conformance: <strong>" + conf + "</strong><br>" +
    "Implementation: <strong>" + impl + "</strong><br>" +
    "<em>Based on all agencies in the dataset</em>";
  DOM["tooltip"].classList.add("visible");
  moveTooltip(e);
}

function showAvgFocusLabel(year, conf, impl, cx, cy) {
  var style = getYearStyle(year);
  DOM["focus-label"].innerHTML =
    "<strong>" + escapeHTML(year) + " Governmentwide Average</strong><br>" +
    escapeHTML(style.label) + "<br>" +
    "Conformance: <strong>" + conf + "</strong><br>" +
    "Implementation: <strong>" + impl + "</strong>";
  DOM["focus-label"].classList.add("visible");
  positionFocusLabel(cx, cy, 260, 110);
}

function announceAvg(year, conf, impl) {
  announce(year + " Governmentwide Average. Conformance: " + conf + ". Implementation: " + impl + ". Based on all agencies in the dataset.");
}

function toggleGovAverage(checked) {
  showGovAverage = checked;
  var summary = DOM["gw-avg-summary"];
  if (summary) summary.hidden = !checked;
  drawAvgMarkers();
  updateLegend();
  if (checked) {
    var years = getActiveYears();
    var parts = [];
    for (var i = 0; i < years.length; i++) {
      var yr = years[i];
      if (!GW_AVERAGES[yr]) continue;
      parts.push(yr + ": Conformance " + GW_AVERAGES[yr].conformance + ", Implementation " + GW_AVERAGES[yr].implementation);
    }
    announce("Governmentwide averages shown. " + parts.join(". ") + ".");
  } else {
    announce("Governmentwide averages hidden.");
  }
  scheduleDescriptionUpdate();
}

function buildAvgSummaryTable() {
  var tbody = DOM["gw-avg-tbody"];
  if (!tbody) return;
  tbody.innerHTML = "";
  for (var i = 0; i < FISCAL_YEARS.length; i++) {
    var yr = FISCAL_YEARS[i];
    var avgData = GW_AVERAGES[yr];
    if (!avgData) continue;
    var style = getYearStyle(yr);
    var tr = document.createElement("tr");
    tr.innerHTML =
  "<th scope=\"row\"><svg width=\"14\" height=\"14\" aria-hidden=\"true\" class=\"avg-swatch-svg\">" +
  buildShapeSVG(style.color, style.shape, 7, 7, 5) +
  "</svg>" + escapeHTML(yr) + "</th>" +
  "<td>" + avgData.conformance + "</td>" +
  "<td>" + avgData.implementation + "</td>";
    tbody.appendChild(tr);
  }
}

function syncPointVisibility() {
  refreshDotVisibility();
  drawConnectors();
  updateChartStatus();
  applyTabOrder(currentTabOrder);
  scheduleDescriptionUpdate();
}

/* --------------------------------------------------------------------------
   LABELS AND ANNOUNCEMENTS
   -------------------------------------------------------------------------- */
function buildPointLabel(d, year, conf, impl) {
  var style = getYearStyle(year);
  var q = getQuadrant(conf, impl);
  var s = d.label + " " + style.label + ": Conformance " + conf + ", Implementation " + impl;
  if (quadrantsVisible && q) s += ". " + q.label + ": " + q.name;
  if (selectedYearB !== "none") {
    var other = year === selectedYearA ? selectedYearB : selectedYearA;
    var scOther = d.scores[other];
    if (scOther) {
      var cd = +(conf - scOther.conformance).toFixed(2);
      var id = +(impl - scOther.implementation).toFixed(2);
      s += ". Change from " + other + ": Conformance " + (cd >= 0 ? "+" : "") + cd + ", Implementation " + (id >= 0 ? "+" : "") + id;
    }
  }
  return s;
}

function updateAllPointLabels() {
  for (var i = 0; i < DATA.length; i++) {
    var d = DATA[i];
    var dots = pointEls[i];
    if (!dots) continue;
    for (var y = 0; y < FISCAL_YEARS.length; y++) {
      var year = FISCAL_YEARS[y];
      var g = dots[year];
      if (!g) continue;
      var sc = d.scores[year];
      if (!sc) continue;
      g.setAttribute("aria-label", buildPointLabel(d, year, sc.conformance, sc.implementation));
    }
  }
}

function announcePoint(d, year, conf, impl) {
  var style = getYearStyle(year);
  var q = getQuadrant(conf, impl);
  var msg = d.label + ". " + style.label + ". Conformance: " + conf + ". Implementation: " + impl + ".";
  if (quadrantsVisible && q) msg += " " + q.label + ": " + q.name + ".";
  announce(msg);
}

/* --------------------------------------------------------------------------
   TOOLTIP
   -------------------------------------------------------------------------- */
function buildTooltipHTML(d, year, conf, impl) {
  var style = getYearStyle(year);
  var q = getQuadrant(conf, impl);
  var html = "<strong>" + escapeHTML(d.label) + "</strong><br>" +
    escapeHTML(style.label) + "<br>" +
    "Conformance: " + conf + "<br>" +
    "Implementation: " + impl;
  if (selectedYearB !== "none") {
    var other = year === selectedYearA ? selectedYearB : selectedYearA;
    var scOther = d.scores[other];
    if (scOther) {
      var cd = +(conf - scOther.conformance).toFixed(2);
      var id = +(impl - scOther.implementation).toFixed(2);
      html += "<br>vs " + escapeHTML(other) + ": Conf " + (cd >= 0 ? "+" : "") + cd + ", Impl " + (id >= 0 ? "+" : "") + id;
    }
  }
  if (quadrantsVisible && q) {
    html += "<br><em>" + escapeHTML(q.label) + ": " + escapeHTML(q.name) + "</em>";
  }
  return html;
}

function showTooltip(e, d, year, conf, impl) {
  DOM["tooltip"].innerHTML = buildTooltipHTML(d, year, conf, impl);
  DOM["tooltip"].classList.add("visible");
  moveTooltip(e);
}

function moveTooltip(e) {
  var off = 14;
  var x = e.clientX + off;
  var y = e.clientY + off;
  if (x + 270 > window.innerWidth) x = e.clientX - 270 - off;
  if (y + 130 > window.innerHeight) y = e.clientY - 130 - off;
  DOM["tooltip"].style.left = x + "px";
  DOM["tooltip"].style.top = y + "px";
}

function showFocusLabel(d, year, conf, impl, cx, cy) {
  DOM["focus-label"].innerHTML = buildTooltipHTML(d, year, conf, impl);
  DOM["focus-label"].classList.add("visible");
  positionFocusLabel(cx, cy, 280, 130);
}

function positionFocusLabel(cx, cy, lW, lH) {
  var svg = DOM["scatter-svg"];
  var svgRect = svg.getBoundingClientRect();
  var sfX = svgRect.width / SVG_W;
  var sfY = svgRect.height / SVG_H;

  // Dot position in VIEWPORT coordinates (not page coordinates).
  // Because #focus-label is position: fixed, left/top are relative to viewport.
  var dotViewportX = svgRect.left + cx * sfX;
  var dotViewportY = svgRect.top + cy * sfY;

  var off = 14;

  // Decide which side of the dot to anchor the label on.
  // Prefer the side with more horizontal room within the chart.
  var dotIsInRightHalf = cx > SVG_W / 2;
  var left;
  if (dotIsInRightHalf) {
    left = dotViewportX - lW - off;
  } else {
    left = dotViewportX + off;
  }

  // Clamp horizontally to stay within the viewport.
  if (left < 8) left = 8;
  if (left + lW > window.innerWidth - 8) left = window.innerWidth - lW - 8;

  // Vertical: center on the dot, then clamp to viewport.
  var top = dotViewportY - lH / 2;
  if (top < 8) top = 8;
  if (top + lH > window.innerHeight - 8) top = window.innerHeight - lH - 8;

  DOM["focus-label"].style.left = left + "px";
  DOM["focus-label"].style.top = top + "px";
}

function hideFocusLabel() {
  DOM["focus-label"].classList.remove("visible");
}

function wireTooltipHover() {
  var t = DOM["tooltip"];
  if (!t) return;
  t.addEventListener("mouseenter", function () {
    clearTimeout(tooltipHideTimer);
  });
  t.addEventListener("mouseleave", function () {
    tooltipHideTimer = setTimeout(function () {
      t.classList.remove("visible");
    }, 300);
  });

  // 1.4.13: allow dismissing the hover tooltip with Esc without moving the pointer.
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && t.classList.contains("visible")) {
      t.classList.remove("visible");
      clearTimeout(tooltipHideTimer);
    }
  });
}

/* --------------------------------------------------------------------------
   KEYBOARD NAVIGATION
   -------------------------------------------------------------------------- */
function getFocusableDots() {
  var dots = [];
  var activeYears = getActiveYears();
  for (var i = 0; i < DATA.length; i++) {
    var d = DATA[i];
    if (!d.visible) continue;
    if (currentSearchTerm && d.label.toLowerCase().indexOf(currentSearchTerm) === -1) continue;
    var dotMap = pointEls[i];
    if (!dotMap) continue;
    for (var y = 0; y < activeYears.length; y++) {
      var year = activeYears[y];
      var g = dotMap[year];
      var sc = d.scores[year];
      if (!g || !sc) continue;
      dots.push({ g: g, d: d, year: year, conf: sc.conformance, impl: sc.implementation });
    }
  }
  return dots;
}

function handleArrowKey(e, currentConf, currentImpl) {
  e.preventDefault();
  var dots = getFocusableDots();
  var best = null;
  var bestPrimary = Infinity;
  var bestSecondary = Infinity;
  for (var i = 0; i < dots.length; i++) {
    var dot = dots[i];
    var dx = dot.impl - currentImpl;
    var dy = dot.conf - currentConf;
    var primary, secondary, valid;
    if (e.key === "ArrowRight") {
      valid = dx > 0.001;
      primary = dx;
      secondary = Math.abs(dy);
    } else if (e.key === "ArrowLeft") {
      valid = dx < -0.001;
      primary = -dx;
      secondary = Math.abs(dy);
    } else if (e.key === "ArrowUp") {
      valid = dy > 0.001;
      primary = dy;
      secondary = Math.abs(dx);
    } else {
      valid = dy < -0.001;
      primary = -dy;
      secondary = Math.abs(dx);
    }
    if (!valid) continue;
    if (primary < bestPrimary || (primary === bestPrimary && secondary < bestSecondary)) {
      best = dot;
      bestPrimary = primary;
      bestSecondary = secondary;
    }
  }
  if (best) {
    best.g.focus();
  } else {
    playBoundaryBeep();
    announce("No more dots in that direction.");
  }
}

function focusFirstOrLastDot(which) {
  var group = DOM["points-layer"];
  var all = group.querySelectorAll(".data-point[tabindex=\"0\"]");
  var focusable = [];
  for (var i = 0; i < all.length; i++) {
    if (all[i].getAttribute("visibility") !== "hidden") focusable.push(all[i]);
  }
  if (focusable.length === 0) {
    playBoundaryBeep();
    announce("No dots available.");
    return;
  }
  var target = which === "first" ? focusable[0] : focusable[focusable.length - 1];
  target.focus();
}

/* --------------------------------------------------------------------------
   SCAN LOGIC
   -------------------------------------------------------------------------- */
function separateTies(events, duration) {
  if (duration <= 0) return events;
  var result = [];
  for (var i = 0; i < events.length; i++) {
    var copy = {};
    for (var k in events[i]) {
      if (events[i].hasOwnProperty(k)) copy[k] = events[i][k];
    }
    result.push(copy);
  }
  var tieWindowNorm = (TIE_WINDOW_MS / 1000) / duration;
  var sepNorm = (TIE_SEPARATION_MS / 1000) / duration;
  var lastBlipPos = -Infinity;
  for (var j = 0; j < result.length; j++) {
    var ev = result[j];
    if (ev.type !== "blip" && ev.type !== "govavg") continue;
    if (ev.normPos - lastBlipPos < tieWindowNorm) {
      ev.normPos = lastBlipPos + sepNorm;
    }
    lastBlipPos = ev.normPos;
  }
  var maxPos = 0;
  for (var m = 0; m < result.length; m++) {
    if (result[m].normPos > maxPos) maxPos = result[m].normPos;
  }
  if (maxPos > 1) {
    for (var p = 0; p < result.length; p++) {
      result[p].normPos = result[p].normPos / maxPos;
    }
  }
  return result;
}

function spreadClusters(events, duration) {
  var result = [];
  for (var i = 0; i < events.length; i++) {
    var copy = {};
    for (var k in events[i]) {
      if (events[i].hasOwnProperty(k)) copy[k] = events[i][k];
    }
    result.push(copy);
  }
  var lastBlipTime = -Infinity;
  var spreadOffset = 0;
  for (var j = 0; j < result.length; j++) {
    var ev = result[j];
    if (ev.type !== "blip") { spreadOffset = 0; continue; }
    var t = ev.normPos * duration;
    var gap = t - lastBlipTime;
    if (gap < CLUSTER_WINDOW) {
      spreadOffset += SPREAD_INCREMENT;
      ev.normPos = (t + spreadOffset) / duration;
    } else {
      spreadOffset = 0;
    }
    lastBlipTime = ev.normPos * duration;
  }
  return result;
}

function analyzeDensity(events, duration) {
  var blips = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].type === "blip") blips.push(events[i]);
  }
  var clusters = [];
  var k = 0;
  while (k < blips.length) {
    var j = k + 1;
    while (j < blips.length && (blips[j].normPos - blips[k].normPos) * duration < CLUSTER_WINDOW * 2) j++;
    if (j - k >= 3) {
      clusters.push({
        normPos: blips[k].normPos,
        count: j - k,
        axisValue: +(blips[k].normPos * 5).toFixed(1)
      });
    }
    k = j;
  }
  return clusters;
}

function showDensityNotice(clusters, axis) {
  var notice = DOM["density-notice"];
  if (clusters.length === 0) {
    notice.setAttribute("hidden", "");
    return;
  }
  var axisWord = axis === "x" ? "Implementation" : axis === "y" ? "Conformance" : "combined score";
  notice.removeAttribute("hidden");
  var parts = [];
  for (var i = 0; i < clusters.length; i++) {
    parts.push(clusters[i].count + " agencies near " + axisWord + " " + clusters[i].axisValue);
  }
  notice.textContent = "Dense regions: " + parts.join("; ") + ". Blips spread for clarity.";
}

function scheduleDensityAnnouncements(clusters, duration, startTime) {
  // Option A: no speech DURING the sweep (it would mask the tones).
  // Cluster information is conveyed in the pre-scan lead-in and the
  // visible #density-notice instead. Intentionally a no-op.
  return;
}


function updateScanDatasetDropdown() {
  var select = DOM["scan-dataset"];
  if (!select) return;

  // Preserve the user's current selection if possible
  var previousValue = select.value;

  // Clear existing options
  select.innerHTML = "";

  // Always add the "All selected years" option
  var allOpt = document.createElement("option");
  allOpt.value = "both";
  allOpt.textContent = "All selected years";
  select.appendChild(allOpt);

  // Add one option per currently-selected year
  var activeYears = getActiveYears();
  for (var i = 0; i < activeYears.length; i++) {
    var yr = activeYears[i];
    var opt = document.createElement("option");
    opt.value = yr;
    opt.textContent = yr + " only";
    select.appendChild(opt);
  }

  // Restore the previous selection if it's still valid; otherwise default to "both"
  var validValues = ["both"].concat(activeYears);
  if (validValues.indexOf(previousValue) !== -1) {
    select.value = previousValue;
  } else {
    select.value = "both";
  }
}

function getScanYears() {
  var activeYears = getActiveYears();
  var dataset = DOM["scan-dataset"].value;

  // If the dataset value matches an active year, return just that year.
  // Otherwise (including "both" or any stale value), return all active years.
  if (activeYears.indexOf(dataset) !== -1) {
    return [dataset];
  }
  return activeYears;
}

function buildScanEvents() {
  var axis = DOM["scan-axis"].value;
  var style = DOM["blip-style"].value;
  var mStyle = DOM["grid-marker-style"].value;
  var events = [];
  var scanYears = getScanYears();

  for (var i = 0; i < DATA.length; i++) {
    var d = DATA[i];
    if (!d.visible) continue;
    for (var y = 0; y < scanYears.length; y++) {
      var year = scanYears[y];
      var sc = d.scores[year];
      if (!sc) continue;
      var conf = sc.conformance;
      var impl = sc.implementation;
      var normPos;
      if (axis === "x") normPos = impl / 5;
      else if (axis === "y") normPos = conf / 5;
      else normPos = (impl + conf) / 10;
      events.push({
        type: "blip",
        normPos: normPos,
        conf: conf,
        impl: impl,
        label: d.label,
        year: year,
        style: style
      });
    }
  }

  if (DOM["grid-markers-on"].checked) {
    var gridValues = [1, 2, 3, 4, 5];
    for (var g = 0; g < gridValues.length; g++) {
      var v = gridValues[g];
      if (axis === "x") {
        events.push({ type: "gridmark", normPos: v / 5, axisValue: v, axisLabel: "Implementation", mStyle: mStyle });
      } else if (axis === "y") {
        events.push({ type: "gridmark", normPos: v / 5, axisValue: v, axisLabel: "Conformance", mStyle: mStyle });
      } else {
        events.push({ type: "gridmark", normPos: v / 5, axisValue: v, axisLabel: "Implementation", mStyle: mStyle });
        events.push({ type: "gridmark", normPos: v / 5 + 0.015, axisValue: v, axisLabel: "Conformance", mStyle: mStyle });
      }
    }
  }

  if (showGovAverage) {
    for (var yy = 0; yy < scanYears.length; yy++) {
      var yr = scanYears[yy];
      var avgData = GW_AVERAGES[yr];
      if (!avgData) continue;
      var cConf = avgData.conformance;
      var cImpl = avgData.implementation;
      var np;
      if (axis === "x") np = cImpl / 5;
      else if (axis === "y") np = cConf / 5;
      else np = (cImpl + cConf) / 10;
      events.push({ type: "govavg", normPos: np, conf: cConf, impl: cImpl, year: yr });
    }
  }

  events.sort(function (a, b) { return a.normPos - b.normPos; });
  return events;
}

function announceScanLeadIn(scanYears, clusters, axis) {
  // Brief lead-in: tells AT users each year has its own tone, without reading every timbre aloud (which ran long and
  // bled into the tones).
  announceScan("Scan starting. Distinct tones by year; see Sound panel navigation panel.");
}

function startScan(overrideDuration) {
  if (!sonificationOn) { announce("Please enable sound first."); return; }
  stopScan();
  var ctx = getAudioCtx();
  if (!ctx) { announce("Sound is not available."); return; }
  var speedKey = DOM["scan-speed"].value;
  var axis = DOM["scan-axis"].value;
  scanDuration = overrideDuration || SPEED_MAP[speedKey];
  var scanYears = getScanYears();

  var rawEvents = buildScanEvents();
  var blipCount0 = 0;
  for (var i = 0; i < rawEvents.length; i++) {
    if (rawEvents[i].type === "blip") blipCount0++;
  }
  if (blipCount0 === 0) {
    announce("No visible data to scan.");
    return;
  }

  // Refresh the text description so it reflects the current agency selection
  // each time a scan is run.
  generateChartDescription();

  showScanWatchHint();

  var clusters = analyzeDensity(rawEvents, scanDuration);
  showDensityNotice(clusters, axis);
  announceScanLeadIn(scanYears, clusters, axis);   // now includes cluster info, fired before tones
  var spread = spreadClusters(rawEvents, scanDuration);
  var events = separateTies(spread, scanDuration);

  scanScheduled = events;
  scanStartTime = ctx.currentTime + 3.0;  // 3-second lead-in before first tone
  scanPaused = false;
  scanPauseOffset = 0;
  scanRunning = true;
  isSummaryScan = !!overrideDuration;
lastScanSnapshot = { events: events.slice(), axis: axis, duration: scanDuration, clusters: clusters };
  for (var j = 0; j < events.length; j++) {
    var ev = events[j];
    var atTime = scanStartTime + ev.normPos * scanDuration;
    if (ev.type === "blip") playBlip(ev.conf, ev.impl, ev.year, ev.style, atTime);
    else if (ev.type === "govavg") playAvgChime(ev.conf, ev.impl, ev.year, atTime);
    else playGridMarker(ev.axisValue, ev.axisLabel, ev.mStyle, atTime);
  }
  scheduleDensityAnnouncements(clusters, scanDuration, scanStartTime);

  DOM["scan-start-btn"].disabled = true;
  DOM["scan-stop-btn"].disabled = false;
  DOM["scan-pause-btn"].disabled = false;
  DOM["scan-replay-btn"].disabled = true;
  DOM["scan-pause-btn"].textContent = "Pause";

  var blipCount = 0, markCount = 0;
  for (var m = 0; m < events.length; m++) {
    if (events[m].type === "blip") blipCount++;
    else if (events[m].type === "gridmark") markCount++;
  }
  var axisLabel = axis === "x" ? "left to right" : axis === "y" ? "bottom to top" : "diagonally";
  // Keep the spoken start cue SHORT so it doesn't bleed into the tones.
  // Full detail (year-to-tone mapping, clusters) is already spoken in the
  // lead-in; point counts / progress live in the visual #scan-progress-text.
     lastProgressUpdate = 0;
  animateScanLine();
}

function startSummaryScan() {
  if (!sonificationOn) { announce("Please enable sound first."); return; }
  var duration = calmMode ? 2.5 : 1.5;
  announce("Summary sweep - " + duration + " second gestalt pass.");
  startScan(duration);
}

function stopScan() {
  scanRunning = false;
  scanPaused = false;
  isSummaryScan = false;
    if (scanRAF) {
    cancelAnimationFrame(scanRAF);
    scanRAF = null;
  }
  if (scanTimeout) {
    clearTimeout(scanTimeout);
    scanTimeout = null;
  }
  hideScanLine();
  hideGridValueIndicator();
  if (DOM["scan-start-btn"]) DOM["scan-start-btn"].disabled = false;
  if (DOM["scan-stop-btn"]) DOM["scan-stop-btn"].disabled = true;
  if (DOM["scan-pause-btn"]) {
    DOM["scan-pause-btn"].disabled = true;
    DOM["scan-pause-btn"].textContent = "Pause";
  }
  if (DOM["scan-replay-btn"]) DOM["scan-replay-btn"].disabled = !lastScanSnapshot;
  if (DOM["scan-progress-text"]) DOM["scan-progress-text"].textContent = "";
  if (DOM["sr-scan"]) DOM["sr-scan"].textContent = "";
      hideScanWatchHint();
}

function pauseScan() {
  if (!scanRunning) return;
  var ctx = getAudioCtx();
  if (!ctx) { announce("Sound is not available."); return; }
  if (!scanPaused) {
    scanPauseOffset = ctx.currentTime - scanStartTime;
    scanPaused = true;
    if (scanRAF) {
      cancelAnimationFrame(scanRAF);
      scanRAF = null;
    }
        DOM["scan-pause-btn"].textContent = "Resume";
    announce("Scan paused.");
  } else {
    var remaining = [];
    for (var i = 0; i < scanScheduled.length; i++) {
      if (scanScheduled[i].normPos * scanDuration > scanPauseOffset + 0.05) {
        remaining.push(scanScheduled[i]);
      }
    }
    scanStartTime = ctx.currentTime - scanPauseOffset;
    scanPaused = false;
    for (var j = 0; j < remaining.length; j++) {
      var ev = remaining[j];
      var atTime = scanStartTime + ev.normPos * scanDuration;
      if (ev.type === "blip") playBlip(ev.conf, ev.impl, ev.year, ev.style, atTime);
      else if (ev.type === "govavg") playAvgChime(ev.conf, ev.impl, ev.year, atTime);
      else playGridMarker(ev.axisValue, ev.axisLabel, ev.mStyle, atTime);
    }
        DOM["scan-pause-btn"].textContent = "Pause";
    announce("Scan resumed.");
  }
}

function replayScan() {
  if (!lastScanSnapshot) { announce("No previous scan to replay."); return; }
  if (!sonificationOn) { announce("Please enable sound first."); return; }
  stopScan();
  var ctx = getAudioCtx();
  if (!ctx) { announce("Sound is not available."); return; }
  var replayWindow = calmMode ? 8 : 5;
  var events = lastScanSnapshot.events;
  var duration = lastScanSnapshot.duration;
  var cutoffNorm = Math.max(0, (duration - replayWindow) / duration);
  var replayEvts = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].normPos >= cutoffNorm) replayEvts.push(events[i]);
  }
  if (replayEvts.length === 0) { announce("No events in replay window."); return; }
  var minPos = replayEvts[0].normPos;
  var span = 1 - minPos;
  var replayDur = span * duration;
  var startT = ctx.currentTime + 2.0;  // 2-second lead-in before first tone
  for (var j = 0; j < replayEvts.length; j++) {
    var ev = replayEvts[j];
    var atTime = startT + ((ev.normPos - minPos) / span) * replayDur;
    if (ev.type === "blip") playBlip(ev.conf, ev.impl, ev.year, ev.style, atTime);
    else if (ev.type === "govavg") playAvgChime(ev.conf, ev.impl, ev.year, atTime);
    else playGridMarker(ev.axisValue, ev.axisLabel, ev.mStyle, atTime);
  }
  scanScheduled = replayEvts;
  scanStartTime = startT;
  scanDuration = replayDur;
  scanRunning = true;
  scanPaused = false;
  DOM["scan-start-btn"].disabled = true;
  DOM["scan-stop-btn"].disabled = false;
  DOM["scan-replay-btn"].disabled = true;
  var replayBlips = 0;
  for (var k = 0; k < replayEvts.length; k++) {
    if (replayEvts[k].type === "blip") replayBlips++;
  }
  announce("Replaying last " + replayWindow + " seconds - " + replayBlips + " data points.");
  lastProgressUpdate = 0;
  animateScanLine();
}

function animateScanLine() {
  if (!scanRunning || scanPaused) return;
  var ctx = getAudioCtx();
  if (!ctx) { scanRunning = false; return; }
  var elapsed = ctx.currentTime - scanStartTime;
  var frac = Math.min(Math.max(elapsed / scanDuration, 0), 1);
  var axis = DOM["scan-axis"].value;
  var scanLine = DOM["scan-line"];
  scanLine.classList.add("active");

  // Reduced-motion: snap the scan line to discrete steps (no continuous sweep).
  // Rounds the fraction to the nearest 1/5 (the integer grid lines) so the
  // line "jumps" between gridlines rather than gliding across.
  if (calmMode) {
    frac = Math.round(frac * 5) / 5;
  }
  if (axis === "x") {
    var x = scaleX(frac * 5);
    scanLine.setAttribute("x1", x);
    scanLine.setAttribute("y1", MARGIN_TOP);
    scanLine.setAttribute("x2", x);
    scanLine.setAttribute("y2", MARGIN_TOP + PLOT_H);
  } else if (axis === "y") {
    var y = scaleY(frac * 5);
    scanLine.setAttribute("x1", MARGIN_LEFT);
    scanLine.setAttribute("y1", y);
    scanLine.setAttribute("x2", MARGIN_LEFT + PLOT_W);
    scanLine.setAttribute("y2", y);
  } else {
    // Match the audio position and keep both endpoints inside the plot.
    var scoreSum = frac * 10;
    var x1 = Math.max(0, scoreSum - 5);
    var x2 = Math.min(5, scoreSum);
    scanLine.setAttribute("x1", scaleX(x1));
    scanLine.setAttribute("y1", scaleY(scoreSum - x1));
    scanLine.setAttribute("x2", scaleX(x2));
    scanLine.setAttribute("y2", scaleY(scoreSum - x2));
  }

  var nowPerf = performance.now();
  if (nowPerf - lastProgressUpdate > 1000 || frac >= 1) {
    lastProgressUpdate = nowPerf;
    var pct = Math.round(frac * 100);
    var blipTotal = 0;
    var passed = 0;
    for (var i = 0; i < scanScheduled.length; i++) {
      if (scanScheduled[i].type !== "blip") continue;
      blipTotal++;
      if (scanScheduled[i].normPos <= frac + (0.05 / scanDuration)) passed++;
    }
    var progressText = pct + "% - " + passed + " of " + blipTotal + " points passed";
    if (DOM["scan-progress-text"]) DOM["scan-progress-text"].textContent = progressText;
  }

  if (frac >= 1) {
    hideScanLine();
    hideGridValueIndicator();
    scanRunning = false;
    DOM["scan-start-btn"].disabled = false;
    DOM["scan-stop-btn"].disabled = true;
    DOM["scan-pause-btn"].disabled = true;
    DOM["scan-replay-btn"].disabled = false;
    var totalBlips = 0;
    for (var j = 0; j < scanScheduled.length; j++) {
      if (scanScheduled[j].type === "blip") totalBlips++;
    }
           if (DOM["scan-progress-text"]) DOM["scan-progress-text"].textContent = "Complete - " + totalBlips + " data points scanned.";
var clusterRecap = (lastScanSnapshot && lastScanSnapshot.clusters && lastScanSnapshot.clusters.length)
  ? " " + lastScanSnapshot.clusters.length + " dense region" +
    (lastScanSnapshot.clusters.length === 1 ? "" : "s") + " detected."
  : "";
announce("Scan complete. " + totalBlips + " data points scanned." + clusterRecap);
    if (DOM["sr-scan"]) DOM["sr-scan"].textContent = "";
    hideScanWatchHint();
    return;
  }
      if (calmMode) {
    scanRAF = null;
    scanTimeout = setTimeout(function () {
      if (scanRunning && !scanPaused) {
        scanRAF = requestAnimationFrame(animateScanLine);
      }
    }, 250);
  } else {
    scanRAF = requestAnimationFrame(animateScanLine);
  }
}

function hideScanLine() {
  DOM["scan-line"].classList.remove("active");
}

/* --------------------------------------------------------------------------
   QUADRANTS
   -------------------------------------------------------------------------- */
function buildQuadrantOverlay() {
  var g = DOM["quadrants"];
  g.innerHTML = "";
  for (var i = 0; i < QUADRANTS.length; i++) {
    var q = QUADRANTS[i];
    var x = scaleX(q.implMin);
    var y = scaleY(q.confMax);
    var w = scaleX(q.implMax) - scaleX(q.implMin);
    var h = scaleY(q.confMin) - scaleY(q.confMax);
    g.appendChild(elSVG("rect", {
      x: x, y: y, width: w, height: h,
      fill: q.color, "class": "quadrant-fill"
    }));
    var lx = scaleX(q.textX);
    var ly = scaleY(q.textY);
    var tt = elSVG("text", {
      "class": "quadrant-label",
      x: lx, y: ly,
      "dominant-baseline": "hanging"
    });
    tt.textContent = q.label;
    g.appendChild(tt);
    var words = q.name.split(" ");
    var mid = Math.ceil(words.length / 2);
    var line1 = words.slice(0, mid).join(" ");
    var line2 = words.slice(mid).join(" ");
    var t1 = elSVG("text", {
      "class": "quadrant-sublabel",
      x: lx, y: ly + 14,
      "dominant-baseline": "hanging"
    });
    t1.textContent = line1;
    g.appendChild(t1);
    var t2 = elSVG("text", {
      "class": "quadrant-sublabel",
      x: lx, y: ly + 26,
      "dominant-baseline": "hanging"
    });
    t2.textContent = line2;
    g.appendChild(t2);
  }
  g.appendChild(elSVG("line", {
    "class": "quadrant-divider",
    x1: scaleX(2.5), y1: scaleY(0),
    x2: scaleX(2.5), y2: scaleY(5)
  }));
  g.appendChild(elSVG("line", {
    "class": "quadrant-divider",
    x1: scaleX(0), y1: scaleY(2.5),
    x2: scaleX(5), y2: scaleY(2.5)
  }));
}

function toggleQuadrants(checked) {
  quadrantsVisible = checked;
  DOM["quadrants"].setAttribute("visibility", quadrantsVisible ? "visible" : "hidden");
  updateAllPointLabels();
  announce(quadrantsVisible ? "Quadrant overlay shown." : "Quadrant overlay hidden.");
  scheduleDescriptionUpdate();
}

/* --------------------------------------------------------------------------
   AXES
   -------------------------------------------------------------------------- */
function drawAxes() {
  var grid = DOM["grid"];
  var axes = DOM["axes"];
  var ticks = [0, 1, 2, 3, 4, 5];
  for (var i = 0; i < ticks.length; i++) {
    var t = ticks[i];
    grid.appendChild(elSVG("line", {
      "class": "grid-line",
      x1: scaleX(t), y1: MARGIN_TOP,
      x2: scaleX(t), y2: MARGIN_TOP + PLOT_H
    }));
    grid.appendChild(elSVG("line", {
      "class": "grid-line",
      x1: MARGIN_LEFT, y1: scaleY(t),
      x2: MARGIN_LEFT + PLOT_W, y2: scaleY(t)
    }));
    var xt = elSVG("text", {
      "class": "tick-label",
      x: scaleX(t), y: MARGIN_TOP + PLOT_H + 18,
      "text-anchor": "middle"
    });
    xt.textContent = t;
    axes.appendChild(xt);
    var yt = elSVG("text", {
      "class": "tick-label",
      x: MARGIN_LEFT - 10, y: scaleY(t) + 4,
      "text-anchor": "end"
    });
    yt.textContent = t;
    axes.appendChild(yt);
  }
  axes.appendChild(elSVG("line", {
    "class": "axis-line",
    x1: MARGIN_LEFT, y1: MARGIN_TOP + PLOT_H,
    x2: MARGIN_LEFT + PLOT_W, y2: MARGIN_TOP + PLOT_H
  }));
  axes.appendChild(elSVG("line", {
    "class": "axis-line",
    x1: MARGIN_LEFT, y1: MARGIN_TOP,
    x2: MARGIN_LEFT, y2: MARGIN_TOP + PLOT_H
  }));
  var xL = elSVG("text", {
    "class": "axis-label",
    x: MARGIN_LEFT + PLOT_W / 2, y: SVG_H - 10,
    "text-anchor": "middle"
  });
  xL.textContent = "Accessibility Implementation";
  axes.appendChild(xL);
  var yL = elSVG("text", {
    "class": "axis-label",
    "text-anchor": "middle",
    transform: "translate(16," + (MARGIN_TOP + PLOT_H / 2) + ") rotate(-90)"
  });
  yL.textContent = "Accessibility Conformance";
  axes.appendChild(yL);
}

/* --------------------------------------------------------------------------
   CHART STATUS AND DESCRIPTION
   -------------------------------------------------------------------------- */
function updateChartStatus() {
  if (!DATA.length) return;
  var total = DATA.length;
  var visible = 0;
  for (var i = 0; i < DATA.length; i++) {
    if (DATA[i].visible) visible++;
  }
  var years = getActiveYears();
  var yearLabels = [];
  for (var y = 0; y < years.length; y++) {
    yearLabels.push(years[y]);
  }
  var yearsStr = yearLabels.join(" and ");
  DOM["chart-status"].textContent = "Showing " + visible + " of " + total + " agencies - " + yearsStr + " displayed.";
  DOM["selected-count"].textContent = visible + " of " + total + " selected";
}

function scheduleDescriptionUpdate() {
  clearTimeout(descUpdateTimer);
  descUpdateTimer = setTimeout(generateChartDescription, 300);
}

function computeYearStats(visible, yr) {
  var confVals = [];
  var implVals = [];
  for (var i = 0; i < visible.length; i++) {
    var sc = visible[i].scores[yr];
    if (!sc) continue;
    confVals.push(sc.conformance);
    implVals.push(sc.implementation);
  }
  if (!confVals.length) return null;
  return {
    minC: Math.min.apply(null, confVals),
    maxC: Math.max.apply(null, confVals),
    avgC: avgOf(confVals),
    minI: Math.min.apply(null, implVals),
    maxI: Math.max.apply(null, implVals),
    avgI: avgOf(implVals),
    count: confVals.length
  };
}

function computeQuadrantCounts(visible, yr) {
  var counts = { qI: 0, qII: 0, qIII: 0, qIV: 0 };
  for (var i = 0; i < visible.length; i++) {
    var sc = visible[i].scores[yr];
    if (!sc) continue;
    var q = getQuadrant(sc.conformance, sc.implementation);
    if (q) counts[q.id] = (counts[q.id] || 0) + 1;
  }
  return counts;
}

function generateChartDescription() {
  if (!DATA.length) return;
  var visible = [];
  for (var i = 0; i < DATA.length; i++) {
    if (DATA[i].visible) visible.push(DATA[i]);
  }
  var n = visible.length;
  var total = DATA.length;
  var activeYears = getActiveYears();
  var twoYears = activeYears.length === 2;

  if (n === 0) {
    var msg = "No agencies are currently selected for display.";
    updateDescOutput(msg, "<p>" + msg + "</p>");
    return;
  }

  if (twoYears) describeMultiYear(visible, n, total, activeYears);
  else describeSingleYear(visible, n, total, activeYears[0]);
}

function describeMultiYear(visible, n, total, activeYears) {
  var yrA = activeYears[0];
  var yrB = activeYears[1];
  var statsA = computeYearStats(visible, yrA);
  var statsB = computeYearStats(visible, yrB);
  var qCountsB = computeQuadrantCounts(visible, yrB);

  var compared = [];
  for (var i = 0; i < visible.length; i++) {
    if (visible[i].scores[yrA] && visible[i].scores[yrB]) compared.push(visible[i]);
  }
  var confImproved = 0, confDeclined = 0;
  var implImproved = 0, implDeclined = 0;
  for (var c = 0; c < compared.length; c++) {
    var scA = compared[c].scores[yrA];
    var scB = compared[c].scores[yrB];
    if (scB.conformance > scA.conformance) confImproved++;
    else if (scB.conformance < scA.conformance) confDeclined++;
    if (scB.implementation > scA.implementation) implImproved++;
    else if (scB.implementation < scA.implementation) implDeclined++;
  }
  var confSame = compared.length - confImproved - confDeclined;

  var trends = [];
  if (statsA && statsB) {
    var avgConfDelta = statsB.avgC - statsA.avgC;
    var avgImplDelta = statsB.avgI - statsA.avgI;
    if (avgConfDelta > 0.05) trends.push("Conformance improved on average by " + fmt(avgConfDelta) + " points from " + yrA + " to " + yrB + ".");
    else if (avgConfDelta < -0.05) trends.push("Conformance declined on average by " + fmt(Math.abs(avgConfDelta)) + " points from " + yrA + " to " + yrB + ".");
    else trends.push("Conformance remained largely stable between " + yrA + " and " + yrB + " (average change: " + fmt(avgConfDelta) + ").");
    if (avgImplDelta > 0.05) trends.push("Implementation improved on average by " + fmt(avgImplDelta) + " points from " + yrA + " to " + yrB + ".");
    else if (avgImplDelta < -0.05) trends.push("Implementation declined on average by " + fmt(Math.abs(avgImplDelta)) + " points from " + yrA + " to " + yrB + ".");
  }
  if (showGovAverage) {
    var avgA = GW_AVERAGES[yrA];
    var avgB = GW_AVERAGES[yrB];
    if (avgA) trends.push(yrA + " governmentwide average: Conformance " + fmt(avgA.conformance) + ", Implementation " + fmt(avgA.implementation) + ".");
    if (avgB) trends.push(yrB + " governmentwide average: Conformance " + fmt(avgB.conformance) + ", Implementation " + fmt(avgB.implementation) + ".");
  }

  var highBothB = [];
  for (var h = 0; h < visible.length; h++) {
    var sb = visible[h].scores[yrB];
    if (sb && sb.conformance >= 3.5 && sb.implementation >= 3.5) highBothB.push(visible[h]);
  }
  if (highBothB.length) {
    var highLabels = [];
    for (var hh = 0; hh < highBothB.length; hh++) highLabels.push(highBothB[hh].label);
    trends.push(highBothB.length + " " + (highBothB.length === 1 ? "agency" : "agencies") + " score above 3.5 in both dimensions in " + yrB + ": " + highLabels.join(", ") + ".");
  }

  var atZero = [];
  for (var z = 0; z < visible.length; z++) {
    var sz = visible[z].scores[yrB];
    if (sz && sz.conformance === 0) atZero.push(visible[z]);
  }
  if (atZero.length) {
    var zeroLabels = [];
    for (var zz = 0; zz < atZero.length; zz++) zeroLabels.push(atZero[zz].label);
    trends.push(atZero.length + " " + (atZero.length === 1 ? "agency" : "agencies") + " still score 0 on Conformance in " + yrB + ": " + zeroLabels.join(", ") + ".");
  }

  var sortedConf = [];
  for (var sc0 = 0; sc0 < visible.length; sc0++) {
    if (visible[sc0].scores[yrB]) sortedConf.push(visible[sc0]);
  }
  sortedConf.sort(function (a, b) { return b.scores[yrB].conformance - a.scores[yrB].conformance; });
  var topConf = sortedConf.slice(0, 3);
  var botConf = sortedConf.slice(-3).reverse();

  var improvedList = [];
  for (var mi = 0; mi < visible.length; mi++) {
    if (visible[mi].scores[yrA] && visible[mi].scores[yrB]) improvedList.push(visible[mi]);
  }
  improvedList.sort(function (a, b) {
    return (b.scores[yrB].conformance - b.scores[yrA].conformance) - (a.scores[yrB].conformance - a.scores[yrA].conformance);
  });
  var mostImproved = [];
  for (var mi2 = 0; mi2 < Math.min(3, improvedList.length); mi2++) {
    if (improvedList[mi2].scores[yrB].conformance > improvedList[mi2].scores[yrA].conformance) {
      mostImproved.push(improvedList[mi2]);
    }
  }

  var yrsLabel = yrA + " to " + yrB;

  var statsAhtml = "";
  if (statsA) {
    statsAhtml = "<h4>Score ranges and averages - " + escapeHTML(yrA) + "</h4><ul>" +
      "<li>Conformance: " + fmt(statsA.minC) + " to " + fmt(statsA.maxC) + ", avg <strong>" + fmt(statsA.avgC) + "</strong></li>" +
      "<li>Implementation: " + fmt(statsA.minI) + " to " + fmt(statsA.maxI) + ", avg <strong>" + fmt(statsA.avgI) + "</strong></li></ul>";
  }
  var statsBhtml = "";
  if (statsB) {
    statsBhtml = "<h4>Score ranges and averages - " + escapeHTML(yrB) + "</h4><ul>" +
      "<li>Conformance: " + fmt(statsB.minC) + " to " + fmt(statsB.maxC) + ", avg <strong>" + fmt(statsB.avgC) + "</strong></li>" +
      "<li>Implementation: " + fmt(statsB.minI) + " to " + fmt(statsB.maxI) + ", avg <strong>" + fmt(statsB.avgI) + "</strong></li></ul>";
  }

  var improvedHtml = "";
  if (mostImproved.length) {
    improvedHtml = "<h4>Most improved Conformance</h4><ul>";
    for (var im = 0; im < mostImproved.length; im++) {
      var d = mostImproved[im];
      var cd = +(d.scores[yrB].conformance - d.scores[yrA].conformance).toFixed(2);
      improvedHtml += "<li>" + escapeHTML(d.label) + ": +" + fmt(cd) + " (" + fmt(d.scores[yrA].conformance) + " to " + fmt(d.scores[yrB].conformance) + ")</li>";
    }
    improvedHtml += "</ul>";
  }

  var topHtml = "<h4>Top performers - " + escapeHTML(yrB) + " Conformance</h4><ul>";
  for (var tc = 0; tc < topConf.length; tc++) {
    topHtml += "<li>" + escapeHTML(topConf[tc].label) + ": " + fmt(topConf[tc].scores[yrB].conformance) + "</li>";
  }
  topHtml += "</ul>";

  var botHtml = "<h4>Lowest performers - " + escapeHTML(yrB) + " Conformance</h4><ul>";
  for (var bc = 0; bc < botConf.length; bc++) {
    botHtml += "<li>" + escapeHTML(botConf[bc].label) + ": " + fmt(botConf[bc].scores[yrB].conformance) + "</li>";
  }
  botHtml += "</ul>";

  var trendsHtml = "";
  if (trends.length) {
    trendsHtml = "<h4>Trend observations</h4><ul>";
    for (var tr = 0; tr < trends.length; tr++) {
      trendsHtml += "<li>" + escapeHTML(trends[tr]) + "</li>";
    }
    trendsHtml += "</ul>";
  }

  var histParts = [];
  for (var hp = 0; hp < Math.min(5, visible.length); hp++) {
    var dHist = visible[hp];
    var yearScores = [];
    for (var fy = 0; fy < FISCAL_YEARS.length; fy++) {
      var fyName = FISCAL_YEARS[fy];
      if (dHist.scores[fyName]) {
        yearScores.push(fyName + ": C" + dHist.scores[fyName].conformance + "/I" + dHist.scores[fyName].implementation);
      }
    }
    histParts.push("<strong>" + escapeHTML(dHist.label) + ":</strong> " + yearScores.join(", "));
  }
  var histHtml = histParts.join("<br>");
  if (n > 5) histHtml += "<br><em>...and " + (n - 5) + " more agencies in the data table.</em>";

  var hiddenText = n < total ? " (" + (total - n) + " hidden)" : "";

  var html = "<h4>Overview</h4>" +
    "<p>Comparing <strong>" + escapeHTML(yrA) + "</strong> and <strong>" + escapeHTML(yrB) + "</strong> for <strong>" + n + "</strong> " + (n === 1 ? "agency" : "agencies") + hiddenText + ".</p>" +
    statsAhtml + statsBhtml +
    "<h4>Quadrant distribution (" + escapeHTML(yrB) + ")</h4><ul>" +
    "<li>Q I (Lower/Lower): " + (qCountsB.qI || 0) + "</li>" +
    "<li>Q II (Lower Impl, Higher Conf): " + (qCountsB.qII || 0) + "</li>" +
    "<li>Q III (Higher/Higher): " + (qCountsB.qIII || 0) + "</li>" +
    "<li>Q IV (Higher Impl, Lower Conf): " + (qCountsB.qIV || 0) + "</li></ul>" +
    "<h4>Year-over-year change (" + escapeHTML(yrsLabel) + ")</h4><ul>" +
    "<li>Conformance: " + confImproved + " improved, " + confDeclined + " declined, " + confSame + " unchanged</li>" +
    "<li>Implementation: " + implImproved + " improved, " + implDeclined + " declined</li></ul>" +
    improvedHtml + topHtml + botHtml + trendsHtml +
    "<h4>Historical scores (all years in data)</h4>" +
        "<p class=\"desc-hist\">" + histHtml + "</p>";

  var avgNote = "";
  if (showGovAverage) {
    var noteParts = [];
    var yrs = getActiveYears();
    for (var yn = 0; yn < yrs.length; yn++) {
      var ynr = yrs[yn];
      if (GW_AVERAGES[ynr]) {
        noteParts.push(ynr + " governmentwide average: Conformance " + GW_AVERAGES[ynr].conformance + ", Implementation " + GW_AVERAGES[ynr].implementation);
      }
    }
    if (noteParts.length) avgNote = noteParts.join(". ") + ".";
  }

  var plainText = "Comparing " + yrA + " and " + yrB + " for " + n + " agencies. ";
  if (statsA) plainText += yrA + " Conformance avg " + fmt(statsA.avgC) + ", Implementation avg " + fmt(statsA.avgI) + ". ";
  if (statsB) plainText += yrB + " Conformance avg " + fmt(statsB.avgC) + ", Implementation avg " + fmt(statsB.avgI) + ". ";
  plainText += avgNote + " " + trends.join(" ") + " See data table below for additional information.";
  updateDescOutput(plainText, html);
}

function describeSingleYear(visible, n, total, yr) {
  var st = computeYearStats(visible, yr);
  var qCounts = computeQuadrantCounts(visible, yr);
  if (!st) {
    updateDescOutput("No data available.", "<p>No data available.</p>");
    return;
  }
  var sortedList = [];
  for (var i = 0; i < visible.length; i++) {
    if (visible[i].scores[yr]) sortedList.push(visible[i]);
  }
  sortedList.sort(function (a, b) { return b.scores[yr].conformance - a.scores[yr].conformance; });
  var topConf = sortedList.slice(0, 3);
  var botConf = sortedList.slice(-3).reverse();

  var avgNote = "";
  if (showGovAverage && GW_AVERAGES[yr]) {
    avgNote = yr + " governmentwide average: Conformance " + GW_AVERAGES[yr].conformance + ", Implementation " + GW_AVERAGES[yr].implementation + ".";
  }

  var hiddenText = n < total ? " (" + (total - n) + " hidden)" : "";
  var gwText = "";
  if (showGovAverage && GW_AVERAGES[yr]) {
    gwText = " Governmentwide average: Conformance " + GW_AVERAGES[yr].conformance + ", Implementation " + GW_AVERAGES[yr].implementation + ".";
  }

  var topHtml = "<h4>Top performers - Conformance</h4><ul>";
  for (var tc = 0; tc < topConf.length; tc++) {
    topHtml += "<li>" + escapeHTML(topConf[tc].label) + ": " + fmt(topConf[tc].scores[yr].conformance) + "</li>";
  }
  topHtml += "</ul>";

  var botHtml = "<h4>Lowest performers - Conformance</h4><ul>";
  for (var bc = 0; bc < botConf.length; bc++) {
    botHtml += "<li>" + escapeHTML(botConf[bc].label) + ": " + fmt(botConf[bc].scores[yr].conformance) + "</li>";
  }
  botHtml += "</ul>";

  var html = "<h4>Overview - " + escapeHTML(yr) + "</h4>" +
    "<p>Showing <strong>" + n + "</strong> " + (n === 1 ? "agency" : "agencies") + " for <strong>" + escapeHTML(yr) + "</strong>" + hiddenText + "." + gwText + "</p>" +
    "<h4>Score ranges and averages</h4><ul>" +
    "<li>Conformance: " + fmt(st.minC) + " to " + fmt(st.maxC) + ", avg <strong>" + fmt(st.avgC) + "</strong></li>" +
    "<li>Implementation: " + fmt(st.minI) + " to " + fmt(st.maxI) + ", avg <strong>" + fmt(st.avgI) + "</strong></li></ul>" +
    "<h4>Quadrant distribution</h4><ul>" +
    "<li>Q I (Lower/Lower): " + (qCounts.qI || 0) + "</li>" +
    "<li>Q II (Lower Impl, Higher Conf): " + (qCounts.qII || 0) + "</li>" +
    "<li>Q III (Higher/Higher): " + (qCounts.qIII || 0) + "</li>" +
    "<li>Q IV (Higher Impl, Lower Conf): " + (qCounts.qIV || 0) + "</li></ul>" +
    topHtml + botHtml;

  var plainText = yr + ": " + n + " agencies. Conformance avg " + fmt(st.avgC) + ", range " + fmt(st.minC) + " to " + fmt(st.maxC) + ". Implementation avg " + fmt(st.avgI) + ", range " + fmt(st.minI) + " to " + fmt(st.maxI) + ". " + avgNote + " See data table below for additional information.";
  updateDescOutput(plainText, html);
}

function updateDescOutput(plainText, htmlContent) {
  var svgDesc = DOM["svg-desc"];
  if (svgDesc) svgDesc.textContent = plainText + " See data table below for additional information.";
  var panel = DOM["chart-desc-content"];
  if (panel) panel.innerHTML = htmlContent;
}

/* --------------------------------------------------------------------------
   SEARCH
   -------------------------------------------------------------------------- */
var searchDebounceTimer = null;
function handleSearch(value) {
  var v = value;
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(function () {
    currentSearchTerm = v.trim().toLowerCase();
    applySearch();
  }, 180);
}

function clearSearch() {
  clearTimeout(searchDebounceTimer);
  currentSearchTerm = "";
  var input = DOM["agency-search"];
  if (input) input.value = "";
  applySearch();
  if (input) input.focus();
}

function applySearch() {
  var term = currentSearchTerm;
  var rows = document.querySelectorAll("#table-body tr");
  var visCount = 0;
  var totalCount = 0;
  for (var i = 0; i < rows.length; i++) {
    var tr = rows[i];
    var label = tr.querySelector("label");
    if (!label) continue;
    totalCount++;
    var match = !term || label.textContent.toLowerCase().indexOf(term) !== -1;
    if (match) {
      tr.classList.remove("row-hidden");
      visCount++;
    } else {
      tr.classList.add("row-hidden");
    }
  }
  refreshDotVisibility();
  applyTabOrder(currentTabOrder);
  var sr = DOM["search-status"];
  if (term) sr.textContent = visCount + " of " + totalCount + " agencies match \"" + term + "\"";
  else sr.textContent = "";

  // Visible empty-state message when a search matches nothing
  var emptyEl = DOM["table-empty-state"];
  if (emptyEl) {
    if (term && visCount === 0) {
      emptyEl.textContent = "No agencies match \u201C" + term + "\u201D. Clear the search to see all agencies.";
      emptyEl.hidden = false;
    } else {
      emptyEl.textContent = "";
      emptyEl.hidden = true;
    }
  }
}

/* --------------------------------------------------------------------------
   TABLE
   -------------------------------------------------------------------------- */
function buildTable() {
  if (!DATA.length) return;
  buildTableHeader();
  currentRows = [];
  for (var i = 0; i < DATA.length; i++) {
    currentRows.push({
      label: DATA[i].label,
      scores: DATA[i].scores,
      visible: DATA[i].visible,
      originalIndex: i
    });
  }
  renderTableRows(currentRows);
  attachSortHandlers();
  updateChartStatus();
}

function buildTableHeader() {
  var thead = DOM["table-head"];
  var activeYears = getActiveYears();
  var yrA = activeYears[0];
  var yrB = activeYears.length > 1 ? activeYears[1] : null;

  // Helper: build a sortable header cell with a visually-hidden sort-status note.
  function sortableTh(col, type, labelText) {
    return "<th scope=\"col\" aria-sort=\"none\" tabindex=\"0\" data-col=\"" + col +
      "\" data-type=\"" + type + "\">" +
      escapeHTML(labelText) +
      "<span class=\"sr-only sort-status\"> , sortable column, not sorted</span>" +
      "</th>";
  }

  var html = "<tr>" +
    sortableTh("visible", "boolean", "Select to display") +
    sortableTh("label", "string", "Agency") +
    sortableTh("confA", "number", yrA + " Conformance") +
    sortableTh("implA", "number", yrA + " Implementation");
  if (yrB) {
    html +=
      sortableTh("confB", "number", yrB + " Conformance") +
      sortableTh("implB", "number", yrB + " Implementation") +
      sortableTh("confDelta", "number", "Conformance Change") +
      sortableTh("implDelta", "number", "Implementation Change");
  }
  html += "<th scope=\"col\">Historical scores (all years)</th></tr>";
  thead.innerHTML = html;
}

function renderTableRows(rows) {
  var tbody = DOM["table-body"];
  tbody.innerHTML = "";
  tableRowOrder = [];
  for (var i = 0; i < rows.length; i++) {
    tableRowOrder.push(rows[i].originalIndex);
  }
  var activeYears = getActiveYears();
  var yrA = activeYears[0];
  var yrB = activeYears.length > 1 ? activeYears[1] : null;

  for (var r = 0; r < rows.length; r++) {
    var d = rows[r];
    var idx = d.originalIndex;
    var tr = document.createElement("tr");
    var chkId = "chk-" + idx;
    var scA = DATA[idx].scores[yrA];
    var scB = yrB ? DATA[idx].scores[yrB] : null;
    if (!DATA[idx].visible) tr.classList.add("row-unchecked");
    if (currentSearchTerm && d.label.toLowerCase().indexOf(currentSearchTerm) === -1) tr.classList.add("row-hidden");
    var confDelta = (scA && scB) ? +(scB.conformance - scA.conformance).toFixed(2) : null;
    var implDelta = (scA && scB) ? +(scB.implementation - scA.implementation).toFixed(2) : null;

    var histParts = [];
    for (var fy = 0; fy < FISCAL_YEARS.length; fy++) {
      var fyName = FISCAL_YEARS[fy];
      if (DATA[idx].scores[fyName]) {
        histParts.push(fyName + ": C" + DATA[idx].scores[fyName].conformance + " / I" + DATA[idx].scores[fyName].implementation);
      }
    }
    var histScores = histParts.join(", ");

    var rowHtml = "<td class=\"chk-cell\">" +
  "<div class=\"usa-checkbox\">" +
    "<input class=\"usa-checkbox__input\" type=\"checkbox\" id=\"" + chkId + "\" aria-label=\"Show " + escapeHTML(d.label) + " on chart\"" + (DATA[idx].visible ? " checked" : "") + "/>" +
    "<label class=\"usa-checkbox__label\" for=\"" + chkId + "\"><span class=\"sr-only\">Show " + escapeHTML(d.label) + " on chart</span></label>" +
  "</div></td>" +
  "<th scope=\"row\">" + escapeHTML(d.label) + "</th>" +
  "<td>" + (scA ? scA.conformance : "-") + "</td>" +
  "<td>" + (scA ? scA.implementation : "-") + "</td>";
    if (yrB) {
      rowHtml += "<td>" + (scB ? scB.conformance : "-") + "</td>" +
        "<td>" + (scB ? scB.implementation : "-") + "</td>" +
        deltaCell(confDelta) + deltaCell(implDelta);
    }
        rowHtml += "<td class=\"hist-cell\">" + (escapeHTML(histScores) || "-") + "</td>";
    tr.innerHTML = rowHtml;

    (function (capturedIdx, capturedTr) {
      var chk = capturedTr.querySelector("input[type=checkbox]");
      chk.addEventListener("change", function () {
        DATA[capturedIdx].visible = this.checked;
        for (var cr = 0; cr < currentRows.length; cr++) {
          if (currentRows[cr].originalIndex === capturedIdx) {
            currentRows[cr].visible = this.checked;
            break;
          }
        }
        capturedTr.classList.toggle("row-unchecked", !this.checked);
        syncPointVisibility();
        announce(DATA[capturedIdx].label + " " + (this.checked ? "added to" : "removed from") + " chart.");
      });
    })(idx, tr);

    tbody.appendChild(tr);
  }
}

function deltaCell(val) {
  if (val === null) return "<td>-</td>";
  if (val > 0) return "<td class=\"delta-up\" aria-label=\"Increased by " + val + "\">+" + val + "</td>";
  if (val < 0) return "<td class=\"delta-down\" aria-label=\"Decreased by " + Math.abs(val) + "\">" + val + "</td>";
  return "<td class=\"delta-same\" aria-label=\"No change\">0</td>";
}

function attachSortHandlers() {
  var headers = document.querySelectorAll("#table-head th[aria-sort]");
  for (var i = 0; i < headers.length; i++) {
    (function (th) {
      th.addEventListener("click", function () { handleSort(th); });
      th.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleSort(th);
        }
      });
    })(headers[i]);
  }
}

function handleSort(th) {
  var col = th.dataset.col;
  var type = th.dataset.type;
  sortDir = (sortCol === col && sortDir === "ascending") ? "descending" : "ascending";
  sortCol = col;
    var headers = document.querySelectorAll("#table-head th[aria-sort]");
  for (var h = 0; h < headers.length; h++) {
    var isActive = (headers[h] === th);
    headers[h].setAttribute("aria-sort", isActive ? sortDir : "none");

    // Keep the visually-hidden status text in sync with the sort state.
    var statusSpan = headers[h].querySelector(".sort-status");
    if (statusSpan) {
      var stateText;
      if (!isActive) {
        stateText = "not sorted";
      } else if (sortDir === "ascending") {
        stateText = "sorted ascending";
      } else {
        stateText = "sorted descending";
      }
      statusSpan.textContent = " , sortable column, " + stateText;
    }
  }
  var activeYears = getActiveYears();
  var yrA = activeYears[0];
  var yrB = activeYears.length > 1 ? activeYears[1] : null;
  currentRows.sort(function (a, b) {
    var aVal, bVal;
    var da = DATA[a.originalIndex];
    var db = DATA[b.originalIndex];
    if (type === "boolean") {
      var av = da.visible;
      var bv = db.visible;
      if (av !== bv) {
        if (sortDir === "ascending") return bv ? 1 : -1;
        return av ? 1 : -1;
      }
      return a.label.localeCompare(b.label);
    }
    switch (col) {
      case "confA":
        aVal = da.scores[yrA] ? da.scores[yrA].conformance : -1;
        bVal = db.scores[yrA] ? db.scores[yrA].conformance : -1;
        break;
      case "implA":
        aVal = da.scores[yrA] ? da.scores[yrA].implementation : -1;
        bVal = db.scores[yrA] ? db.scores[yrA].implementation : -1;
        break;
      case "confB":
        aVal = (yrB && da.scores[yrB]) ? da.scores[yrB].conformance : -1;
        bVal = (yrB && db.scores[yrB]) ? db.scores[yrB].conformance : -1;
        break;
      case "implB":
        aVal = (yrB && da.scores[yrB]) ? da.scores[yrB].implementation : -1;
        bVal = (yrB && db.scores[yrB]) ? db.scores[yrB].implementation : -1;
        break;
      case "confDelta":
        aVal = (yrB && da.scores[yrA] && da.scores[yrB]) ? +(da.scores[yrB].conformance - da.scores[yrA].conformance).toFixed(2) : 0;
        bVal = (yrB && db.scores[yrA] && db.scores[yrB]) ? +(db.scores[yrB].conformance - db.scores[yrA].conformance).toFixed(2) : 0;
        break;
      case "implDelta":
        aVal = (yrB && da.scores[yrA] && da.scores[yrB]) ? +(da.scores[yrB].implementation - da.scores[yrA].implementation).toFixed(2) : 0;
        bVal = (yrB && db.scores[yrA] && db.scores[yrB]) ? +(db.scores[yrB].implementation - db.scores[yrA].implementation).toFixed(2) : 0;
        break;
      default:
        aVal = a.label;
        bVal = b.label;
    }
    var res = type === "number" ? aVal - bVal : String(aVal).localeCompare(String(bVal));
    return sortDir === "ascending" ? res : -res;
  });
  renderTableRows(currentRows);
  if (currentTabOrder === "table") applyTabOrder("table");
  announce("Table sorted by " + th.textContent.trim() + " in " + sortDir + " order.");
}

function selectAll() {
  for (var i = 0; i < DATA.length; i++) DATA[i].visible = true;
  for (var r = 0; r < currentRows.length; r++) currentRows[r].visible = true;
  var checks = document.querySelectorAll("#table-body input[type=checkbox]");
  for (var c = 0; c < checks.length; c++) checks[c].checked = true;
  var rows = document.querySelectorAll("#table-body tr");
  for (var tr = 0; tr < rows.length; tr++) rows[tr].classList.remove("row-unchecked");
  refreshDotVisibility();
  drawConnectors();
  updateChartStatus();
  scheduleDescriptionUpdate();
  announce("All agencies added to chart.");
}

function deselectAll() {
  for (var i = 0; i < DATA.length; i++) DATA[i].visible = false;
  for (var r = 0; r < currentRows.length; r++) currentRows[r].visible = false;
  var checks = document.querySelectorAll("#table-body input[type=checkbox]");
  for (var c = 0; c < checks.length; c++) checks[c].checked = false;
  var rows = document.querySelectorAll("#table-body tr");
  for (var tr = 0; tr < rows.length; tr++) rows[tr].classList.add("row-unchecked");
  refreshDotVisibility();
  drawConnectors();
  updateChartStatus();
  scheduleDescriptionUpdate();
  announce("All agencies removed from chart.");
}

/* --------------------------------------------------------------------------
   TOOL TAB SWITCHER
   -------------------------------------------------------------------------- */
function switchTool(which) {
  // Map each tool to its tab button and panel wrapper
var map = {
  desc:  { btn: "tab-desc-btn",  panel: "tool-panel-desc"  },
  table: { btn: "tab-table-btn", panel: "tool-panel-table" },
  sound: { btn: "tab-sound-btn", panel: "tool-panel-sound" },
  scan:  { btn: "tab-scan-btn",  panel: "tool-panel-scan"  }
};
  if (!map[which]) return;

  // Clicking the already-open tool closes it (clean chart view)
  var closing = (currentTool === which);

  // 1. Hide all panels and un-press all tabs
  for (var key in map) {
    if (!map.hasOwnProperty(key)) continue;
    var panelEl = document.getElementById(map[key].panel);
    var btnEl = document.getElementById(map[key].btn);
    if (panelEl) panelEl.hidden = true;
    if (btnEl) btnEl.setAttribute("aria-pressed", "false");
  }

  if (closing) {
    // Just closed the active tool — nothing open now
    currentTool = null;
    // If we closed the scan tab, stop any running scan
    if (which === "scan") stopScan();
    // 1.4.2: closing the Sound tab turns sound OFF (user-controllable mute).
    if (which === "sound") {
      disableSound();
      announce("Sound navigation closed and disabled. Chart view only.");
    } else {
      announce("Closed. Chart view only.");
    }
    return;
  }

  // 2. Special handling BEFORE showing the chosen panel
  if (which === "sound") {
    // Selecting the Sound tab enables sound (user gesture = OK to init audio)
    if (!sonificationOn) {
      enableSound();           // see Edit 4 — returns false if audio unavailable
      if (!sonificationOn) {
        // Audio couldn't initialize; don't open the panel, revert
        return;
      }
    }
  }

  if (which === "scan") {
    // Scan requires sound to be on
    if (!sonificationOn) {
      announce("Enable Sound navigation first, then open Sonic scan.");
      return;
    }
  }

  // 3. Switching AWAY from scan should stop a running scan
  if (currentTool === "scan" && which !== "scan") {
    stopScan();
  }

  // 4. Show the chosen panel and press its tab
  var showPanel = document.getElementById(map[which].panel);
  var showBtn = document.getElementById(map[which].btn);
  if (showPanel) showPanel.hidden = false;
  if (showBtn) showBtn.setAttribute("aria-pressed", "true");
  currentTool = which;

  // 5. Move focus into the panel for keyboard users, and announce
  var labels = { desc: "Chart description", table: "Data table", sound: "Sound navigation", scan: "Sonic scan" };

  if (showPanel) {
    var focusTarget = showPanel.querySelector("h3, [tabindex], button, input, select, a");
    if (focusTarget) {
      if (!focusTarget.hasAttribute("tabindex") &&
          focusTarget.tagName !== "BUTTON" &&
          focusTarget.tagName !== "INPUT" &&
          focusTarget.tagName !== "SELECT" &&
          focusTarget.tagName !== "A") {
        focusTarget.setAttribute("tabindex", "-1");
      }
      focusTarget.focus();
    }
  }

  // 4.1.3: announce panel open (parity with the close announcement).
  announce((labels[which] || which) + " panel opened.");
}

/* --------------------------------------------------------------------------
   CSV DOWNLOAD
   -------------------------------------------------------------------------- */
function downloadCSV() {
  if (!DATA.length) {
    announce("No data available to download.");
    return;
  }

  var activeYears = getActiveYears();
  var yrA = activeYears[0];
  var yrB = activeYears.length > 1 ? activeYears[1] : null;

  // Build header row matching the current table columns
  var headers = ["Agency", "Visible on chart"];
  headers.push(yrA + " Conformance");
  headers.push(yrA + " Implementation");
  if (yrB) {
    headers.push(yrB + " Conformance");
    headers.push(yrB + " Implementation");
    headers.push("Conformance Change");
    headers.push("Implementation Change");
  }
  headers.push("Historical scores (all years)");

  // Collect data rows - respects current table state (search filter, sort order)
  // but includes all currently visible rows regardless of checkbox state
  var rows = [];
  for (var i = 0; i < currentRows.length; i++) {
    var row = currentRows[i];
    var idx = row.originalIndex;
    var agency = DATA[idx];

    // Skip rows hidden by the search filter
    if (currentSearchTerm && agency.label.toLowerCase().indexOf(currentSearchTerm) === -1) {
      continue;
    }

    var scA = agency.scores[yrA];
    var scB = yrB ? agency.scores[yrB] : null;

    var rowData = [agency.label];
    rowData.push(agency.visible ? "Yes" : "No");
    rowData.push(scA ? scA.conformance : "");
    rowData.push(scA ? scA.implementation : "");
    if (yrB) {
      rowData.push(scB ? scB.conformance : "");
      rowData.push(scB ? scB.implementation : "");
      if (scA && scB) {
        var confDelta = +(scB.conformance - scA.conformance).toFixed(2);
        var implDelta = +(scB.implementation - scA.implementation).toFixed(2);
        rowData.push(confDelta);
        rowData.push(implDelta);
      } else {
        rowData.push("");
        rowData.push("");
      }
    }

    // Build historical scores string
    var histParts = [];
    for (var fy = 0; fy < FISCAL_YEARS.length; fy++) {
      var fyName = FISCAL_YEARS[fy];
      if (agency.scores[fyName]) {
        histParts.push(fyName + ": C" + agency.scores[fyName].conformance + " / I" + agency.scores[fyName].implementation);
      }
    }
    rowData.push(histParts.join("; "));

    rows.push(rowData);
  }

  if (rows.length === 0) {
    announce("No visible rows to download. Clear the search filter and try again.");
    return;
  }

  // Convert to CSV format with proper escaping
  var csv = csvRow(headers) + "\n";
  for (var r = 0; r < rows.length; r++) {
    csv += csvRow(rows[r]) + "\n";
  }

  // Generate filename with today's date (YYYY-MM-DD)
  var today = new Date();
  var yyyy = today.getFullYear();
  var mm = String(today.getMonth() + 1);
  if (mm.length < 2) mm = "0" + mm;
  var dd = String(today.getDate());
  if (dd.length < 2) dd = "0" + dd;
  var filename = "agency-accessibility-data-" + yyyy + "-" + mm + "-" + dd + ".csv";

  // Trigger browser download
  // Prepend UTF-8 BOM so Excel correctly interprets accented characters
  var blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  var url = URL.createObjectURL(blob);
  var link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Clean up the blob URL after a short delay to free memory
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);

  // Announce completion to screen readers
  announce("Downloaded " + rows.length + " " + (rows.length === 1 ? "agency" : "agencies") + " as CSV file " + filename + ".");
}

// Escape a single value for safe inclusion in a CSV cell.
// Wraps in quotes if the value contains a comma, quote, or newline.
// Doubles any internal quotes per RFC 4180.
function csvEscape(value) {
  if (value === null || value === undefined) return "";
  var str = String(value);
  if (str.indexOf(",") !== -1 || str.indexOf("\"") !== -1 || str.indexOf("\n") !== -1 || str.indexOf("\r") !== -1) {
    return "\"" + str.replace(/"/g, "\"\"") + "\"";
  }
  return str;
}

// Join an array of cell values into one CSV row.
function csvRow(cells) {
  var escaped = [];
  for (var i = 0; i < cells.length; i++) {
    escaped.push(csvEscape(cells[i]));
  }
  return escaped.join(",");
}
/* --------------------------------------------------------------------------
   STICKY SCAN BAR
   -------------------------------------------------------------------------- */

function jumpToChart() {
  var svg = document.getElementById("scatter-svg");
  if (!svg) return;
  // 2.3.3: honor reduced-motion by scrolling instantly instead of smoothly.
  svg.scrollIntoView({
    behavior: calmMode ? "auto" : "smooth",
    block: "center"
  });
  announce("Jumped to chart.");
}

/* --------------------------------------------------------------------------
   INITIALIZATION
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  cacheDOM();
  wireTooltipHover();
  loadData();
});
/* --------------------------------------------------------------------------
   SCAN WATCH HINT
   -------------------------------------------------------------------------- */
function showScanWatchHint() {
  var hint = document.getElementById("scan-watch-hint");
  if (hint) hint.hidden = false;
}

function hideScanWatchHint() {
  var hint = document.getElementById("scan-watch-hint");
  if (hint) hint.hidden = true;
}
