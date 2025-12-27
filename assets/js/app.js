(function () {
  const $ = (s) => document.querySelector(s);

  // Footer year
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme
  const themeBtn = $("#themeBtn");
  const THEME_KEY = "wp_theme";
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  // Helpers
  function getQueryParam(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
  }

  function safeText(el, text) {
    if (!el) return;
    el.textContent = text;
  }

  // =========================
  // INDEX PAGE LOGIC
  // =========================
  const materiList = $("#materiList");
  const quickNav = $("#quickNav");
  const searchInput = $("#searchInput");
  const tagSelect = $("#tagSelect");
  const emptyState = $("#emptyState");

  if (materiList && window.MATERI) {
    // Fill tags
    const tags = Array.from(new Set(window.MATERI.map(m => m.tag))).sort();
    if (tagSelect) {
      for (const t of tags) {
        const opt = document.createElement("option");
        opt.value = t;
        opt.textContent = t;
        tagSelect.appendChild(opt);
      }
    }

    const state = { q: "", tag: "all" };

    function render() {
      const q = state.q.trim().toLowerCase();
      const tag = state.tag;

      const filtered = window.MATERI.filter(m => {
        const matchQ =
          !q ||
          m.title.toLowerCase().includes(q) ||
          m.summary.toLowerCase().includes(q) ||
          m.tag.toLowerCase().includes(q) ||
          (m.points || []).some(p => p.toLowerCase().includes(q));
        const matchTag = tag === "all" ? true : m.tag === tag;
        return matchQ && matchTag;
      });

      materiList.innerHTML = "";
      if (quickNav) quickNav.innerHTML = "";

      filtered.forEach(m => {
        const a = document.createElement("a");
        a.className = "item";
        a.href = `materi.html?m=${encodeURIComponent(m.id)}`;
        a.setAttribute("aria-label", `Buka materi pertemuan ${m.id}: ${m.title}`);

        a.innerHTML = `
          <div class="item__top">
            <span class="badge">Pertemuan ${m.id}</span>
            <span class="badge">${m.tag}</span>
          </div>
          <div class="item__title">${escapeHtml(m.title)}</div>
          <p class="item__desc">${escapeHtml(m.summary)}</p>
          <div>
            <span class="tag">Ringkasan</span>
            <span class="tag">Tujuan</span>
            <span class="tag">Latihan</span>
          </div>
        `;
        materiList.appendChild(a);

        if (quickNav) {
          const li = document.createElement("li");
          li.innerHTML = `<a href="materi.html?m=${encodeURIComponent(m.id)}">Pertemuan ${m.id}: ${escapeHtml(m.title)}</a>`;
          quickNav.appendChild(li);
        }
      });

      if (emptyState) emptyState.hidden = filtered.length !== 0;
    }

    function escapeHtml(str) {
      return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.q = e.target.value || "";
        render();
      });
    }
    if (tagSelect) {
      tagSelect.addEventListener("change", (e) => {
        state.tag = e.target.value;
        render();
      });
    }

    render();
  }

  // =========================
  // MATERI PAGE LOGIC
  // =========================
  const titleEl = $("#title");
  const crumbTitle = $("#crumbTitle");
  const metaEl = $("#meta");
  const goalsEl = $("#goals");
  const summaryEl = $("#summary");
  const pointsEl = $("#points");
  const exercisesEl = $("#exercises");
  const refsEl = $("#refs");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");

  if (titleEl && window.MATERI) {
    const mParam = Number(getQueryParam("m") || "1");
    const materi = window.MATERI.find(x => x.id === mParam) || window.MATERI[0];

    // Remember last opened
    try { localStorage.setItem("wp_last_meeting", String(materi.id)); } catch {}

    safeText(titleEl, `Pertemuan ${materi.id} — ${materi.title}`);
    safeText(crumbTitle, `Pertemuan ${materi.id}`);
    safeText(metaEl, `Topik: ${materi.tag}`);

    safeText(summaryEl, materi.summary);

    function fillList(ul, arr, ordered = false) {
      if (!ul) return;
      ul.innerHTML = "";
      (arr || []).forEach(v => {
        const li = document.createElement("li");
        li.textContent = v;
        ul.appendChild(li);
      });
    }

    fillList(goalsEl, materi.goals);
    fillList(pointsEl, materi.points);
    fillList(exercisesEl, materi.exercises);
    fillList(refsEl, materi.refs);

    const max = window.MATERI.length;
    const prevId = Math.max(1, materi.id - 1);
    const nextId = Math.min(max, materi.id + 1);

    if (prevBtn) {
      prevBtn.href = `materi.html?m=${prevId}`;
      prevBtn.setAttribute("aria-disabled", materi.id === 1 ? "true" : "false");
      if (materi.id === 1) prevBtn.style.opacity = "0.55";
    }
    if (nextBtn) {
      nextBtn.href = `materi.html?m=${nextId}`;
      nextBtn.setAttribute("aria-disabled", materi.id === max ? "true" : "false");
      if (materi.id === max) nextBtn.style.opacity = "0.55";
    }

    // Update page title
    document.title = `Pertemuan ${materi.id} — ${materi.title}`;
  }
})();
