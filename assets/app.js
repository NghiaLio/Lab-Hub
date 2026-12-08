const CATEGORY_LABELS = {
  product: "Product",
  academic: "Academic",
  research: "Research & R&D",
  experiment: "Experiments & Learning",
  archived: "Archived",
};

const STATUS_LABELS = {
  active: "🟢 Active",
  planning: "🟡 Planning",
  paused: "🔵 Paused",
  learning: "⚪ Learning",
  archived: "⚫ Archived",
};

const state = {
  owner: "NghiaLio",
  projects: [],
  search: "",
  category: "all",
  status: "all",
  visibility: "all",
};

const els = {
  ownerLink: document.getElementById("owner-link"),
  stats: document.getElementById("stats"),
  searchInput: document.getElementById("search-input"),
  clearBtn: document.getElementById("clear-filters"),
  categoryFilters: document.getElementById("category-filters"),
  statusFilter: document.getElementById("status-filter"),
  visibilityFilter: document.getElementById("visibility-filter"),
  resultsMeta: document.getElementById("results-meta"),
  grid: document.getElementById("projects-grid"),
  themeToggle: document.getElementById("theme-toggle"),
};

function initTheme() {
  const saved = localStorage.getItem("lab-hub-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  els.themeToggle.textContent = saved === "dark" ? "☀️ Light" : "🌙 Dark";
  els.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("lab-hub-theme", next);
    els.themeToggle.textContent = next === "dark" ? "☀️ Light" : "🌙 Dark";
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getProjectStacks(project) {
  const set = new Set();
  for (const repo of project.repositories || []) {
    for (const s of repo.stack || []) {
      if (s && s !== "to-be-confirmed") set.add(s);
    }
  }
  return [...set];
}

function renderStats() {
  const allRepos = state.projects.flatMap((p) => p.repositories || []);
  const activeCount = state.projects.filter((p) => p.status === "active").length;
  const publicCount = allRepos.filter((r) => r.visibility === "public").length;
  const privateCount = allRepos.filter((r) => r.visibility === "private").length;

  const items = [
    { label: "Projects", value: state.projects.length },
    { label: "Active Projects", value: activeCount },
    { label: "Repositories", value: allRepos.length },
    { label: "Public / Private", value: `${publicCount} / ${privateCount}` },
  ];

  els.stats.innerHTML = items
    .map(
      (i) => `
      <div class="stat-card">
        <div class="stat-value">${escapeHtml(i.value)}</div>
        <div class="stat-label">${escapeHtml(i.label)}</div>
      </div>`
    )
    .join("");
}

function matchesFilters(project) {
  if (state.category !== "all" && project.category !== state.category) return false;
  if (state.status !== "all" && project.status !== state.status) return false;

  const repos = project.repositories || [];
  if (state.visibility !== "all") {
    const hasVis = repos.some((r) => r.visibility === state.visibility);
    if (!hasVis) return false;
  }

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    const haystack = [
      project.name,
      project.description,
      project.category,
      ...(project.topics || []),
      ...getProjectStacks(project),
      ...repos.map((r) => `${r.name} ${r.role}`),
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }

  return true;
}

function renderProjects() {
  const filtered = state.projects.filter(matchesFilters);
  const hasActiveFilter =
    state.search.trim() !== "" ||
    state.category !== "all" ||
    state.status !== "all" ||
    state.visibility !== "all";

  els.clearBtn.hidden = !hasActiveFilter;
  els.resultsMeta.textContent = `Showing ${filtered.length} of ${state.projects.length} projects`;

  if (filtered.length === 0) {
    els.grid.innerHTML = `
      <div class="empty-state">
        No projects match your current filters.
      </div>`;
    return;
  }

  els.grid.innerHTML = filtered
    .map((p) => {
      const stacks = getProjectStacks(p);
      const repos = (p.repositories || []).filter((r) =>
        state.visibility === "all" ? true : r.visibility === state.visibility
      );
      const planned = p.planned_components || [];

      const reposHtml =
        repos.length > 0
          ? repos
              .map(
                (r) => `
              <div class="repo-item">
                <div class="repo-left">
                  <span class="repo-role">${escapeHtml(r.role || "repo")}</span>
                  <a class="repo-link" href="${escapeHtml(r.url)}" target="_blank" rel="noreferrer">${escapeHtml(r.name)}</a>
                </div>
                <span class="vis-badge vis-${escapeHtml(r.visibility || "public")}">
                  ${escapeHtml(r.visibility || "public")}
                </span>
              </div>`
              )
              .join("")
          : `<div class="repo-item"><span class="card-desc">No repository created yet.</span></div>`;

      const plannedHtml =
        planned.length > 0
          ? `<div class="planned-row">
              <span>TBD:</span>
              ${planned.map((c) => `<span class="planned-pill">${escapeHtml(c)}</span>`).join("")}
            </div>`
          : "";

      return `
        <article class="project-card">
          <div class="card-header">
            <h2 class="card-title">${escapeHtml(p.name)}</h2>
            <div class="badges">
              <span class="badge">${escapeHtml(CATEGORY_LABELS[p.category] || p.category)}</span>
              <span class="badge badge-status-${escapeHtml(p.status)}">${escapeHtml(STATUS_LABELS[p.status] || p.status)}</span>
            </div>
          </div>

          <p class="card-desc">${escapeHtml(p.description || "")}</p>

          ${
            stacks.length > 0
              ? `<div class="stack-list">${stacks
                  .map((s) => `<span class="stack-tag">${escapeHtml(s)}</span>`)
                  .join("")}</div>`
              : ""
          }

          <div class="repo-list">
            ${reposHtml}
            ${plannedHtml}
          </div>
        </article>`;
    })
    .join("");
}

function bindEvents() {
  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProjects();
  });

  els.categoryFilters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    for (const b of els.categoryFilters.querySelectorAll(".pill")) {
      b.classList.toggle("active", b === btn);
    }
    renderProjects();
  });

  els.statusFilter.addEventListener("change", (e) => {
    state.status = e.target.value;
    renderProjects();
  });

  els.visibilityFilter.addEventListener("change", (e) => {
    state.visibility = e.target.value;
    renderProjects();
  });

  els.clearBtn.addEventListener("click", () => {
    state.search = "";
    state.category = "all";
    state.status = "all";
    state.visibility = "all";
    els.searchInput.value = "";
    els.statusFilter.value = "all";
    els.visibilityFilter.value = "all";
    for (const b of els.categoryFilters.querySelectorAll(".pill")) {
      b.classList.toggle("active", b.dataset.category === "all");
    }
    renderProjects();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== els.searchInput) {
      e.preventDefault();
      els.searchInput.focus();
    }
  });
}

async function loadRegistry() {
  try {
    const res = await fetch("./projects/registry.yaml", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const yamlText = await res.text();
    const data = window.jsyaml.load(yamlText);
    state.owner = data.owner || "NghiaLio";
    state.projects = data.projects || [];
    els.ownerLink.textContent = `@${state.owner}`;
    els.ownerLink.href = `https://github.com/${state.owner}`;
    renderStats();
    renderProjects();
  } catch (err) {
    els.grid.innerHTML = `
      <div class="empty-state">
        <p><strong>Could not load <code>projects/registry.yaml</code>.</strong></p>
        <p>If opening locally, serve via HTTP (e.g. <code>python3 -m http.server</code>) or view on GitHub Pages.</p>
        <p><code>${escapeHtml(err.message)}</code></p>
      </div>`;
  }
}

initTheme();
bindEvents();
loadRegistry();
