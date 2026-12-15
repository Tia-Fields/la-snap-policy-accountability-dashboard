(() => {
  "use strict";

  function setupCepScenario() {
    const baseline = document.getElementById("cep-index-isp");
    const decline = document.getElementById("cep-index-drop");
    const result = document.getElementById("cep-index-result");
    const reset = document.getElementById("cep-index-reset");
    const fields = document.getElementById("cep-index-controls");
    if (!baseline || !decline || !result || !reset || !fields) return;

    const controls = [baseline, decline];
    const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
    const percent = value => format.format(value) + "%";
    const claimingShare = value => Math.min(100, value * 1.6);

    function render() {
      let invalid = false;
      for (const field of controls) {
        const valid = field.validity.valid && Number.isFinite(field.valueAsNumber);
        field.setAttribute("aria-invalid", String(!valid));
        invalid = invalid || !valid;
      }
      if (invalid) {
        result.textContent = "Enter a value from 0 to 100 in both fields, using up to one decimal place.";
        return;
      }

      const start = baseline.valueAsNumber;
      const drop = decline.valueAsNumber;
      // Subtract in tenths to keep the threshold comparisons exact.
      const end = Math.max(0, Math.round(start * 10) - Math.round(drop * 10)) / 10;
      const before = claimingShare(start);
      const after = claimingShare(end);
      const change = Math.round((before - after) * 100) / 100;
      const impact = change === 0
        ? "The share of meals claimed at the free rate stays at " + percent(before) + "."
        : "The share of meals claimed at the free rate falls from " + percent(before) +
          " to " + percent(after) + ", a drop of " + format.format(change) +
          (change === 1 ? " percentage point." : " percentage points.");

      const messages = ["Claiming ISP moves from " + percent(start) + " to " + percent(end) + ".", impact];
      if (drop > start) messages.push("The example limits the modeled ISP to 0%.");
      if (end < 25) {
        messages.push("Below 25%, a new agreement generally cannot begin. Check group eligibility, the current cycle and any grace year before using this calculation.");
      } else if (end >= 62.5) {
        messages.push("An ISP of 62.5% or higher qualifies all meals for the free rate.");
      }
      result.textContent = messages.join(" ");
    }

    for (const field of controls) field.addEventListener("input", render);
    reset.addEventListener("click", () => {
      for (const field of controls) field.value = field.defaultValue;
      render();
    });
    render();
    fields.hidden = false;
    reset.hidden = false;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupCepScenario, { once: true });
  } else {
    setupCepScenario();
  }
})();
