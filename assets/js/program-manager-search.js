(() => {
  "use strict";

  const search = document.getElementById("pm-search");
  const directory = document.getElementById("pm-directory");
  if (!search || !directory) return;

  const input = search.querySelector("input");
  const status = search.querySelector("[role=status]");
  const normalize = (text) => text.trim().toLowerCase().replace(/\s+/g, " ");

  // Markdown renders headings and contacts as siblings. Rebuild the hierarchy
  // once so a matching component keeps its agency and section headings visible.
  const divider = directory.querySelector("[data-section-divider]");
  const sections = [];
  const parents = { 1: { children: sections } };
  let entry;
  for (const element of directory.children) {
    if (element === divider) continue;
    if (element.matches("h2, h3, h4, h5")) {
      const level = Number(element.tagName[1]);
      entry = { heading: element, name: normalize(element.textContent), details: [], children: [] };
      parents[level - 1].children.push(entry);
      parents[level] = entry;
    } else if (entry) {
      entry.details.push({ element, text: normalize(element.textContent) });
    }
  }

  function filterEntry(entry, query, showAll = false) {
    const nameMatches = showAll || entry.name.includes(query);
    const showDetails = nameMatches || entry.details.some(({ text }) => text.includes(query));
    entry.details.forEach(({ element }) => { element.hidden = !showDetails; });
    let visible = showDetails;
    for (const child of entry.children) {
      if (filterEntry(child, query, nameMatches)) visible = true;
    }
    entry.heading.hidden = !visible;
    return visible;
  }

  function filterDirectory(query) {
    let count = 0;
    let visibleSections = 0;
    for (const section of sections) {
      const matches = section.children.filter((agency) => filterEntry(agency, query));
      section.heading.hidden = matches.length === 0;
      if (matches.length) visibleSections++;
      count += matches.length;
    }
    if (divider) divider.hidden = visibleSections < 2;
    return count;
  }

  function updateSearch() {
    const query = normalize(input.value);
    const count = filterDirectory(query);
    if (!query) status.textContent = "";
    else if (!count) status.textContent = "No matches found. Try another name or email address.";
    else status.textContent = count === 1 ? "Showing 1 agency." : `Showing ${count} agencies.`;
  }

  input.addEventListener("input", updateSearch);
  window.addEventListener("beforeprint", () => filterDirectory(""));
  window.addEventListener("afterprint", updateSearch);
  updateSearch();
  search.hidden = false;
})();
