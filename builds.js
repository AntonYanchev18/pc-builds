// builds.js
(() => {
  const filtersRoot = document.getElementById("filters");
  const cards = Array.from(document.querySelectorAll(".build-card"));
  const resultsCount = document.getElementById("resultsCount");
  const emptyState = document.getElementById("emptyState");
  const resetBtn = document.getElementById("resetFilters");

  if (!filtersRoot || cards.length === 0) return;

  const state = { goal: "all", budget: "all" };

  const setActive = (chipsEl, value) => {
    chipsEl.querySelectorAll(".chip-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.value === value);
    });
  };

  const matches = (card) => {
    const okGoal = state.goal === "all" || card.dataset.goal === state.goal;
    const okBudget = state.budget === "all" || card.dataset.budget === state.budget;
    return okGoal && okBudget;
  };

  const apply = () => {
    let shown = 0;
    cards.forEach((card) => {
      const show = matches(card);
      card.hidden = !show;
      if (show) shown++;
    });

    resultsCount.textContent = String(shown);
    emptyState.hidden = shown !== 0;
  };

  filtersRoot.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip-btn");
    if (!btn) return;

    const chips = btn.closest(".chips");
    const key = chips?.dataset.filter;
    const value = btn.dataset.value;

    if (!key || !value) return;

    state[key] = value;
    setActive(chips, value);
    apply();
  });

  resetBtn?.addEventListener("click", () => {
    state.goal = "all";
    state.budget = "all";

    filtersRoot.querySelectorAll(".chips").forEach((chips) => {
      setActive(chips, "all");
    });

    apply();
  });

  apply();
})();
