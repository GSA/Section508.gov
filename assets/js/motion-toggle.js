(() => {
  "use strict";

  const toggle = document.querySelector(".motion-toggle");
  if (!toggle || window.motionToggle) return;

  const control = toggle.closest(".motion-control");
  const { preferenceKey, motionScope } = toggle.dataset;
  const systemMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let preference = readPreference();

  function readPreference() {
    try {
      const saved = window.localStorage.getItem(preferenceKey);
      return saved === "true" ? true : saved === "false" ? false : undefined;
    } catch {
      return undefined;
    }
  }

  function reducesMotion() {
    return preference ?? systemMotion?.matches ?? true;
  }

  function getTooltip() {
    const id = toggle.getAttribute("aria-describedby");
    return id ? document.getElementById(id) : null;
  }

  function applyMotionPreference() {
    const reduce = reducesMotion();
    toggle.setAttribute("aria-checked", String(!reduce));
    const message = reduce
      ? `Animations disabled. Select to turn on animations ${motionScope}.`
      : `Animations enabled. Select to turn off animations ${motionScope}.`;
    const tooltip = getTooltip();
    if (tooltip) tooltip.textContent = message;
    else toggle.title = message;

    document.dispatchEvent(new CustomEvent("motion-preference-change", { detail: { reduce } }));
  }

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const tooltip = getTooltip();
    if (!tooltip?.classList.contains("is-set")) return;
    tooltip.classList.remove("is-visible", "is-set", "usa-tooltip__body--wrap");
    tooltip.setAttribute("aria-hidden", "true");
  });

  toggle.addEventListener("click", () => {
    preference = !reducesMotion();
    try {
      window.localStorage.setItem(preferenceKey, String(preference));
    } catch {
      // The switch still works on the current page when storage is unavailable.
    }
    applyMotionPreference();
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== preferenceKey && event.key !== null) return;
    preference = readPreference();
    applyMotionPreference();
  });
  systemMotion?.addEventListener?.("change", applyMotionPreference);

  window.motionToggle = { reducesMotion };
  applyMotionPreference();
  control.hidden = false;
})();
