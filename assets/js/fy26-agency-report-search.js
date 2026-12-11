(() => {
  "use strict";

  const search = document.querySelector("[data-agency-report-search]");
  const directory = document.getElementById("agency-report-list");
  if (!search || !directory) return;

  const input = search.querySelector("input");
  const status = search.querySelector("[role=status]");
  const divider = directory.querySelector("[data-agency-category-divider]");
  const normalize = (text) => text.trim().toLowerCase().replace(/\s+/g, " ");

  const categories = [...directory.querySelectorAll("[data-agency-category]")].map((category) => ({
    category,
    groups: [...category.querySelectorAll("ol")].map((list) => {
      const parent = list.closest("[data-parent-agency]");
      let position = list.start;
      const entries = [...list.querySelectorAll(":scope > li")].map((item) => {
        // Assign explicit positions so filtering leaves the original report numbers visible.
        if (!item.hasAttribute("value")) item.value = position;
        position = item.value + 1;
        return { item, name: normalize(item.textContent) };
      });
      return { parent, list, entries };
    })
  }));

  function filterReports(query) {
    let reportCount = 0;
    let categoryCount = 0;
    categories.forEach(({ category, groups }) => {
      let categoryReportCount = 0;
      groups.forEach(({ parent, list, entries }) => {
        // The first link under each parent heading is the parent agency's report.
        const parentMatches = parent && entries[0]?.name.includes(query);
        let groupReportCount = 0;
        entries.forEach(({ item, name }) => {
          const matches = parentMatches || name.includes(query);
          item.hidden = !matches;
          if (matches) groupReportCount += 1;
        });
        (parent ?? list).hidden = groupReportCount === 0;
        categoryReportCount += groupReportCount;
      });
      category.hidden = categoryReportCount === 0;
      if (!category.hidden) categoryCount += 1;
      reportCount += categoryReportCount;
    });
    divider.hidden = categoryCount < 2;
    return reportCount;
  }

  function updateSearch() {
    const query = normalize(input.value);
    const count = filterReports(query);
    if (!query) {
      status.textContent = "";
    } else if (count === 0) {
      status.textContent = "No agencies or components match your search.";
    } else {
      status.textContent = count === 1 ? "Showing 1 report." : `Showing ${count} reports.`;
    }
  }

  input.addEventListener("input", updateSearch);
  window.addEventListener("beforeprint", () => filterReports(""));
  window.addEventListener("afterprint", () => filterReports(normalize(input.value)));
  updateSearch();
  search.hidden = false;
})();
