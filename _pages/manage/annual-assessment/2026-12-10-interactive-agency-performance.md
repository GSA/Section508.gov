---
layout: page
sidenav: false
type: manage
title: Interactive Governmentwide Section 508 Agency Performance
permalink: manage/section-508-assessment/interactive-agency-performance/
description: Interact with agency data year over year
audience:
- Agency Heads
- Executive Leadership (CXO)
- Federal Employees
- IT Accessibility Program Staff
- Section 508 Program Managers
topic:
- Manage
subtopic:
- Annual Assessment
- General Information
- Standards
resource-type:
- Article
custom-script: accordion-management.js
format: HTML
created: 2026-12-11
updated:
---
<style>
*, *::before, *::after { box-sizing: border-box; }
body { font-family: Arial, sans-serif; background: #fff; color: #111; }


.skip-link {
 position: absolute; top: -999px; left: 0;
 background: #005EA2; color: #fff; padding: 0.5rem 1rem;
 z-index: 999; font-weight: bold; text-decoration: none;
}
.skip-link:focus { top: 0; }

.in-page-link {
 display: inline-block;
 margin: 0.4rem 0;
 font-size: 0.88rem;
 color: #005EA2;
 text-decoration: underline;
 font-weight: bold;
}
.in-page-link:hover,
.in-page-link:focus { color: #00457C; }
.in-page-link:focus-visible {
 outline: 3px solid #FF8C00;
 outline-offset: 2px;
 box-shadow: 0 0 0 5px #1b1b1b;
}

#sr-live, #sr-scan {
 position: absolute; width: 1px; height: 1px;
 overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap;
}


#tooltip {
 position: fixed; background: #1b1b1b; color: #fff;
 padding: 0.45rem 0.75rem; border-radius: 4px; font-size: 0.82rem;
 pointer-events: auto; opacity: 0; transition: opacity 0.15s;
 max-width: 260px; z-index: 100; line-height: 1.5;
}
#tooltip.visible { opacity: 1; }


#focus-label {
 position: fixed; background: #1b1b1b; color: #fff;
 padding: 0.45rem 0.75rem; border-radius: 4px; font-size: 0.82rem;
 max-width: 280px; z-index: 100; line-height: 1.5;
 pointer-events: none; display: none;
}
#focus-label.visible { display: block; }


#grid-value-indicator {
 display: flex; align-items: center; gap: 0.5rem;
 margin-top: 0; min-height: 1rem; font-size: 0.88rem;
 color: #500000; opacity: 0; transition: opacity 0.15s;
}
#grid-value-indicator.visible { opacity: 1; }
#grid-value-indicator .gvi-label {
 font-weight: bold; background: #cc0000; color: #fff;
 padding: 0.15rem 0.5rem; border-radius: 3px;
 font-size: 0.82rem; min-width: 1.6rem; text-align: center;
}


#loading-overlay {
 display: flex; align-items: center; justify-content: center;
 gap: 0.75rem; padding: 2rem; font-size: 1rem; color: #555;
 border: 1px solid #ccc; background: #fafafa;
 min-height: 120px; border-radius: 4px;
}
#loading-overlay[hidden] { display: none; }
#load-error {
 padding: 1rem; background: #fff0f0; border: 1px solid #cc9999;
 border-radius: 4px; color: #500000; font-size: 0.9rem;
}
#load-error[hidden] { display: none; }


.page-wrapper, .chart-wrapper { width: 100%; min-width: 0; }


h2 { font-size: 1.4rem; margin-bottom: 0.25rem; }
.chart-description { color: #111; margin-bottom: 0.5rem; }


.tab-order-row {
 display: flex; align-items: center; gap: 0.6rem;
 margin-bottom: 0.75rem; flex-wrap: wrap;
 padding: 0.5rem 0.75rem; background: #f0f4ff;
 border: 1px solid #b0c0e8; border-radius: 4px; font-size: 0.88rem;
}
.tab-order-row label { font-weight: bold; color: #003087; white-space: nowrap; }
.tab-order-row select {
 font-size: 0.88rem; padding: 0.3rem 0.5rem;
 border: 1px solid #b0c0e8; border-radius: 4px;
 background: #fff; color: #003087; cursor: pointer;
}
.tab-order-hint { font-size: 0.82rem; color: #555; font-style: italic; }


.year-selector-row {
 display: flex; align-items: center; gap: 0.75rem;
 margin-top: 0.75rem; flex-wrap: wrap;
 padding: 0.5rem 0.75rem; background: #f5f5f5;
 border: 1px solid #ddd; border-radius: 4px;
}
.year-selector-row .ys-label { font-size: 0.88rem; font-weight: bold; color: #333; }
.year-selector-row select {
 font-size: 0.88rem; padding: 0.35rem 0.6rem;
 border: 1px solid #999; border-radius: 4px;
 background: #fff; color: #111; cursor: pointer;
 min-width: 90px;
}
.year-selector-row .ys-to { font-size: 0.88rem; color: #555; font-style: italic; }
.ys-correction-notice {
 font-size: 0.82rem;
 color: #500000;
 background: #fff8e8;
 border: 1px solid #c8a040;
 border-radius: 4px;
 padding: 0.15rem 0.5rem;
 font-style: italic;
}
.ys-correction-notice[hidden] { display: none; }

.ys-dropdowns { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; }
.ys-avg-row { width: 100%; margin-top: 0.4rem; padding-top: 0.4rem; border-top: 1px dashed #ccc; }
.ys-avg-check { display: flex; align-items: center; gap: 0.4rem; font-size: 0.88rem; color: #333; cursor: pointer; }
.ys-avg-check input[type=checkbox] { cursor: pointer; }
.ys-avg-title { display: block; font-size: 0.85rem; color: #333; margin-bottom: 0.35rem; margin-top: 0.5rem; }
.gw-avg-table { border-collapse: collapse; font-size: 0.85rem; width: 100%; max-width: 400px; }
.gw-avg-table th { background: #e0e8f0; border: 1px solid #999; padding: 0.25rem 0.6rem; text-align: left; }
.gw-avg-table td { border: 1px solid #ddd; padding: 0.25rem 0.6rem; }
.gw-avg-table tr:nth-child(even) td { background: #f5f5f5; }
.avg-label { font-size: 10px; font-weight: bold; fill: #111; pointer-events: none; }


*:focus { outline: 3px solid #FF8C00; outline-offset: 2px; }
*:focus:not(:focus-visible) { outline: none; box-shadow: none; }
*:focus-visible { outline: 3px solid #FF8C00; outline-offset: 2px; box-shadow: 0 0 0 5px #1b1b1b; }
.data-point:focus-visible { outline: none; box-shadow: none; }


svg {
 display: block; overflow: visible; max-width: 100%; height: auto;
}

.axis-line  { stroke: #333; stroke-width: 1.5; }
.axis-label { font-size: 13px; fill: #111; font-weight: bold; }
.tick-label { font-size: 11px; fill: #444; }
.grid-line  { stroke: #ddd; stroke-width: 1; stroke-dasharray: 4,3; }
.data-point { cursor: pointer; outline: none; }
.quadrant-fill     { opacity: 0.08; }
.quadrant-divider  { stroke: #333; stroke-width: 1.5; stroke-dasharray: 6,4; }
.quadrant-label    { font-size: 11px; font-weight: bold; fill: #333; pointer-events: none; }
.quadrant-sublabel { font-size: 9.5px; fill: #3d3d3d; pointer-events: none; }
#scan-line { stroke: #cc0000; stroke-width: 1.5; opacity: 0.7; pointer-events: none; display: none; }
#scan-line.active { display: block; }


.legend-item svg, .legend-arrow svg {
 display: inline-block !important; width: auto !important;
 height: auto !important; overflow: visible !important; flex-shrink: 0;
}
svg#scatter-svg {
 display: block !important; width: 100% !important;
 max-width: 100% !important; height: auto !important;
 overflow: visible !important; border: 1px solid #ccc; background: #fafafa;
margin-top: 1rem;

}
svg#scatter-svg:focus-visible {
 outline: 3px solid #FF8C00; outline-offset: 2px; box-shadow: 0 0 0 5px #1b1b1b;
}


.btn-gray {
 background: #4a4a4a; color: #fff; border: none;
 padding: 0.5rem 1.1rem; border-radius: 4px; font-size: 0.95rem; cursor: pointer;
}
.btn-gray:hover { background: #2b2b2b; }
.btn-gray[aria-pressed="true"] { background: #2b2b2b; }
.btn-gray:disabled { background: #aaa; cursor: not-allowed; opacity: 0.6; }


.btn-blue {
 background: #005EA2; color: #fff; border: none;
 padding: 0.5rem 1.1rem; border-radius: 4px; font-size: 0.95rem; cursor: pointer;
}
.btn-blue:hover { background: #00457C; }


.btn-sound {
 background: #6a0dad; color: #fff; border: none;
 padding: 0.5rem 1.1rem; border-radius: 4px; font-size: 0.95rem; cursor: pointer;
}
.btn-sound:hover { background: #4a0080; }
.btn-sound[aria-pressed="true"]  { background: #4a0080; }
.btn-sound[aria-pressed="false"] { background: #6a0dad; }


.btn-scan {
 background: #cc0000; color: #fff; border: none;
 padding: 0.5rem 1.1rem; border-radius: 4px; font-size: 0.95rem; cursor: pointer;
}
.btn-scan:hover { background: #990000; }
.btn-scan:disabled { background: #aaa; cursor: not-allowed; opacity: 0.6; }


.button-row { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 0.75rem; align-items: center; }


#calm-notice {
 margin-top: 0.6rem; padding: 0.5rem 0.75rem;
 background: #e8f4e8; border: 1px solid #4a7c4a;
 border-radius: 4px; font-size: 0.85rem; color: #2a4a2a;
}
#calm-notice[hidden] { display: none; }


#sound-info {
 margin-top: 0.75rem; padding: 0.75rem 1rem;
 background: #f0e8ff; border: 1px solid #b08ad4;
 border-radius: 4px; font-size: 0.88rem; color: #2a0050;
}
#sound-info[hidden] { display: none; }
#sound-info h3 { font-size: 0.95rem; margin: 0 0 0.4rem; color: #2a0050; }
#sound-info ul { margin: 0.3rem 0 0.3rem 1.2rem; padding: 0; }
#sound-info li { margin-bottom: 0.2rem; }

.tool-panel[hidden] { display: none !important; }
#year-sound-legend {
 margin-top: 0.5rem; padding: 0.5rem 0.7rem;
 background: #fff; border: 1px solid #b08ad4; border-radius: 4px;
}
#year-sound-legend h4 { font-size: 0.85rem; margin: 0 0 0.3rem; color: #2a0050; }
#year-sound-legend ul { list-style: none; margin: 0; padding: 0; }
#year-sound-legend li {
 display: flex; align-items: center; gap: 0.4rem;
 font-size: 0.82rem; margin-bottom: 0.2rem; color: #2a0050;
}
#year-sound-legend li svg { flex-shrink: 0; }
#year-sound-legend .timbre-desc { font-style: italic; color: #4a2070; }


#keyboard-help {
 margin-top: 0.5rem; padding: 0.5rem 0.7rem;
 background: #fff; border: 1px solid #b08ad4; border-radius: 4px;
 font-size: 0.82rem;
}
#keyboard-help h4 { font-size: 0.85rem; margin: 0 0 0.3rem; color: #2a0050; }
#keyboard-help dl { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 0.2rem 0.6rem; }
#keyboard-help dt { font-weight: bold; color: #2a0050; }
#keyboard-help dd { margin: 0; color: #333; }


#scan-panel {
 margin-top: 0.50rem; padding: 0.25rem 0.50rem;
 background: #fff0f0; border: 1px solid #cc9999;
 border-radius: 4px; font-size: 0.88rem; color: #500000;
}
#scan-panel[hidden] { display: none; }
#scan-panel h3 { font-size: 0.95rem; margin: 0 0 0.6rem; color: #500000; }


.scan-controls { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: flex-end; }
.scan-control-group { display: flex; flex-direction: column; gap: 0.3rem; }
.scan-control-group label { font-size: 0.82rem; font-weight: bold; color: #500000; }
.scan-control-group select,
.scan-control-group input[type=range] {
 font-size: 0.88rem; padding: 0.3rem 0.5rem;
 border: 1px solid #cc9999; border-radius: 4px;
 background: #fff; color: #500000; cursor: pointer;
}

.grid-announce-example {
 font-weight: normal;
 font-size: 0.8em;
 color: #700000;
}

.grid-marker-section {
 margin-top: 0.6rem; padding: 0.6rem 0.75rem;
 background: #ffe8e8; border: 1px dashed #cc9999; border-radius: 4px;
}
.grid-marker-section legend { font-size: 0.88rem; font-weight: bold; color: #500000; padding: 0 0.3rem; }
.grid-marker-row {
 display: flex;
 gap: 0.75rem;
 flex-wrap: wrap;
 margin-top: 0.4rem;
}
/* Row 1: the two checkboxes — center-align since they're the same height */
.grid-marker-row--checks {
 align-items: center;
}
/* Row 2: the control groups — bottom-align so the select and slider line up
   under their labels */
.grid-marker-row--controls {
 align-items: flex-end;
}
.grid-marker-row label { font-size: 0.82rem; font-weight: bold; color: #500000; }
.grid-marker-row select {
 font-size: 0.88rem; padding: 0.3rem 0.5rem;
 border: 1px solid #cc9999; border-radius: 4px; background: #fff; color: #500000;
}
/* Grid-marker checkboxes sit on a tinted panel — keep label background transparent */
.grid-marker-row .usa-checkbox__label {
 background-color: transparent;
}
.grid-marker-row .usa-checkbox {
 background-color: transparent;
}
.check-pair { display: flex; align-items: center; gap: 0.35rem; font-size: 0.88rem; color: #500000; }


#density-notice {
 margin-top: 0.5rem; padding: 0.4rem 0.7rem;
 background: #fff8e8; border: 1px solid #c8a040;
 border-radius: 4px; font-size: 0.82rem; color: #3a2000; min-height: 1.4em;
}
#density-notice[hidden] { display: none; }


.scan-action-row { display: flex; gap: 0.6rem; align-items: center; margin-top: 0.6rem; flex-wrap: wrap; }
#scan-progress-text { font-size: 0.82rem; color: #500000; min-height: 1.2em; font-style: italic; }


.slider-row { display: flex; align-items: center; gap: 0.6rem; margin-top: 0.5rem; }
.slider-row label { font-size: 0.88rem; font-weight: bold; }
.slider-row input[type=range] { width: 130px; cursor: pointer; }
.slider-w110 { width: 110px; cursor: pointer; }
.slider-w100 { width: 100px; cursor: pointer; }


.legend {
 display: flex; gap: 1rem; margin-top: 0.75rem;
 flex-wrap: wrap; align-items: center; font-size: 0.88rem;
 padding: 0.6rem 0.8rem; background: #f5f5f5;
 border: 1px solid #ddd; border-radius: 4px;
}
.legend-title { font-weight: bold; color: #333; white-space: nowrap; }
.legend-item  { display: flex; align-items: center; gap: 0.4rem; }
.legend-arrow { display: flex; align-items: center; gap: 0.3rem; }


#chart-desc-content { padding: 0.75rem 1rem; line-height: 1.6; color: #111; background: #fff; }
#chart-desc-content h4 { font-size: 0.88rem; color: #003087; margin: 0.6rem 0 0.2rem; border-bottom: 1px solid #dce6ff; padding-bottom: 0.2rem; }
#chart-desc-content h4:first-child { margin-top: 0; }
#chart-desc-content p { margin: 0.2rem 0; }
#chart-desc-content ul { margin: 0.2rem 0 0.2rem 1.2rem; padding: 0; }
#chart-desc-content li { margin-bottom: 0.15rem; }
#chart-desc-content p.desc-hist {
 color: #111;
}
#chart-title:focus { outline: none; }
#chart-title:focus-visible { outline: none; box-shadow: none; }

.avg-swatch-svg {
 vertical-align: middle;
 margin-right: 4px;
}


#chart-status {
 color: #1b1b1b;
 font-weight: normal;
font-size: 0.85rem;
 margin-top: 0.5rem;
 padding: 0.4rem 0.6rem;
 background: #f0f4ff;
 border: 1px solid #b0c0e8;
 border-radius: 4px;
 min-height: 1.4em;
}


.search-row { display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.6rem; flex-wrap: wrap; }
.search-row label { font-size: 0.88rem; font-weight: bold; color: #333; white-space: nowrap; }
#agency-search { flex: 1; min-width: 180px; max-width: 360px; font-size: 0.88rem; padding: 0.35rem 0.6rem; border: 1px solid #666; border-radius: 4px; color: #111; }
#search-clear.usa-button {
 background-color: #555;
}
#search-clear.usa-button:hover,
#search-clear.usa-button:focus {
 background-color: #333;
}
#search-status { font-size: 0.82rem; color: #555; font-style: italic; }


#data-table-container { width: 100%; overflow-x: auto; }
#data-table-container[hidden] { display: none; }


.table-controls { display: flex; gap: 0.75rem; align-items: center; margin-bottom: 0.5rem; flex-wrap: wrap; }
.table-controls .selected-count { font-size: 0.88rem; color: #333; }


table { border-collapse: collapse; width: 100%; font-size: 0.88rem; }
caption { text-align: left; font-weight: bold; margin-bottom: 0.4rem; font-size: 1rem; }
th, td { border: 1px solid #666; padding: 0.4rem 0.7rem; text-align: left; word-wrap: break-word; }
th { background: #e0e8f0; white-space: normal; vertical-align: bottom; line-height: 1.3; }
tr:nth-child(even) td { background: #f5f5f5; }
tr.row-hidden    { display: none; }
tr.row-unchecked td { color: #4a4a4a; font-style: italic; }
td.delta-up   { color: #1a5c2a; font-weight: bold; }
td.delta-down { color: #8b1a1a; font-weight: bold; }
td.delta-same { color: #555; }


th[aria-sort] { cursor: pointer; user-select: none; }
th[aria-sort]:hover { background: #c5d8ed; }
#data-table.usa-table th[aria-sort]:focus-visible {
 outline: 3px solid #FF8C00;
 outline-offset: -3px;      /* inset so it's not clipped by sticky/overflow edges */
 box-shadow: inset 0 0 0 5px #1b1b1b;
}


.sort-hint { font-size: 0.82rem; color: #555; margin-bottom: 0.4rem; margin-top: 0.5rem; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; }
kbd { background: #eee; border: 1px solid #999; border-radius: 3px; padding: 0.1rem 0.3rem; font-size: 0.85em; }


@media (prefers-contrast: more) {
 body { color: #000; }
 .axis-line, .quadrant-divider { stroke: #000; stroke-width: 2; }
 th, td { border-color: #000; }
 .btn-gray, .btn-blue, .btn-sound, .btn-scan { border: 2px solid #000; }
 *:focus-visible { outline-width: 4px; box-shadow: 0 0 0 7px #000; }
}


@media (max-width: 600px) { table { table-layout: auto; } }
/* ==========================================================================
  USWDS INTEGRATION OVERRIDES
  Adjusts USWDS component defaults to work with the chart's custom styling.
  ========================================================================== */


/* --- Buttons --- */
/* Preserve the purple/red semantic colors for audio controls.
  USWDS buttons are converted to usa-button, but these two keep custom tints. */
.btn-sound.usa-button {
 background-color: #6a0dad;
 color: #fff;
}
.btn-sound.usa-button:hover,
.btn-sound.usa-button:focus {
 background-color: #4a0080;
 color: #fff;
}
.btn-sound.usa-button[aria-pressed="true"] {
 background-color: #4a0080;
}


.btn-scan.usa-button {
 background-color: #cc0000;
 color: #fff;
}
.btn-scan.usa-button:hover,
.btn-scan.usa-button:focus {
 background-color: #990000;
 color: #fff;
}
.btn-scan.usa-button:disabled,
.btn-scan.usa-button[aria-disabled="true"] {
 background-color: #aaa;
 cursor: not-allowed;
 opacity: 0.6;
}


/* Preserve the gray "secondary action" look on quadrant and scan-control buttons */
.btn-gray.usa-button {
 background-color: #4a4a4a;
 color: #fff;
}
.btn-gray.usa-button:hover,
.btn-gray.usa-button:focus {
 background-color: #2b2b2b;
 color: #fff;
}
.btn-gray.usa-button[aria-pressed="true"] {
 background-color: #2b2b2b;
}
.btn-gray.usa-button:disabled {
 background-color: #aaa;
 cursor: not-allowed;
 opacity: 0.6;
}


/* --- Checkboxes --- */
/* USWDS checkbox wrappers set display:block and margin-bottom.
  In the data table and in horizontal controls, we want them inline. */
.table-controls .usa-checkbox,
.grid-marker-row .usa-checkbox,
.ys-avg-row .usa-checkbox {
 display: inline-flex;
 align-items: center;
 margin-bottom: 0;
}
.ys-avg-row .usa-checkbox__label {
  font-size: 0.88rem;
}
.ys-avg-row .usa-checkbox,
.ys-avg-row .usa-checkbox__label {
 background-color: transparent;
}
.table-controls .usa-checkbox__label,
.grid-marker-row .usa-checkbox__label,
.ys-avg-row .usa-checkbox__label {
 margin-top: 0;
 margin-left: 0.3rem;
}


/* Table-cell checkboxes need to be compact and centered */
#table-body .usa-checkbox {
 display: inline-block;
 margin: 0;
 padding: 0;
}
#table-body .usa-checkbox__label {
 display: inline-block;
 margin-top: 0;
 padding-left: 1.1rem;
 min-height: 1rem;
 line-height: 1rem;
}
/* Shrink the custom checkbox visual to table-friendly size */
#table-body .usa-checkbox__label::before {
 width: 0.9rem !important;
 height: 0.9rem !important;
 margin-top: 0 !important;
 border-radius: 2px;
}
#table-body td.chk-cell {
 text-align: center;
 vertical-align: middle;
 padding: 0.3rem 0.5rem;
}


/* --- Table (usa-table integration) --- */
/* The usa-table class adds its own borders, padding, and header styling.
  Our existing styles override padding and some colors to keep the chart's look. */
#data-table.usa-table {
  width: auto;           /* ← let the table size to its content... */
  min-width: 100%;       /* ...but fill the wrapper if content is narrow */
  font-size: 0.88rem;
}

#data-table.usa-table tbody tr:nth-child(even) td {
 background-color: #f5f5f5;
}
#data-table.usa-table th,
#data-table.usa-table td {
 padding: 0.4rem 0.7rem;
}


/* Sort indicator styling (USWDS visual style) */
#data-table.usa-table th[aria-sort] {
 cursor: pointer;
 user-select: none;
 position: relative;
 padding-right: 1.75rem;
}
#data-table.usa-table th[aria-sort]:hover {
 background-color: #c5d8ed;
}
#data-table.usa-table th[aria-sort="none"]::after,
#data-table.usa-table th[aria-sort="ascending"]::after,
#data-table.usa-table th[aria-sort="descending"]::after {
 content: "";
 position: absolute;
 right: 0.5rem;
 top: 50%;
 width: 0.75rem;
 height: 0.75rem;
 transform: translateY(-50%);
 background-repeat: no-repeat;
 background-position: center;
 background-size: contain;
}
/* Unsorted: double-chevron icon */
#data-table.usa-table th[aria-sort="none"]::after {
 background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23555'%3E%3Cpath d='M7 10l5-5 5 5H7zm0 4l5 5 5-5H7z'/%3E%3C/svg%3E");
}
/* Ascending: up arrow */
#data-table.usa-table th[aria-sort="ascending"]::after {
 background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23003087'%3E%3Cpath d='M7 14l5-5 5 5H7z'/%3E%3C/svg%3E");
}
/* Descending: down arrow */
#data-table.usa-table th[aria-sort="descending"]::after {
 background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23003087'%3E%3Cpath d='M7 10l5 5 5-5H7z'/%3E%3C/svg%3E");
}


/* Remove the old pseudo-element content (defined earlier in the file).
  The USWDS visual indicators above take over. */
th[aria-sort]::after { content: ""; }


/* --- Accordions --- */
/* Chart-level accordions have slightly different spacing than USWDS defaults
  to fit the chart's visual rhythm. */
.chart-wrapper .usa-accordion {
 margin-top: 0.75rem;
}
.chart-wrapper .usa-accordion__heading {
 margin: 0;
}
.chart-wrapper .usa-accordion__button {
 font-size: 0.95rem;
 padding: 0.6rem 1rem;
}
.chart-wrapper .usa-accordion__content {
 padding: 0.75rem 1rem;
 font-size: 0.88rem;
}

/* Chart description accordion uses the blue palette */
#chart-desc-accordion .usa-accordion__button {
 background-color: #f0f4ff;
 color: #003087;
}
#chart-desc-accordion .usa-accordion__button:hover {
 background-color: #dce6ff;
}
#chart-desc-accordion .usa-accordion__content {
 background-color: #fff;
 color: #111;
}


/* --- noscript fallback --- */
/* When JavaScript is disabled, show accordion content expanded by default
  so the page is still usable. */
.noscript-fallback-notice {
 padding: 0.5rem 0.75rem;
 background: #fff8e8;
 border: 1px solid #c8a040;
 border-radius: 4px;
 font-size: 0.85rem;
 color: #3a2000;
 margin-bottom: 0.5rem;
}

/* ==========================================================================
  CHUNK B: LAYOUT AND TABLE IMPROVEMENTS
  ========================================================================== */


/* --- Chart tools button row (moved up above year selector) --- */
.chart-tools-row {
 margin-top: 1rem;
 margin-bottom: 0.75rem;
 padding-top: 0.75rem;
 border-top: 1px solid #ddd;
}

/* ==========================================================================
   TOOL TABS — styled to read as tabs
   ========================================================================== */

.chart-tools-tabs {
  margin-top: 0.75rem;
  margin-bottom: 0;              /* sits flush against the panel region */
  border-bottom: 2px solid #1a4480;   /* the "tab strip" baseline */
}

.chart-tools-tabs .usa-button-group--segmented {
  gap: 0.25rem;
}
.chart-tools-tabs .usa-button-group__item {
  margin-bottom: 0;
}
.chart-tools-tabs .usa-button-group--segmented .usa-button-group__item > .tool-tab-btn::before {
  display: none;
}

@media (max-width: 40rem) {
  .chart-tools-tabs .usa-button-group__item {
    flex: 1 1 min-content;
    min-width: 0;
    width: auto;
  }
  .chart-tools-tabs .usa-button-group--segmented .usa-button-group__item > .tool-tab-btn {
    width: 100%;
    margin-inline: 0;
    padding-inline: 0.0625rem;
    overflow-wrap: break-word;
  }
}

/* Base tab button look: inactive tabs are lighter, with a subtle top */
.tool-tab-btn {
  background-color: #dfe8f5;     /* light blue = inactive tab */
  color: #1a4480;                /* dark blue text */
  border: 2px solid #1a4480;
  border-bottom: none;           /* open bottom → connects to strip */
  border-radius: 6px 6px 0 0;    /* rounded TOP corners only = tab shape */
  font-weight: bold;
  padding: 0.5rem 1.1rem;
  position: relative;
}
.tool-tab-btn:hover {
  background-color: #c5d8ed;     /* darker on hover = affordance */
  color: #162e51;
}

/* Active (selected) tab: white, lifted, visually merged with the panel */
.tool-tab-btn[aria-pressed="true"] {
  background-color: #fff;        /* matches panel background = "connected" */
  color: #1a4480;
  top: -2px;
  z-index: 1;
}
/* Continue the sides across the 2px lift and the 2px strip border. */
.tool-tab-btn[aria-pressed="true"]::after {
  content: "";
  position: absolute;
  inset-block-start: 100%;
  inset-inline: -2px;
  height: 4px;
  border-inline: 2px solid #1a4480;
  background-color: inherit;
  pointer-events: none;
}
.tool-tab-btn[aria-pressed="true"]:hover {
  background-color: #fff;        /* stays white when active, even on hover */
  color: #162e51;
}

/* Focus ring */
.tool-tab-btn:focus-visible {
  outline: 3px solid #FF8C00;
  outline-offset: 2px;
  box-shadow: 0 0 0 5px #1b1b1b;
}

/* Disabled tab (Sonic scan before sound is enabled) */
.tool-tab-btn:disabled,
.tool-tab-btn[aria-disabled="true"] {
  background-color: #eee;
  color: #777;
  border-color: #bbb;
  cursor: not-allowed;
}

/* Panel region reads as the "tab panel" area */
.tool-panel-region {
  width: 100%;
  min-width: 0;
}
.tool-panel {
  border: 2px solid #1a4480;
  border-top: none;
  border-radius: 0 0 6px 6px;
  padding: 1rem;
  margin-top: 0;
  background: #fff;
  max-width: 100%;
  min-width: 0;          /* ← critical: allows flex/grid children to shrink */
  overflow-x: hidden;    /* panel itself doesn't scroll; inner wrapper does */
}
#data-table-container {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow-x: auto;         /* horizontal scroll contained here */
  max-width: 100%;
}

/* --- Scrollable table container --- */
/* The table itself scrolls (both horizontal and vertical).
  The text above (search, buttons, sort hint) stays fixed. */
#data-table-scroll-wrapper {
  max-height: 85vh;
  overflow: auto;        /* both x and y scroll here */
  width: 100%;
  max-width: 100%;
  min-width: 0;
  border: 1px solid #ddd;
  border-radius: 4px;
  position: relative;
}
#data-table-scroll-wrapper table {
 margin: 0;
  border-collapse: separate;
  border-spacing: 0;
}
#data-table-scroll-wrapper thead {
 margin: 0;
 padding: 0;
}

/* Span the layout grid and keep wide-table scrolling inside its wrapper. */
.usa-layout-docs__main {
  width: 100%;
}

.usa-layout-docs__main,
.usa-layout-docs__main .usa-graphic-list,
.usa-layout-docs__main .page-wrapper {
  min-width: 0 !important;
  max-width: 100%;
  overflow-x: visible;
}

/* --- Frozen header row --- */
#data-table.usa-table thead th {
 position: sticky !important;
 top: 0 !important;
 z-index: 3;
 background-color: #e0e8f0;
 box-shadow: inset 0 -2px 0 #999;
}

.table-empty-state {
 padding: 0.6rem 0.8rem;
 margin: 0 0 0.5rem;
 background: #fff8e8;
 border: 1px solid #c8a040;
 border-radius: 4px;
 font-size: 0.88rem;
 color: #3a2000;
}
.table-empty-state[hidden] { display: none; }

/* --- Frozen first two columns --- */
/* The first two columns stay in place when scrolling horizontally.
  They need a solid background so content scrolling underneath doesn't bleed through. */
#data-table.usa-table th:first-child,
#data-table.usa-table td:first-child {
 position: sticky !important;
 left: 0 !important;
 z-index: 2;
 background-color: #fff;
}
#data-table.usa-table thead th:first-child {
 background-color: #e0e8f0;
 z-index: 4;
}
#data-table.usa-table tbody tr:nth-child(even) td:first-child {
 background-color: #f5f5f5;
}

#data-table.usa-table th:nth-child(2),
#data-table.usa-table td:nth-child(2) {
 position: sticky !important;
 left: 86px !important;
 z-index: 2;
 background-color: #fff;
 box-shadow: 2px 0 0 0 #666;   /* ← crisp 2px line via shadow, follows the sticky cell */
}

/* Body-row Agency cells are now <th scope="row"> — keep them styled like data
   cells, not column headers (no header background, normal weight, left-aligned). */
#data-table.usa-table tbody th:nth-child(2) {
  position: sticky !important;
  left: 86px !important;
  z-index: 2;
  background-color: #fff;
  box-shadow: 2px 0 0 0 #666;
  font-weight: normal;        /* <th> defaults to bold; match data cells */
  text-align: left;           /* <th> defaults to center in some UAs */
  vertical-align: top;
}

/* Even rows keep the striped background on the Agency row-header too */
#data-table.usa-table tbody tr:nth-child(even) th:nth-child(2) {
  background-color: #f5f5f5;
}

/* Agency HEADER cell needs both the right-edge shadow AND the bottom underline,
   and a higher z-index so it sits above body cells and other headers. */
#data-table.usa-table thead th:nth-child(2) {
 top: 0;
 z-index: 4;
 background-color: #e0e8f0;
 box-shadow: 2px 0 0 0 #666, inset 0 -2px 0 #999;   /* right divider + bottom underline */
}

/* Historical scores column: body cells are smaller; header matches others */
#data-table.usa-table td:last-child {
 width: 200px;
 min-width: 200px;
 max-width: 200px;
 white-space: normal;
 word-wrap: break-word;
 overflow-wrap: break-word;
 font-size: 0.78rem;
 line-height: 1.35;
 padding: 0.3rem 0.5rem;
 vertical-align: top;
}
#data-table.usa-table th:last-child {
 width: 200px;
 min-width: 200px;
 max-width: 200px;
 white-space: normal;
 word-wrap: break-word;
 overflow-wrap: break-word;
 /* no font-size override → inherits the normal 0.88rem header size */
 vertical-align: bottom;
}

/* Give the change columns enough room and prevent the long word from wrapping */
#data-table.usa-table th[data-col="confDelta"],
#data-table.usa-table th[data-col="implDelta"] {
 min-width: 9.5rem;
 white-space: nowrap;      /* keep "Conformance Change" from breaking mid-word */
}

/* --- Tighter row padding across the table --- */
/* Reduces whitespace between rows. Overrides USWDS default padding. */
#data-table.usa-table th,
#data-table.usa-table td {
 padding: 0.3rem 0.6rem;
 line-height: 1.3;
}


/* The checkbox cell is narrow */
#data-table.usa-table td.chk-cell {
 width: 50px;
 min-width: 50px;
 padding: 0.3rem 0.3rem;
}


/* --- Mobile: unfreeze columns on narrow screens --- */
@media (max-width: 768px) {
 #data-table.usa-table th:first-child,
 #data-table.usa-table td:first-child,
 #data-table.usa-table th:nth-child(2),
 #data-table.usa-table td:nth-child(2),  
#data-table.usa-table tbody th:nth-child(2) {
   position: static;
   left: auto;
   box-shadow: none;
 }
 /* Keep header row sticky even on mobile (vertical scroll still useful) */
 #data-table.usa-table thead th {
   position: sticky;
   top: 0;
 }
 /* Make table container height more responsive on small screens */
 #data-table-scroll-wrapper {
   max-height: 400px;
 }
}
.data-table-heading {
 font-size: 1rem;
 margin: 0.75rem 0 0.5rem;
 font-weight: bold;
}
/* ==========================================================================
  CHUNK C: STEREO PREVIEW BUTTONS AND STICKY SCAN BAR
  ========================================================================== */


/* --- Stereo preview button in year-to-tone mapping legend --- */
.year-sound-preview-btn.usa-tooltip__trigger,
.year-sound-preview-btn {
 margin-left: 0.3rem;
 background: #6a0dad;
 color: #fff;
 border: none;
 border-radius: 50% !important;   /* beat USWDS's radius reset */
 width: 1.75rem;
 height: 1.75rem;
 min-width: 0;                     /* USWDS buttons have a min-width; kill it */
 cursor: pointer;
 display: inline-flex;
 align-items: center;
 justify-content: center;
 padding: 0 !important;            /* beat USWDS button padding */
 flex-shrink: 0;
}

.year-sound-preview-btn.usa-tooltip__trigger:hover,
.year-sound-preview-btn:hover {
 background: #4a0080;
}
.year-sound-preview-btn.usa-tooltip__trigger.is-playing,
.year-sound-preview-btn.is-playing {
 background: #4a0080;
 animation: preview-pulse 0.9s ease-out;
}

#year-sound-legend li .usa-tooltip {
 margin-left: 0.3rem;
 display: inline-flex;
 align-items: center;
}

.year-sound-preview-btn:focus-visible {
 outline: 3px solid #FF8C00;
 outline-offset: 2px;
 box-shadow: 0 0 0 5px #1b1b1b;
}
.year-sound-preview-btn:disabled {
 background: #aaa;
 cursor: not-allowed;
 opacity: 0.6;
}

/* Playing state (toggled by JS via .is-playing) */
.year-sound-preview-btn.is-playing {
 background: #4a0080;
 animation: preview-pulse 0.9s ease-out;
}

.year-sound-preview-btn svg {
 width: 14px;
 height: 14px;
 pointer-events: none;
}

@keyframes preview-pulse {
 0% { transform: scale(1); }
 40% { transform: scale(1.15); }
 100% { transform: scale(1); }
}


@media (prefers-reduced-motion: reduce) {
  .year-sound-preview-btn.is-playing {
   animation: none;
 }
}

@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }


/* Year sound legend row uses flex to let preview button push to the right */
#year-sound-legend li {
 display: flex;
 align-items: center;
 gap: 0.4rem;
 flex-wrap: wrap;
}
/* ==========================================================================
  SCAN WATCH HINT - appears when scan starts to guide user to the chart
  ========================================================================== */


.scan-watch-hint {
 margin-top: 0.6rem;
 padding: 0.5rem 0.75rem;
 background: #fff8e8;
 border: 1px solid #c8a040;
 border-radius: 4px;
 font-size: 0.88rem;
 color: #3a2000;
 display: flex;
 align-items: center;
 gap: 0.75rem;
 flex-wrap: wrap;
}


.scan-watch-hint[hidden] {
 display: none;
}


.scan-watch-hint-text {
 flex: 1;
 min-width: 150px;
}


.scan-watch-hint-link.usa-button--unstyled {
 color: #3a2000;
 font-weight: bold;
 text-decoration: underline;
 padding: 0.2rem 0.4rem;
 margin: 0;
}


.scan-watch-hint-link.usa-button--unstyled:hover,
.scan-watch-hint-link.usa-button--unstyled:focus {
 color: #1a0f00;
 background: rgba(0, 0, 0, 0.05);
 border-radius: 2px;
}


.scan-watch-hint-link.usa-button--unstyled:focus-visible {
 outline: 3px solid #FF8C00;
 outline-offset: 2px;
 box-shadow: 0 0 0 5px #1b1b1b;
}


@media (max-width: 480px) {
 .scan-watch-hint {
   flex-direction: column;
   align-items: flex-start;
 }
}
@media print {
 /* Hide interactive-only and audio UI that has no meaning on paper */
 .skip-link,
 .in-page-link,
 #tooltip,
 #focus-label,
 #grid-value-indicator,
 .chart-tools-row,
 #sound-info,
 #scan-panel,
 #calm-notice,
 .tab-order-row,
 .search-row,
 .table-controls,
 #scan-watch-hint,
 .sort-hint { display: none !important; }

 /* Expand the table fully — no inner scroll, show all rows */
 #data-table-scroll-wrapper {
   max-height: none !important;
   overflow: visible !important;
   border: none !important;
 }
 #data-table.usa-table thead th {
   position: static !important;   /* un-stick header for print */
 }
 #data-table.usa-table th:first-child,
 #data-table.usa-table td:first-child,
 #data-table.usa-table th:nth-child(2),
 #data-table.usa-table td:nth-child(2),  
 #data-table.usa-table tbody th:nth-child(2) {
   position: static !important;   /* un-freeze columns for print */
   box-shadow: none !important;
 }

 /* Ensure the data table container is visible even if collapsed on screen */
 #data-table-container[hidden] { display: block !important; }

 /* Keep the chart from breaking across pages where possible */
 .chart-wrapper { page-break-inside: avoid; }
 svg#scatter-svg { max-width: 100% !important; }

 /* Expand the chart text description so printed output is self-explanatory */
 #chart-desc-content[hidden] { display: block !important; }

 /* Black text, white background for ink economy and contrast */
 body { color: #000; background: #fff; margin: 0.5in; }
 table, th, td { border-color: #000 !important; }

 /* Avoid orphaned table rows */
 tr { page-break-inside: avoid; }
}
.callout-box-dual {
  padding-top: 0.1rem;
  padding-bottom: 0.1rem;
}
.callout-box-dual p {
  margin: 0;
}
</style>

<nav class="usa-breadcrumb" aria-label="Breadcrumb">
  <ol class="usa-breadcrumb__list">
    <li class="usa-breadcrumb__list-item">
      <a href="{{site.baseurl}}/manage/section-508-assessment/" class="usa-breadcrumb__link"><span>Governmentwide Section 508 Assessment</span></a>
    </li>
    <li class="usa-breadcrumb__list-item">
      <a href="javascript:history.back()" class="usa-breadcrumb__link"><span>Back</span></a>
    </li>
    <li class="usa-breadcrumb__list-item usa-current" aria-current="page">
      <span>Interactive Governmentwide Section 508 Agency Performance</span>
    </li>
  </ol>
</nav>
  
<div id="sr-live" aria-live="polite"  aria-atomic="true"></div>
<div id="sr-scan" aria-live="polite"  aria-atomic="true"></div>
<div id="tooltip"></div>
<div id="focus-label" aria-hidden="true"></div>


<div class="page-wrapper">
 <div class="chart-wrapper">
<h2>About This Data</h2>
<p>
Each year, the Office of Management and Budget (OMB)—in consultation with GSA and the U.S. Access Board—issues criteria for agencies to report on their Section 508 compliance. Agencies submit responses, and GSA publishes a governmentwide assessment that includes agency-by-agency results, a summary of GSA's support efforts, and recommendations to Congress.</p>


<p>The scatter plot below visualizes specific fiscal year agency outcomes from the assessment. Accessibility implementation and conformance indices reflect how well each agency integrates accessibility into its practices, and how well its technology actually conforms to Section 508 standard, respectively.</p>


<div class="grid-col-12 summary-box">
Explore the full <a href="{{site.baseurl}}/manage/section-508-assessment/">Governmentwide Section 508 Assessment</a>, including the annual reports and methodology.</div>


 <h2 id="chart-title" tabindex="-1">Interactive Agency Performance</h2>


   <p class="chart-description" id="chart-desc-static">
     Scatter plot showing Accessibility Conformance (vertical axis, 0 to 5) versus
     Accessibility Implementation (horizontal axis, 0 to 5) for federal agencies.
     Use the year selectors below to choose which fiscal years to compare.
     When two years are selected, dashed arrows show movement between them.
   </p>
 <div class="grid-col-12 summary-box">
Explore the <a href="{{site.baseurl}}/manage/section-508-assessment/interactive-agency-performance-user-guide/">User Guide</a> for this interactive content.</div>
<hr>


   <div class="tab-order-row" role="group" aria-labelledby="tab-order-label">
     <label id="tab-order-label" for="tab-order-select">Chart tab order:</label>
     <select id="tab-order-select" onchange="applyTabOrder(this.value)">
       <option value="position">Top to bottom, left to right (default)</option>
       <option value="table">Match current table order</option>
       <option value="conformance">By Conformance score (highest first)</option>
       <option value="implementation">By Implementation score (highest first)</option>
     </select>
     <span class="tab-order-hint" id="tab-order-hint">
       Affects Tab key order only, not arrow key navigation.
     </span>
   </div>


   <div id="loading-overlay" role="status" aria-live="polite">
     Loading agency data...
   </div>
   <div id="load-error" hidden role="alert">
     Could not load agency data.
   </div>

<div class="year-selector-row" id="year-selector-row" hidden
        role="group" aria-label="Fiscal year comparison controls">
     <div class="ys-dropdowns">
       <span class="ys-label">Compare:</span>
       <select id="year-a-select" aria-label="First year to display"
               onchange="handleYearChange('a')"></select>
       <span class="ys-to">to</span>
       <select id="year-b-select" aria-label="Second year to display (optional)"
               onchange="handleYearChange('b')"></select>
       <span id="year-selector-hint" class="sr-only" aria-live="polite"></span>
       <span id="year-selector-visible-notice" class="ys-correction-notice" role="status" hidden></span>
     </div>
     <div class="ys-avg-row">
  <div class="usa-checkbox">
    <input class="usa-checkbox__input" type="checkbox" id="show-quadrants"
           onchange="toggleQuadrants(this.checked)"
           aria-describedby="quadrant-hint"/>
    <label class="usa-checkbox__label" for="show-quadrants">
      Show quadrants
    </label>
  </div>
  <span id="quadrant-hint" class="sr-only">
    Overlays four performance zones dividing the chart at the midpoint of each axis.
  </span>
  <div class="usa-checkbox">
    <input class="usa-checkbox__input" type="checkbox" id="show-gw-avg"
           onchange="toggleGovAverage(this.checked)"
           aria-describedby="gw-avg-hint"/>
    <label class="usa-checkbox__label" for="show-gw-avg">
      Show governmentwide averages on chart
    </label>
  </div>
  <span id="gw-avg-hint" class="sr-only">
    Displays a larger labeled marker for the governmentwide average
    Conformance and Implementation score for each selected fiscal year.
  </span>
</div>
  <div id="gw-avg-summary" hidden aria-live="polite">
       <strong class="ys-avg-title">Governmentwide averages (all agencies):</strong>
       <table id="gw-avg-table" class="gw-avg-table">
         <thead>
           <tr>
             <th scope="col">Year</th>
             <th scope="col">Conformance</th>
             <th scope="col">Implementation</th>
           </tr>
         </thead>
         <tbody id="gw-avg-tbody"></tbody>
       </table>
     </div>
   </div>

   <svg
     id="scatter-svg"
     role="group"
     aria-labelledby="chart-title"
     aria-describedby="svg-desc"
     aria-roledescription="scatter plot"
     viewBox="0 0 700 500"
     tabindex="0"
     hidden
   >
     <title>Interactive Agency Performance</title>
     <desc id="svg-desc">
       Scatter plot of federal agencies plotted by Accessibility Conformance (vertical)
       and Accessibility Implementation (horizontal). Press Tab to navigate individual data points.
     </desc>
     <defs>
       <marker id="arrowhead" markerWidth="8" markerHeight="6"
               refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
         <polygon points="0 0, 8 3, 0 6" fill="#555"/>
       </marker>
     </defs>
     <g id="quadrants"  aria-hidden="true"></g>
     <g id="grid"></g>
     <g id="axes"></g>
     <g id="connectors" aria-hidden="true"></g>
     <g id="points-layer" aria-label="Data points"></g>
     <g id="avg-layer"    aria-label="Governmentwide average markers"></g>
     <line id="scan-line" aria-hidden="true"/>
   </svg>

   <p id="chart-status" aria-live="polite" aria-atomic="true"></p>
   <div class="legend" id="chart-legend" aria-label="Chart legend" hidden>
     <span class="legend-title">Legend:</span>
     <span id="legend-items"></span>
     <div class="legend-item legend-arrow" id="legend-arrow" hidden
          aria-label="Dashed arrow shows movement between selected years">
       <svg width="40" height="14" aria-hidden="true" focusable="false">
         <defs>
           <marker id="leg-arrow" markerWidth="6" markerHeight="5"
                   refX="6" refY="2.5" orient="auto" markerUnits="strokeWidth">
             <polygon points="0 0, 6 2.5, 0 5" fill="#555"/>
           </marker>
         </defs>
         <line x1="2" y1="7" x2="34" y2="7" stroke="#555" stroke-width="1.5"
               stroke-dasharray="4,3" marker-end="url(#leg-arrow)"/>
       </svg>
       <span>Movement between selected years</span>
     </div>
     <div class="legend-item">
       <svg width="18" height="14" aria-hidden="true" focusable="false">
         <line x1="2" y1="7" x2="16" y2="7" stroke="#cc0000" stroke-width="1.5"/>
       </svg>
       <span>Scan line</span>
     </div>
   </div>

   <div id="grid-value-indicator" aria-hidden="true" hidden>
     <span class="gvi-label" id="gvi-number"></span>
     <span class="gvi-text"  id="gvi-text"></span>
   </div>

<div class="callout-box-dual margin-bottom-1">
    <p class="text-center">Use the tabs below for a text description, data table, and sound tools.
</p>
</div>

<div id="calm-notice" hidden>
  <strong>Calm audio mode active</strong> - reduced-motion detected.
</div>

<div class="chart-tools-tabs">
  <ul class="usa-button-group usa-button-group--segmented" role="group" aria-label="Chart tools">
        <li class="usa-button-group__item">
      <button type="button" id="tab-desc-btn" class="usa-button tool-tab-btn"
              aria-pressed="false" aria-controls="tool-panel-desc"
              onclick="switchTool('desc')">Chart description</button>
    </li>
    <li class="usa-button-group__item">
      <button type="button" id="tab-table-btn" class="usa-button tool-tab-btn"
              aria-pressed="false" aria-controls="tool-panel-table"
              onclick="switchTool('table')">Data table</button>
    </li>
    <li class="usa-button-group__item">
      <button type="button" id="tab-sound-btn" class="usa-button tool-tab-btn"
              aria-pressed="false" aria-controls="tool-panel-sound"
              onclick="switchTool('sound')">Sound navigation</button>
    </li>
    <li class="usa-button-group__item">
      <button type="button" id="tab-scan-btn" class="usa-button tool-tab-btn"
              aria-pressed="false" aria-controls="tool-panel-scan"
              onclick="switchTool('scan')" disabled>Sonic scan</button>
    </li>
  </ul>
</div>
 </div>
 <!-- END .chart-wrapper -->

<div id="tool-panel-region" class="tool-panel-region">
<div id="tool-panel-desc" class="tool-panel" hidden>
<h3 class="data-table-heading">Text description of chart</h3>
<div id="chart-desc-content" class="usa-prose"></div>
<noscript>
  <div class="noscript-fallback-notice">
    JavaScript is disabled. The text description requires JavaScript to generate.
  </div>
</noscript>
</div>

   <!-- DATA TABLE PANEL -->
   <div id="tool-panel-table" class="tool-panel" hidden>
<div id="data-table-container">
  <p class="sort-hint" id="sort-hint">
    Search agencies by name. Column headers are sortable.
    "Select to display" sorts checked agencies first (ascending) or unchecked first (descending).
  </p>
  <div class="search-row" role="search">
    <label for="agency-search">Search agencies:</label>
    <input type="search" id="agency-search"
           placeholder="Type agency name"
           aria-describedby="search-status"
           autocomplete="off"
           oninput="handleSearch(this.value)"/>
    <button class="usa-button usa-button--base" id="search-clear" onclick="clearSearch()" aria-label="Clear search">Clear</button>
    <span id="search-status" aria-live="polite" aria-atomic="true"></span>
  </div>
<div class="table-controls">
<button class="usa-button" onclick="selectAll()">Select all</button>
<button class="usa-button usa-button--outline" onclick="deselectAll()">Deselect all</button>
<button class="usa-button" onclick="downloadCSV()" aria-describedby="download-csv-hint">Download CSV (current view)</button>
<span id="download-csv-hint" class="sr-only">
  Downloads all visible table rows as a CSV file. Opens in Excel, Google Sheets, or any spreadsheet application.
</span>
<span class="selected-count" id="selected-count" aria-live="polite" aria-atomic="true"></span>
</div>
<h3 class="data-table-heading" id="data-table-heading" tabindex="-1">Interactive Agency Performance - Full Data</h3>
<p id="table-empty-state" class="table-empty-state" role="status" hidden></p>
<div id="data-table-scroll-wrapper">
<table id="data-table" class="usa-table usa-table--borderless"
       aria-labelledby="data-table-heading" aria-describedby="sort-hint">
       <caption>Table 1. Agency data</caption>
  <thead id="table-head"></thead>
  <tbody id="table-body"></tbody>
</table>
</div>
</div>
   </div>

   <!-- SOUND NAVIGATION PANEL -->
   <div id="tool-panel-sound" class="tool-panel" hidden>
<div id="sound-info">
<h3>Sound navigation controls</h3>
<div class="slider-row">
<label for="volume-slider">Volume:</label>
<input type="range" id="volume-slider" min="0" max="100" value="60"
       aria-describedby="volume-display" oninput="setVolume(this)"/>
<span id="volume-display" aria-live="polite">60%</span>
</div>
<div id="year-sound-legend"><h4>Current year to tone mapping</h4>
<ul id="year-sound-legend-list"></ul>
</div>
<ul>
<li><strong>Pitch (low to high):</strong> Conformance score</li>
<li><strong>Stereo (left to right):</strong> Implementation score</li>
<li><strong>Timbre (tone quality):</strong> Fiscal year identity</li>
<li><strong>Micro-pitch offset (plus or minus 8 cents per year):</strong> Prevents simultaneous blips from blending together.</li>
<li><strong>Tied values:</strong> Blips within 40 ms are automatically separated by about 60 ms.</li>
<li><strong>Governmentwide averages:</strong> Two-tone chime; stereo-panned by Implementation like regular dots.</li>
</ul>
<div id="keyboard-help">
<h4>Keyboard shortcuts (when a chart dot has focus)</h4>
<dl>
<dt><kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd></dt>
<dd>Move to next / previous dot in the selected tab order</dd>
<dt><kbd>Left</kbd> <kbd>Right</kbd> <kbd>Up</kbd> <kbd>Down</kbd> arrows</dt>
<dd>Jump to nearest dot in that direction</dd>
<dt><kbd>Home</kbd> / <kbd>End</kbd></dt>
<dd>Jump to first / last dot in current tab order</dd>
<dt><kbd>Enter</kbd> / <kbd>Space</kbd></dt>
<dd>Replay the tone and re-announce the current dot</dd>
<dt><kbd>Esc</kbd></dt>
<dd>Dismiss the focus label and release focus from the chart</dd>
</dl>
</div>
<noscript>
<div class="noscript-fallback-notice">
JavaScript is disabled. Sound navigation requires JavaScript to function.
</div>
</noscript>
</div>
   </div>

   <!-- SONIC SCAN PANEL -->
   <div id="tool-panel-scan" class="tool-panel" hidden>

<div id="scan-panel">
<h3>Sonic scan controls</h3>
<div class="scan-action-row">
<button class="btn-scan usa-button" id="scan-start-btn" onclick="startScan()">Start scan</button>
<button class="btn-gray usa-button" id="scan-stop-btn" onclick="stopScan()" disabled>Stop</button>
<button class="btn-gray usa-button" id="scan-pause-btn" onclick="pauseScan()" disabled>Pause</button>
<button class="btn-gray usa-button" id="scan-replay-btn" onclick="replayScan()" disabled>Replay last 5s</button>
<button class="btn-gray usa-button" id="scan-summary-btn" onclick="startSummaryScan()">Summary sweep</button>
<span id="scan-progress-text"></span>
</div>
<div id="scan-watch-hint" class="scan-watch-hint" hidden>
<span class="scan-watch-hint-text">Watch the chart to see the scan line sweep across.</span>
<button type="button" class="usa-button usa-button--unstyled scan-watch-hint-link" onclick="jumpToChart()">Jump to chart</button>
</div>
<p>Pitch = Conformance. Stereo = Implementation. Timbre = year. Distinct tone at each integer grid line (1 to 5).</p>
<div class="scan-controls">
<div class="scan-control-group">
<label for="scan-axis">Scan axis</label>
<select id="scan-axis">
<option value="x">X axis - left to right (Implementation)</option>
<option value="y">Y axis - bottom to top (Conformance)</option>
<option value="both">Both axes - diagonal</option>
</select>
</div>
<div class="scan-control-group">
<label for="scan-dataset">Data set</label>
<select id="scan-dataset" aria-describedby="scan-dataset-hint">
<option value="both">All selected years</option>
</select>
<span id="scan-dataset-hint" class="sr-only">Choose which fiscal years to include in the scan. Options update automatically based on your current year selection.</span>
</div>
<div class="scan-control-group">
<label for="scan-speed">Speed</label>
<select id="scan-speed">
<option value="slow">Slow (12 s)</option>
<option value="medium" selected>Medium (7 s)</option>
<option value="fast">Fast (3 s)</option>
</select>
</div>
<div class="scan-control-group">
<label for="blip-style">Blip style</label>
<select id="blip-style">
<option value="geiger">Geiger counter</option>
<option value="ping">Sonar ping</option>
<option value="chord">Chord</option>
</select>
</div>
<div class="scan-control-group">
<label for="pitch-range">Pitch range</label>
<select id="pitch-range" onchange="setPitchRange(this)">
<option value="low">Low (110 to 440 Hz)</option>
<option value="mid" selected>Medium (220 to 880 Hz)</option>
<option value="high">High (440 to 1760 Hz)</option>
</select>
</div>
</div>
<div class="scan-controls scan-controls--single">
<div class="scan-control-group">
<label for="blip-volume">Blip volume</label>
<input type="range" id="blip-volume" min="0" max="100" value="70" aria-describedby="blip-volume-display" class="slider-w110" oninput="setBlipVolume(this)"/>
<span id="blip-volume-display" aria-live="polite">70%</span>
</div>
</div>
<fieldset class="grid-marker-section">
<legend>Integer grid line markers (1 to 5)</legend>
<div class="grid-marker-row grid-marker-row--checks">
<div class="usa-checkbox">
<input class="usa-checkbox__input" type="checkbox" id="grid-markers-on" checked/>
<label class="usa-checkbox__label" for="grid-markers-on">Enable grid marker tones</label>
</div>
<div class="usa-checkbox">
<input class="usa-checkbox__input" type="checkbox" id="grid-announce-on"/>
<label class="usa-checkbox__label" for="grid-announce-on">Announce grid value to screen reader as the scan crosses each line (speech will overlap the tones)</label>
</div>
</div>
<div class="grid-marker-row grid-marker-row--controls">
<div class="scan-control-group">
<label for="grid-marker-style">Marker sound</label>
<select id="grid-marker-style">
<option value="click">Dry click</option>
<option value="lowping" selected>Low ping</option>
<option value="woodblock">Woodblock</option>
</select>
</div>
</div>
<div class="grid-marker-row grid-marker-row--controls">
<div class="scan-control-group">
<label for="grid-marker-volume">Marker volume</label>
<input type="range" id="grid-marker-volume" min="0" max="100" value="45" aria-describedby="grid-marker-volume-display" class="slider-w100" oninput="setGridMarkerVolume(this)"/>
<span id="grid-marker-volume-display" aria-live="polite">45%</span>
</div>
</div>
</fieldset>
<div id="density-notice" aria-live="polite" aria-atomic="true" hidden></div>
<noscript>
<div class="noscript-fallback-notice">
JavaScript is disabled. Sonic scan requires JavaScript to function.
</div>
</noscript>
</div>
 </div>
<script>
 var DATA_URL = "{{ '/manage/annual-assessment/agency-interactive-data.json' | relative_url }}";
</script>
<script src="{{ '/manage/section-508-assessment/interactive-agency-performance.js' | relative_url }}"></script>
