(() => {
  "use strict";

  if (window.fy26ReportAnimation) return;

  const activeAnimations = new Set();
  const visibilityAnimations = new Set();

  function reducesMotion() {
    return window.motionToggle?.reducesMotion() ?? true;
  }

  document.addEventListener("motion-preference-change", (event) => {
    const { reduce } = event.detail;
    visibilityAnimations.forEach((syncObservation) => syncObservation(reduce));
    if (reduce) activeAnimations.forEach((finish) => finish());
  });

  function setSegmentFill(bars, amount, max) {
    bars.forEach((bar, i) => {
      const fill = Math.min(100, Math.max(0, (amount * bars.length / max - i) * 100));
      bar.style.setProperty("--segment-value", `${fill}%`);
    });
  }

  function animateSweep(delay, update, duration = 2000) {
    if (reducesMotion()) {
      update(1, 1, 1);
      return;
    }

    const riseDuration = duration * 0.475;
    const fallStart = duration - riseDuration;
    let timer;
    let frameId;
    const finish = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frameId);
      activeAnimations.delete(finish);
      update(1, 1, 1);
    };
    activeAnimations.add(finish);

    const draw = (elapsed) => {
      const rise = Math.min(elapsed / riseDuration, 1);
      const fall = Math.max(0, (elapsed - fallStart) / riseDuration);
      update(rise, fall, elapsed / duration);
    };
    draw(0);
    const start = () => {
      const started = performance.now();
      const frame = (now) => {
        const elapsed = now - started;
        if (elapsed >= duration) {
          finish();
        } else {
          draw(elapsed);
          frameId = requestAnimationFrame(frame);
        }
      };
      frameId = requestAnimationFrame(frame);
    };
    if (delay) timer = setTimeout(start, delay);
    else start();
  }

  function animateWhenVisible(groups, delay = 500, duration) {
    if (!groups.size || !("IntersectionObserver" in window)) return;

    const pending = new Map();
    let paused;
    const stopObserving = (target) => {
      observer.unobserve(target);
      groups.delete(target);
      if (!groups.size) visibilityAnimations.delete(syncObservation);
    };
    const observer = new IntersectionObserver((entries) => {
      if (reducesMotion()) return;
      entries.forEach(({ target, intersectionRatio, boundingClientRect, rootBounds }) => {
        const bars = groups.get(target);
        if (!bars) return;
        if (rootBounds && boundingClientRect.height > rootBounds.height) {
          clearTimeout(pending.get(target));
          pending.delete(target);
          bars.forEach(({ score, display }) => display(score));
          stopObserving(target);
          return;
        }
        if (intersectionRatio < 1) {
          clearTimeout(pending.get(target));
          pending.delete(target);
        } else if (!pending.has(target)) {
          pending.set(target, setTimeout(() => {
            pending.delete(target);
            if (reducesMotion()) return;
            const { top, bottom, left, right } = target.getBoundingClientRect();
            if (top < 0 || left < 0 || bottom > window.innerHeight || right > window.innerWidth) return;
            stopObserving(target);
            animateSweep(0, (rise, fall, progress) => bars.forEach(({ score, display, maximum = 100 }) => {
              const value = score === maximum
                ? score * progress
                : maximum * rise - (maximum - score) * fall;
              display(value);
            }), duration);
          }, delay));
        }
      });
    }, { threshold: 1 });
    function syncObservation(reduce) {
      if (paused === reduce) return;
      paused = reduce;
      if (paused) {
        observer.disconnect();
        pending.forEach((timer) => clearTimeout(timer));
        pending.clear();
      }
      groups.forEach((bars, target) => {
        bars.forEach(({ score, display }) => display(paused ? score : 0));
        if (!paused) observer.observe(target);
      });
    }
    visibilityAnimations.add(syncObservation);
    syncObservation(reducesMotion());
  }

  function showFinalReadingValuesInPrint(groups) {
    if (!document.querySelector(".fy26-reading-view") || !groups.size) return;

    const entries = Array.from(groups.values()).flat();
    let printing = false;
    entries.forEach((entry) => {
      const display = entry.display;
      entry.display = (current) => display(printing ? entry.score : current);
    });
    window.addEventListener("beforeprint", () => {
      printing = true;
      entries.forEach(({ score, display }) => display(score));
    });
    window.addEventListener("afterprint", () => { printing = false; });
  }

  function animateCounters(selector) {
    const metrics = new Map();

    document.querySelectorAll(selector).forEach((amount) => {
      const card = amount.closest(".summary-box");
      if (!card) return;
      const reportedValue = amount.textContent.trim();
      const parts = reportedValue.split(/(\d[\d,]*(?:\.\d+)?)/);
      const counters = parts.map((part, i) => {
        if (i % 2 === 0) return () => part;
        const value = Number(part.replaceAll(",", ""));
        const precision = part.split(".")[1]?.length ?? 0;
        const formatter = new Intl.NumberFormat("en-US", {
          minimumFractionDigits: precision,
          maximumFractionDigits: precision
        });
        return (progress) => formatter.format(value * progress);
      });

      const reported = document.createElement("span");
      reported.className = "usa-sr-only";
      reported.textContent = reportedValue;
      amount.setAttribute("aria-hidden", "true");
      amount.after(reported);
      metrics.set(card, [{
        score: 1,
        maximum: 1,
        display(progress) {
          amount.textContent = counters.map((format) => format(progress)).join("");
        }
      }]);
    });

    showFinalReadingValuesInPrint(metrics);
    animateWhenVisible(metrics, 200);
  }

  function initializeAtAGlance() {
    if (!document.getElementById("donuts")) return;

    const groups = new Map();
    const add = (card, score, maximum, display) => {
      groups.set(card, [{ score, maximum, display }]);
    };

    function exposeReportedValue(amount, useChartLabel = false) {
      amount.setAttribute("aria-hidden", "true");
      if (useChartLabel) return;
      const reported = document.createElement("span");
      reported.className = "usa-sr-only";
      reported.textContent = amount.textContent;
      amount.after(reported);
    }

    document.querySelectorAll("[data-respondent-count]").forEach((amount) => {
      const score = Number(amount.textContent);
      exposeReportedValue(amount);
      add(amount.parentElement, score, score, (current) => {
        amount.textContent = Math.round(current).toLocaleString("en-US");
      });
    });

    document.querySelectorAll("#indices .index-card").forEach((card) => {
      const meter = card.querySelector(".five-part-progress");
      const amount = card.querySelector(".index-card__score > span");
      const score = Number(meter.getAttribute("aria-valuenow"));
      const maximum = Number(meter.getAttribute("aria-valuemax"));
      const bars = Array.from(meter.children, (segment) => {
        const bar = segment.firstElementChild || document.createElement("span");
        bar.className = "five-part-progress__fill";
        if (!bar.parentElement) segment.append(bar);
        return bar;
      });
      exposeReportedValue(amount);
      add(card, score, maximum, (current) => {
        setSegmentFill(bars, current, maximum);
        amount.textContent = current.toFixed(2);
      });
    });

    document.querySelectorAll("#top-viewed-type .top-viewed-card").forEach((card) => {
      const meter = card.querySelector(".top-viewed-card__progress");
      const amount = card.querySelector(".top-viewed-card__percentage");
      const bar = meter.firstElementChild;
      const score = Number(meter.getAttribute("aria-valuenow"));
      exposeReportedValue(amount, true);
      add(card, score, 100, (current) => {
        bar.style.width = `${current}%`;
        amount.textContent = `${Math.round(current)}%`;
      });
    });

    document.querySelectorAll("#donuts .donut").forEach((chart) => {
      const amount = chart.firstElementChild;
      const score = Number.parseFloat(chart.style.getPropertyValue("--donut-value"));
      add(chart, score, 100, (current) => {
        chart.style.setProperty("--donut-value", `${current}%`);
        amount.textContent = `${Math.round(current)}%`;
      });
    });

    showFinalReadingValuesInPrint(groups);
    animateWhenVisible(groups);
  }

  function initializeFigures() {
    const figures = "#figure-2, #figure-3, #figure-4, #figure-7, #figure-8, #figure-9, #figure-11, #figure-12, #figure-13";
    const groups = new Map();
    const printValues = [];
    let printing = false;

    document.querySelectorAll("[data-fy26-scatter]").forEach((scatter) => {
      const trendClip = scatter.querySelector("[data-trend-clip]");
      const chartWidth = Number(trendClip.getAttribute("width"));
      const sweepStart = Number(trendClip.dataset.sweepStart);
      const points = Array.from(scatter.querySelectorAll("[data-scatter-points] circle"));
      const display = (current) => {
        const progress = printing ? 1 : current;
        const visibleCount = Math.floor(points.length * progress);
        trendClip.setAttribute("width", sweepStart + (chartWidth - sweepStart) * progress);
        points.forEach((point, index) => {
          point.style.visibility = index < visibleCount ? "" : "hidden";
        });
      };
      groups.set(scatter, [{ score: 1, maximum: 1, display }]);
      printValues.push(() => display(1));
    });

    const programSweep = document.querySelector("#figure-5-sweep circle");
    if (programSweep) {
      const total = Number(programSweep.getAttribute("pathLength"));
      const labels = Array.from(programSweep.closest("figure").querySelectorAll("[data-slice-start]"), (label) => ({
        label,
        start: Number(label.dataset.sliceStart),
        end: Number(label.dataset.sliceEnd)
      }));
      const display = (current) => {
        const visible = printing ? total : current;
        programSweep.setAttribute("stroke-dasharray", `${visible} ${total}`);
        labels.forEach(({ label, start, end }) => {
          const progress = (visible - start) / (end - start);
          label.style.opacity = progress >= 1 ? "" : String(Math.max(0, progress));
        });
      };
      groups.set(programSweep.ownerSVGElement, [{ score: total, maximum: total, display }]);
      printValues.push(() => display(total));
    }

    document.querySelectorAll(figures).forEach((figure) => {
      figure.querySelectorAll(".stacked-bar--rounded").forEach((bar) => {
        const segments = Array.from(bar.children, (segment) => ({
          fill: segment.firstElementChild,
          width: Number.parseFloat(segment.style.width)
        })).filter(({ fill, width }) => fill && width > 0);
        if (!segments.length) return;

        const total = segments.reduce((sum, { width }) => sum + width, 0);
        const display = (current) => {
          let remaining = current;
          segments.forEach(({ fill, width }) => {
            // Keep the final widths and gaps in place throughout the reveal.
            const complete = printing || current >= total || remaining >= width;
            const visible = complete ? 100 : 100 * Math.max(0, remaining) / width;
            fill.style.width = `${visible}%`;
            fill.style.visibility = visible > 0 ? "" : "hidden";
            remaining -= width;
          });
        };
        groups.set(bar, [{ score: total, maximum: total, display }]);
        printValues.push(() => display(total));
      });

      figure.querySelectorAll(".five-part-progress").forEach((meter) => {
        const amount = meter.nextElementSibling;
        const reported = amount?.textContent.trim() || "";
        const match = reported.match(/^(\d+(?:\.(\d+))?)(%)?$/);
        if (!match || meter.children.length !== 5) return;

        const score = Number(match[1]);
        const maximum = Number(meter.getAttribute("aria-valuemax")) || (match[3] ? 100 : 5);
        const precision = match[2]?.length ?? 0;
        const suffix = match[3] || "";
        const firstFill = meter.querySelector(".five-part-progress__fill");
        const bars = Array.from(meter.children, (segment) => {
          const existing = segment.firstElementChild;
          if (existing) return existing;
          const fill = firstFill?.cloneNode(false) || document.createElement("span");
          fill.classList.add("five-part-progress__fill");
          fill.style.setProperty("--segment-value", "0%");
          segment.append(fill);
          return fill;
        });

        amount.setAttribute("aria-hidden", "true");
        if (meter.getAttribute("aria-hidden") === "true") {
          const accessibleAmount = document.createElement("span");
          accessibleAmount.className = "usa-sr-only";
          accessibleAmount.textContent = reported;
          amount.after(accessibleAmount);
        }
        const display = (current) => {
          const value = printing ? score : current;
          setSegmentFill(bars, value, maximum);
          amount.textContent = `${value.toFixed(precision)}${suffix}`;
        };
        groups.set(meter.parentElement, [{ score, maximum, display }]);
        printValues.push(() => display(score));
      });
    });

    if (!printValues.length) return;

    window.addEventListener("beforeprint", () => {
      printing = true;
      printValues.forEach((restore) => restore());
    });
    window.addEventListener("afterprint", () => { printing = false; });

    animateWhenVisible(groups);
  }

  window.fy26ReportAnimation = { animateSweep, animateWhenVisible, animateCounters, setSegmentFill };
  initializeAtAGlance();
  initializeFigures();
  animateCounters("[data-who-responded-count], #recent-efforts-at-a-glance .summary-box .text-bold");
})();
