---
layout: page
sidenav: true
type: manage
title: Interactive Governmentwide Section 508 Agency Performance User Guide
permalink: manage/section-508-assessment/interactive-agency-performance-user-guide/
description: User Guide to the interactive governmentwide Section 508 Agency Performance scatterplot and table.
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
format: HTML
created: 2026-12-11
updated:
exclude-changelog: true
---
## What's on the chart page

The chart page is organized top-to-bottom as follows:

1. **Chart title** at the top
2. **The scatter plot chart** itself — the main visual
3. **Chart status text** — a brief live summary that updates automatically
4. **Fiscal year comparison controls** —  the "Compare" dropdowns for selecting which years to display, plus checkboxes to Show quadrants and Show governmentwide averages on chart
5. **Chart tools tabs** — four tabs: Chart description, Data table, Sound navigation, and Sonic scan
6. **Tool panel** — the content area below the tabs that shows whichever tab you select (description, table, sound settings, or scan controls)

Each section's controls are kept together with clear labels so you can quickly find what you're looking for.

## Quick start

The Interactive Agency Performance chart compares federal agencies on two accessibility measures across fiscal years. Here's how to use it in under a minute:

- **To see a specific agency's outcomes:** Hover your mouse over a dot, or press Tab to move through dots with the keyboard. The agency name and both scores - appear.
- **To compare two fiscal years:** Both are selected by default. Use the "Compare" dropdowns to pick different years. Dashed arrows show how each agency moved between the two years.
- **To focus on specific agencies:** Open the Data table tab, then uncheck agencies you don't want to see. The chart updates instantly.
- **To hear the data (sonification):** Open the Sound navigation tab. Each dot now plays a tone when focused — pitch = Conformance score, left/right stereo = Implementation score, tone quality = fiscal year.
- **To scan all agencies at once with sound:** With sound navigation on, open the Sonic scan tab, then select "Start scan." The chart plays every dot as a quick audio sweep.

<div class="grid-col-12 summary-box"><strong>Tip:</strong>
The four tool tabs act as toggles. Selecting a tab opens its panel; selecting the same tab again closes it and returns you to a clean chart view.</div>

<p>Refer to each <a href="{{site.baseurl}}/manage/section-508-assessment/">FY's Annual Section 508 Assessment Report and Methodologies</a>. </p>

The sections below go deeper on each feature.

---

## What this chart shows

The chart plots every federal agency as a dot on a two-dimensional grid:

- **Horizontal axis (Accessibility Implementation):** How thoroughly the agency has put accessibility practices into day-to-day operations. Higher is more mature practice.
- **Vertical axis (Accessibility Conformance):** How well the agency's digital content meets Section 508 technical standards. Higher is more compliant content.

Both scores run from **0 (lowest) to 5 (highest).**

Each dot's **shape and color** indicate which fiscal year it represents. When you compare two years, you see each agency's dot twice - once for each year - connected by a dashed arrow showing the direction of change.

### Why two scores instead of one?

An agency can score very differently on these two measures. For example, an agency might have a thorough accessibility program on paper (high Implementation) but still ship content with technical defects (low Conformance). The two-axis view makes these patterns visible.

---

## Reading the chart

### The four quadrants

Check "Show quadrants" (in the fiscal year comparison controls) to overlay four performance zones. The chart divides at the midpoint of each axis (2.5):

- **Quadrant I - Lower / Lower (bottom-left):** Agencies with both lower Implementation and lower Conformance. These agencies have the most room to grow in both dimensions.
- **Quadrant II - Lower Impl, Higher Conf (top-left):** Agencies that produce accessible content but haven't institutionalized the practices.
- **Quadrant III - Higher / Higher (top-right):** Agencies strong in both practice and output. This is the target zone.
- **Quadrant IV - Higher Impl, Lower Conf (bottom-right):** Agencies with mature programs that aren't yet translating to accessible content.

When quadrants are shown, each dot's screen reader announcement includes its quadrant classification.

### The dashed arrows (two-year view)

When two fiscal years are selected, each agency shows two dots connected by a dashed arrow. The arrow points **from the earlier year toward the later year**. A short arrow means little change; a long arrow means significant movement. An arrow pointing up and to the right means the agency improved on both measures.

### Governmentwide averages

Check "Show governmentwide averages on chart" (in the fiscal year comparison controls) to display a larger labeled marker for each fiscal year's average across all agencies. This marker uses the same shape and color as the year's regular dots, but with a visible outline and the year label (e.g., "FY26 Avg") beside it. It helps you quickly see which agencies are above or below average, and whether the overall government has moved year over year.

---

## Comparing fiscal years

Use the **Compare** dropdowns:

- **First dropdown ("Compare: ___"):** Primary year to display. Required.
- **Second dropdown ("to ___"):** Second year for comparison, OR "None (single year view)" to show only one year at a time.

If you accidentally pick the same year in both, the chart auto-corrects to the next available year.

When you change years, the chart redraws, the data table updates its columns, and the text description regenerates.

---

## The data table

Open the **Data table** tab to open a sortable, searchable table below the chart. The table has these columns:

- **Select to display:** A checkbox for each agency. Uncheck to hide an agency from the chart.
- **Agency:** The agency name.
- **[Year A] Conformance / Implementation:** First selected year's scores.
- **[Year B] Conformance / Implementation:** Second selected year's scores (when comparing two years).
- **Conformance Change / Implementation Change:** Year-over-year deltas, with up/down indicators. Only shown in two-year view.
- **Historical scores (all years):** All available scores for all years in the dataset, as a condensed string.

### Sorting

Select any column header to sort. Select again to reverse the sort direction. Keyboard users can press Enter or Space on a header. The current sort state is announced to screen readers.

The "Select to display" column sorts checked agencies first (ascending) or unchecked first (descending).

### Searching

Type in the "Search agencies" box to filter the table. The search matches any part of the agency name (case-insensitive). The chart updates in sync - hidden rows also hide their dots. Clear the search to show everything again.

### Select all / Deselect all

Buttons above the table let you quickly show or hide every agency.

### Download as a spreadsheet

Select **Download CSV (current view)** to export the table as a CSV file you can open in Excel, Google Sheets, Numbers, or any spreadsheet application. The export reflects your current view — if a search filter is active, only matching agencies are included. For step-by-step details and what each column contains, see "I want to export the data to a spreadsheet" under Common tasks.

---

## Keyboard navigation

Everything in the chart is operable without a mouse. Press **Tab** from any starting point to move through the controls. The four tool tabs are reached with Tab; press Enter or Space to open the selected tab's panel (and again to close it).

### Chart dots (when a dot has focus)
<table id="key-and-action" class="usa-table usa-table--borderless usa-table--striped striped margin-bottom-2">
  <caption>Table 1: Keyboard navigation</caption>
  <thead>
    <tr>
      <th scope="col">Key</th>
      <th scope="col">Action</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Tab/Shift + Tab</th>
      <td>Move to the next or previous dot in the current tab order</td>
    </tr>
        <tr>
      <th scope="row">Left, Right, Up, and Down arrows</th>
      <td>Jump to the nearest dot in that direction</td>
    </tr>
        <tr>
      <th scope="row">Home/End</th>
      <td>Jump to the first or last dot in the current tab order</td>
    </tr>
        <tr>
      <th scope="row">Enter/Space</th>
      <td>Replay the dot's tone and re-announce the agency and scores</td>
    </tr>
        <tr>
      <th scope="row">Escape</th>
      <td>Dismiss the on-screen focus label and release focus from the chart. (Escape also dismisses a hover tooltip.)</td>
    </tr>
  </tbody>
</table>

### Tab order options

The "Chart dot tab order" dropdown at the top of the chart controls how Tab moves between dots:

- **Top to bottom, left to right (default):** Follows visual screen position. Each dot is its own tab stop based on where it sits on screen. If an agency's two year-dots are far apart on the chart (because the agency changed significantly), tabbing will visit them at different times, with other agencies' dots in between. Use arrow keys for spatial jumps if you want to compare the same agency across years directly.
- **Match current table order:** Follows the sort order of the data table. Both year-dots for the same agency appear consecutively in tab order.
- **By Conformance score (highest first):** Tabs through dots in descending Conformance order.
- **By Implementation score (highest first):** Tabs through dots in descending Implementation order.

The arrow keys always work by spatial proximity regardless of tab order setting.

---
## Reduced-motion ("calm") mode
If your operating system or browser is set to **reduce motion**, the chart automatically adjusts to a calmer experience and shows a "Calm audio mode active" notice. You don't need to turn anything on — it's detected automatically. When calm mode is active:

- **The sonic scan line moves in steps instead of gliding.** Rather than sweeping smoothly across the chart, the scan line jumps between the integer grid lines (1, 2, 3, 4, 5).
- **Scan defaults are gentler.** Scan speed defaults to Slow, the blip style defaults to the softer Sonar ping, and the blip and grid-marker volumes start lower.
- **Timing is more relaxed.** On-screen value indicators stay visible a little longer, and the "Summary sweep" runs at 2.5 seconds instead of 1.5.
- **"Jump to chart"** scrolls instantly rather than animating.

You can still change any of these settings manually — calm mode only changes the starting defaults, not your ability to adjust them. If you prefer the full-motion experience, update your system's reduced-motion setting and reload the page.

---
## Sound navigation (sonification)

When you open the **Sound navigation** tab, the chart becomes an audio instrument. Each dot plays a short tone when focused. The sound encodes the data.

**Turning sound on and off:** Opening the Sound navigation tab enables audio. To **turn sound off**, select the Sound navigation tab again to close it — this disables sonification and stops any running scan. (You can also drag the master Volume slider to 0 to silence output while keeping the panel open.)
### What each cue represents

<table id="sound-cues" class="usa-table usa-table--borderless usa-table--striped striped margin-bottom-2">
  <caption>Table 2: Sound Cues</caption>
  <thead>
    <tr>
      <th scope="col">Audio Cue</th>
      <th scope="col">Encodes</th>
      <th scope="col">How it changes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Pitch (low to high)</th>
      <td>Conformance score</td>
    <td>Low score plays a low note; high score plays a high note</td>
    </tr>
        <tr>
      <th scope="row">Stereo pan (left to right)</th>
      <td>Implementation score</td>
        <td>Low score plays in the left ear; high score plays in the right ear </td>
    </tr>
        <tr>
      <th scope="row">Timbre (tone quality)</th>
      <td>Fiscal year identity</td>
        <td>Each year gets a distinct waveform/harmonic combination</td>
    </tr>
        <tr>
      <th scope="row">Micro-pitch offset (plus or minus 8 cents per year)</th>
      <td>Year disambiguation</td>
        <td>Prevents simultaneous blips from blending; too small to sound like a "wrong note"</td>
    </tr>
  </tbody>
</table>

### How the audio works (the technical bit)

**Pitch mapping.** The chart uses a logarithmic pitch range. In the default "Medium" range, Conformance 0 plays 220 Hz (A3) and Conformance 5 plays 880 Hz (A5) - a two-octave span. You can switch to Low (110-440 Hz) or High (440-1760 Hz) ranges in the Sonic scan panel.

**Stereo panning.** Implementation 0 pans fully left; Implementation 5 pans fully right; Implementation 2.5 is dead center. This works best with headphones but is also audible on stereo speakers.

**Timbre per year.** Because pitch is already used to encode Conformance, we can't use pitch (or octave shifts) to indicate year - doing so would corrupt the Conformance mapping. Instead, each fiscal year is assigned a distinct timbre profile that scales to any number of years:

- **1st year selected:** Pure sine tone (soft, round)
- **2nd year:** Bright triangle tone (slightly edgy)
- **3rd year:** Sine with soft harmonic (fuller sine)
- **4th year:** Triangle with harmonic
- **5th+ years:** Doubled-harmonic variants

The on-screen "Current year to tone mapping" legend inside the Sound navigation panel shows which timbre is active for each selected year. It updates automatically when you change year selections.

**Micro-pitch offset.** On top of the timbre differences, each year's tones are shifted by a tiny amount (plus or minus 8 cents per step, where 100 cents = one semitone). This is well below the threshold of hearing a note as "wrong" or "out of tune" - but it's enough to prevent two blips at the exact same pitch and position from phase-canceling into a single blended tone. The first year uses no offset (reference pitch); subsequent years alternate above and below.

**Tie separation.** During sonic scan, if two or more data points would play within 40 milliseconds of each other (effectively simultaneous to the ear), the second is automatically delayed by about 60 milliseconds so you can hear both. For denser overlaps, additional spacing is added. A notice appears on screen when clusters are detected.

**Governmentwide average tone.** The average marker plays a longer two-note chime (base note plus a perfect fifth), stereo-panned by its Implementation score just like regular dots.

### Preview a year's sound

In the "Current year to tone mapping" area of the Sound navigation panel, each fiscal year has a small purple play button on the right. Select this button to hear a sample of that year's sound — three tones (low pitch panned left, mid pitch centered, high pitch panned right) that demonstrate both the pitch mapping and the stereo panning for that year.

Hover your mouse over the button, or Tab to it with the keyboard, to see a tooltip showing which year it previews.

The preview tones use the same timbre (sound quality) that will play when you focus a dot of that year.

### Guidance when a scan starts

When you start a sonic scan, a yellow hint appears below the scan buttons: "Watch the chart to see the scan line sweep across." A "Jump to chart" link in the hint scrolls the chart into view if you aren't already looking at it. The hint disappears when the scan completes or is stopped.

Screen reader users hear the same guidance announced as part of the scan-start message.

### Volume controls

A master Volume slider is in the Sound navigation panel. During sonic scan, you also get a separate Blip volume slider and a Grid marker volume slider so you can balance the three sound layers independently.

---

## Sonic scan (automated audio sweep)

While sound navigation plays one dot at a time on focus, **sonic scan** sweeps across the entire chart automatically, playing every visible agency as an audio blip in sequence. Great for getting a quick overview of the whole dataset by ear.

Open the **Sonic scan** tab (it becomes available once sound navigation is enabled). If the tab appears grayed out, open the Sound navigation tab first.

**A note for screen reader users:** During the sweep, the chart intentionally stays quiet so spoken announcements don't mask the tones. Setup information is spoken just before the scan, and a summary is spoken when it finishes. The same data is always available in the data table.

### Scan controls

<table id="scan-controls" class="usa-table usa-table--borderless usa-table--striped striped margin-bottom-2">
  <caption>Table 3: Scan Controls</caption>
  <thead>
    <tr>
      <th scope="col">Control</th>
      <th scope="col">What it does</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Scan axis</th>
      <td>X (left to right) scans by Implementation; Y (bottom to top) scans by Conformance; Both scans diagonally through the data</td>
    </tr>
     <tr>
      <th scope="row">Data set</th>
      <td>Which year(s) to include - all selected years, or just one specific year. Options update automatically based on which years are currently selected in the Compare dropdowns above the chart.</td>
    </tr>
     <tr>
      <th scope="row">Speed</th>
      <td>Slow (12 seconds), Medium (7 seconds), or Fast (3 seconds) total scan time</td>
    </tr>
     <tr>
      <th scope="row">Blip style</th>
      <td>Geiger counter (short filtered noise), Sonar ping (clean sine), or Chord (richer stacked tone)</td>
    </tr>
     <tr>
      <th scope="row">Pitch range</th>
      <td>Low, Medium, or High frequency range for the mapping</td>
    </tr>
     <tr>
      <th scope="row">Blip volume/Marker volume</th>
      <td>Independent volume adjustments for the two sound layers</td>
    </tr>
  </tbody>
</table>


### Grid marker tones

Separately from the data blips, the scan can play a distinct tone each time it crosses an integer grid line (1, 2, 3, 4, 5). This gives you an audible "ruler" during the scan so you can judge where a blip falls on the axis. Three marker sounds are available:

- **Dry click:** Short noise burst, like a metronome
- **Low ping:** A clean low sine tone (default)
- **Woodblock:** A filtered noise burst with a wooden character

When grid markers are enabled, you also have the option "Announce grid value to screen reader" - this reads the axis label and value (e.g., "Implementation 2") as each marker plays. Useful for exact value reference; turn off if the announcements interrupt the audio flow.

### Scan actions

- **Start scan** - begins the automated sweep
- **Stop** - ends the scan immediately
- **Pause** / **Resume** - hold and continue
- **Replay last 5 seconds** - replays the final portion of the previous scan
- **Summary sweep** - a very fast 1.5-second pass (2.5 seconds in calm mode) that gives you the "gestalt" of the whole dataset at a glance

### Lead-in announcement

When you start a scan, a brief spoken message confirms the scan has started and reminds you that each fiscal year plays a distinct tone. The full year-to-tone mapping is listed on screen in the Sound navigation panel under "Current year to tone mapping." The tones begin a couple of seconds after this message so it doesn't play over them.

### Density notice

If the scan detects clusters of 3+ data points very close together, a notice appears on screen listing the dense regions (e.g., "4 agencies near Implementation 2.0"). Blips in dense clusters are automatically spread slightly in time so each remains distinguishable. (Cluster detail is shown visually and recapped in the completion summary; it is not spoken during the sweep, to avoid talking over the tones.)
---

## Text description of the chart

Open the **Chart description** tab to view a comprehensive text summary of what the chart is currently showing — score ranges, averages, quadrant distribution, year-over-year change counts, top and bottom performers, most-improved agencies, trend observations, and historical score snapshots. The description updates automatically whenever you change years, toggle governmentwide averages, or add/remove agencies.

This panel is designed for:
- Screen reader users who want a quick summary without navigating every dot
- Anyone who wants to copy chart insights into a report or email
- Analysts who want to see patterns the dots alone don't highlight

---

## Common tasks

### "I want to see how a specific agency has changed year over year"

1. Open the **Data table** tab and search for the agency name.
2. Look at the Conformance Change and Implementation Change columns — up arrows indicate improvement; down arrows indicate decline.
3. On the chart, find the dashed arrow connecting the agency's two year-dots. The direction tells you which dimension moved.

### "I want to see only the top-performing agencies"

1. Open the **Data table** tab.
2. Select the Conformance (or Implementation) column header to sort descending.
3. Select "Deselect all," then re-check only the top agencies you want to see.

### "I want to know how my agency compares to the governmentwide average"

1. Check "Show governmentwide averages on chart" in the fiscal year comparison controls.
2. The year's average marker appears as a labeled, outlined shape at the governmentwide average position.
3. Your agency's dot is above the marker if it exceeds the average, below if it trails.

### "I want to hear patterns in the data instead of looking"

1. Open the "Sound navigation" tab.
2. For agency-by-agency exploration: Tab through the dots. Each plays a tone encoding its position.
3. For the whole dataset at once: Open the Sonic scan tab, then select "Start scan."
4. For a quick overview: Select "Summary sweep" for a 1.5-second gestalt pass.

### "I want to export the data to a spreadsheet"

1. Open the **Data table** tab.
2. Optionally filter or search to narrow down which agencies you want.
3. Select "Download CSV (current view)."
4. The file downloads with today's date in the filename (for example, `agency-accessibility-data-2026-10-20.csv`).
5. Open the file in Excel, Google Sheets, Numbers, or any spreadsheet application.

The downloaded file includes every row in the data table, including:

- The agency name
- Whether each agency is currently shown on the chart ("Yes" or "No")
- Scores for each currently-selected fiscal year
- Year-over-year change (when comparing two years)
- Full historical scores across all available years

If you've applied a search filter, only matching rows are exported. If you want to export the entire dataset regardless of your current view, clear the search filter first and then download.

### "I want to print the data"

The data table displays all underlying numbers. Use your browser's standard print function (Ctrl+P) to print either the whole page or just the table.

### "I want to preview what a specific fiscal year sounds like before scanning"

1. Open the **Sound navigation** tab.
2. Find the "Current year to tone mapping" section in the panel.
3. Select the purple play button next to any year.
4. You hear a three-tone sample demonstrating that year's unique sound.

Each year uses a different timbre (tone quality) so you can distinguish them during a scan. Previewing helps you train your ear to recognize each year's sound before running a full scan.

---

## Troubleshooting

### The chart shows "Loading agency data..." and never changes

The data file didn't load. This usually means:
- You're viewing the file directly without a web server (open it via your site's URL, not as a local file)
- The data file is missing or in the wrong location
- A network error occurred

Contact your site administrator if the issue persists.

### "Could not load agency data" red error box

The data file was reached but couldn't be read. The file may be malformed JSON. Contact your site administrator.

### I enabled sound but hear nothing

- Check your system volume and browser tab mute status
- Select somewhere on the page before enabling sound (some browsers require a user interaction before allowing audio)
- Try a different browser if the issue persists (Chrome, Firefox, Safari, and Edge are all supported)

### Sonic scan tab is grayed out

You must select "Enable sound navigation" first. The sonic scan requires audio to be initialized.

### The dots overlap and I can't tell them apart

- Zoom your browser in (Ctrl+Plus) to make dots more distinguishable
- Hover for the tooltip, or Tab for the focus label - each shows the exact agency and scores
- Enable sound navigation and use the audio to disambiguate - simultaneous overlapping dots play distinguishable tones based on year timbre

### Chart description isn't updating

The description regenerates automatically after a short pause (about 300 milliseconds) following any change. If it seems stuck, change a year selection and change it back — any data change regenerates the description.

---

## Understanding the underlying data

The chart draws from a single JSON file (`agency-interactive-data.json`) stored on GSA's site. This file contains:

- A list of fiscal years in the dataset
- Governmentwide averages for each year
- Each agency's scores for each year

If an agency has no data for a specific fiscal year, that year is simply omitted from its record and no dot appears for that year on the chart.

### Requesting a correction or new data

To request a change to an agency's scores, a new fiscal year's data, or a new agency's addition, contact GSA with:

- The agency name as it should appear in the chart
- The fiscal year
- The Conformance score (0-5, two decimal places)
- The Implementation score (0-5, two decimal places)
- Source and date of the data

### Who sees what

The chart displays publicly available scoring information. Nothing in the chart or data file is restricted or privileged. There is no server-side processing - all interaction happens in the user's browser.

---

## Glossary

- **Conformance:** Technical compliance of digital content with Section 508 standards. A score of 5 means fully conformant content.
- **Implementation:** Maturity of the agency's accessibility program - policies, training, procurement, testing processes. A score of 5 means a comprehensive, embedded program.
- **Section 508:** The federal law (29 U.S.C. 794d) requiring federal agencies' electronic and information technology to be accessible to people with disabilities.
- **Sonification:** Using audio instead of (or in addition to) visuals to represent data.
- **Timbre:** The "color" or quality of a sound - the thing that makes a flute sound different from a trumpet even when both play the same note at the same volume.
- **Stereo pan:** How much of a sound comes from the left speaker versus the right. Used here to represent left-to-right position on the chart.
- **Cents:** A musical unit for measuring pitch differences. 100 cents equals one semitone (the distance between two adjacent piano keys). 1200 cents equals one octave. The term dates to the 1800s and is standard in music theory, audio engineering, and sonification research.
  - **How we use it:** Each fiscal year's sonification pitch is shifted by a small amount — zero cents for the first year, plus or minus 8 cents for subsequent years, up to plus or minus 32 cents for an 8-year dataset.
  - **Why plus or minus 8 cents specifically:** Shifts smaller than about 20 cents are below the threshold at which most listeners perceive a note as "out of tune" or "wrong." But even 8 cents is enough to prevent two simultaneous tones from phase-blending into a single sound. In short: small enough that the Conformance pitch mapping still reads correctly, large enough that overlapping blips remain distinguishable.
- **ARIA live region:** An HTML element whose contents are automatically read aloud by screen readers when they change. Used here for state-change announcements.
- **Quadrant:** One of four performance zones defined by splitting both axes at the midpoint (2.5).
