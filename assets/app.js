(function () {
  "use strict";

  const TIER_COLORS = {
    "1x-rtx-5060-ti": "#8b5cf6",
    "2x-rtx-5060-ti": "#c026d3",
    "1x-rtx-3090": "#f97316",
    "2x-rtx-3090": "#10b981",
    "3x-rtx-3090": "#14b8a6",
    "4x-rtx-3090": "#0ea5e9",
    "6x-rtx-3090": "#eab308",
    "1x-rtx-5090": "#f43f5e",
  };

  const BAR_METRICS = {
    archetype_code_tps: { label: "Archetype Code Decode", unit: "tok/s", get: (e) => e.speed.archetype_code_tps },
    lmx_r1_tps: { label: "LMX reasoning-v1", unit: "tok/s", get: (e) => e.speed.lmx_r1_tps },
    lmx_c1_tps: { label: "LMX code-v1", unit: "tok/s", get: (e) => e.speed.lmx_c1_tps },
    sb_1k_c4_tps: { label: "SPEED-Bench 1k c4", unit: "tok/s", get: (e) => e.speed.sb_1k_c4_tps },
    sb_1k_c1_tps: { label: "SPEED-Bench 1k c1", unit: "tok/s", get: (e) => e.speed.sb_1k_c1_tps },
    prefill_10k_tps: { label: "10K Cold Prefill", unit: "tok/s", get: (e) => e.long_context.prefill_10k_tps },
    max_ctx_prefill_tps: { label: "Max-Ctx Cold Prefill", unit: "tok/s", get: (e) => e.long_context.max_ctx_prefill_tps },
  };

  const SCATTER_X = {
    lmx_r1_tps: { label: "LMX reasoning-v1 (tok/s)", get: (e) => e.speed.lmx_r1_tps },
    archetype_code_tps: { label: "Archetype Code (tok/s)", get: (e) => e.speed.archetype_code_tps },
    sb_1k_c4_tps: { label: "SPEED-Bench 1k c4 (tok/s)", get: (e) => e.speed.sb_1k_c4_tps },
  };

  const SCATTER_Y = {
    mmlu_1140_pct: { label: "MMLU-1140 (%)", get: (e) => e.quality.mmlu_1140_pct },
    humaneval_plus_pct: { label: "HumanEval+ (%)", get: (e) => e.quality.humaneval_plus_pct },
    gsm8k_pct: { label: "GSM8K (%)", get: (e) => e.quality.gsm8k_pct },
  };

  const state = {
    data: null,
    tier: "all",
    model: "all",
    precision: "all",
    engine: "all",
    minCtx: 0,
    visionOnly: false,
    championsOnly: false,
    search: "",
    preset: "overview",
    sortKey: "archetype_code_tps",
    sortDir: "desc",
    barMetric: "archetype_code_tps",
    scatterX: "lmx_r1_tps",
    scatterY: "mmlu_1140_pct",
    compareIds: [],
    activeDrawerId: null,
    lastFocusEl: null,
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtNum(val, decimals, suffix) {
    if (val === null || val === undefined || Number.isNaN(val)) return '<span class="muted-dash">-</span>';
    const d = decimals === undefined ? 1 : decimals;
    const s = suffix || "";
    return Number(val).toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    }) + s;
  }

  function fmtPlain(val, decimals, suffix) {
    if (val === null || val === undefined || Number.isNaN(val)) return "-";
    const d = decimals === undefined ? 1 : decimals;
    const s = suffix || "";
    return Number(val).toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    }) + s;
  }

  function tierColor(tierId) {
    return TIER_COLORS[tierId] || "#0ea5e9";
  }

  async function loadData() {
    if (window.BENCHMARK_DATA && Array.isArray(window.BENCHMARK_DATA.entries)) {
      return window.BENCHMARK_DATA;
    }
    const resp = await fetch("data/benchmarks.json");
    if (!resp.ok) throw new Error("Failed to load data/benchmarks.json");
    return await resp.json();
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = localStorage.getItem("llm-hub-theme") || "dark";
    } catch (_) {}
    applyTheme(saved);
    $("theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("llm-hub-theme", next);
      } catch (_) {}
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("theme-label").textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    $("theme-toggle").setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  }

  function getFilteredEntries() {
    const q = state.search.trim().toLowerCase();
    return state.data.entries.filter((e) => {
      if (state.tier !== "all" && e.hardware.tier_id !== state.tier) return false;
      if (state.model !== "all" && e.model.family !== state.model) return false;
      if (state.precision !== "all" && e.model.precision !== state.precision) return false;
      if (state.engine !== "all" && e.serving.engine !== state.engine) return false;
      if (state.minCtx > 0 && (e.serving.max_context || 0) < state.minCtx) return false;
      if (state.visionOnly && !e.model.vision) return false;
      if (state.championsOnly && !e.tier_champion) return false;
      if (q) {
        const hay = [
          e.name,
          e.badge,
          e.hardware.label,
          e.hardware.interconnect,
          e.model.family,
          e.model.checkpoint,
          e.model.precision,
          e.model.drafter,
          e.serving.engine,
          e.serving.parallelism,
          e.serving.kv_dtype,
          e.serving.max_context_label,
          e.summary.headline,
          e.summary.best_for,
          (e.summary.pros || []).join(" "),
          (e.summary.cons || []).join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getSortValue(e, key) {
    switch (key) {
      case "name": return e.name;
      case "tier": {
        const idx = state.data.hardware_tiers.findIndex((t) => t.id === e.hardware.tier_id);
        return idx === -1 ? 99 : idx;
      }
      case "precision": return e.model.precision;
      case "engine": return e.serving.engine;
      case "kv_dtype": return e.serving.kv_dtype;
      case "max_context": return e.serving.max_context;
      case "kv_tokens": return e.serving.kv_tokens;
      case "vision": return e.model.vision ? 1 : 0;
      case "archetype_code_tps": return e.speed.archetype_code_tps;
      case "archetype_tech_tps": return e.speed.archetype_tech_tps;
      case "archetype_prose_tps": return e.speed.archetype_prose_tps;
      case "step_ms": return e.speed.step_ms;
      case "sb_1k_c1_tps": return e.speed.sb_1k_c1_tps;
      case "sb_1k_c2_tps": return e.speed.sb_1k_c2_tps;
      case "sb_1k_c4_tps": return e.speed.sb_1k_c4_tps;
      case "sb_16k_c1_tps": return e.speed.sb_16k_c1_tps;
      case "lmx_r1_tps": return e.speed.lmx_r1_tps;
      case "lmx_c1_tps": return e.speed.lmx_c1_tps;
      case "prefill_10k_tps": return e.long_context.prefill_10k_tps;
      case "prefill_10k_ttft_s": return e.long_context.prefill_10k_ttft_s;
      case "max_ctx_prefill_tps": return e.long_context.max_ctx_prefill_tps;
      case "max_ctx_decode_tps": return e.long_context.max_ctx_decode_tps;
      case "max_ctx_warm_ttft_s": return e.long_context.max_ctx_warm_ttft_s;
      case "recall_pct": return e.long_context.recall_pct;
      case "nll": return e.quality.nll;
      case "mmlu_1140_pct": return e.quality.mmlu_1140_pct;
      case "gsm8k_pct": return e.quality.gsm8k_pct;
      case "humaneval_plus_pct": return e.quality.humaneval_plus_pct;
      case "crud_bench_pct": return e.quality.crud_bench_pct;
      case "max_temp_c": return e.thermals.max_temp_c;
      default: return null;
    }
  }

  function sortEntries(entries) {
    const dir = state.sortDir === "asc" ? 1 : -1;
    return entries.slice().sort((a, b) => {
      const av = getSortValue(a, state.sortKey);
      const bv = getSortValue(b, state.sortKey);
      const aNull = av === null || av === undefined;
      const bNull = bv === null || bv === undefined;
      if (aNull && bNull) return a.name.localeCompare(b.name);
      if (aNull) return 1;
      if (bNull) return -1;
      if (typeof av === "string" && typeof bv === "string") {
        return av.localeCompare(bv) * dir;
      }
      if (av === bv) return a.name.localeCompare(b.name);
      return (av > bv ? 1 : -1) * dir;
    });
  }

  function renderHeaderMeta() {
    $("hub-title").textContent = state.data.title;
    $("hub-subtitle").textContent = state.data.subtitle;
    $("meta-updated").textContent = "Updated: " + state.data.last_updated;

    const m = state.data.methodology;
    $("methodology-grid").innerHTML = [
      { title: "Speed & Concurrency Suite", body: m.speed_suite },
      { title: "Quality & Recall Gate", body: m.quality_suite },
      { title: "Thermal & Power Policy", body: m.thermal_policy },
    ]
      .map(
        (c) =>
          `<div class="method-card"><h3>${esc(c.title)}</h3><p>${esc(c.body)}</p></div>`
      )
      .join("");
  }

  function renderTierChampions() {
    const grid = $("tier-champions-grid");
    const cards = state.data.hardware_tiers
      .map((tier) => {
        const tierEntries = state.data.entries.filter((e) => e.hardware.tier_id === tier.id);
        const champ = tierEntries.find((e) => e.tier_champion) || tierEntries[0];
        if (!champ) return "";
        const color = tierColor(tier.id);
        const headlineSpeed = champ.speed.archetype_code_tps
          ? `${fmtPlain(champ.speed.archetype_code_tps, 1)} tok/s code`
          : champ.speed.lmx_r1_tps
          ? `${fmtPlain(champ.speed.lmx_r1_tps, 1)} tok/s R1`
          : "";
        const secondStat = champ.speed.archetype_code_tps && champ.speed.lmx_r1_tps
          ? `R1 ${fmtPlain(champ.speed.lmx_r1_tps, 1)}`
          : !champ.speed.archetype_code_tps && champ.speed.lmx_c1_tps
          ? `C1 ${fmtPlain(champ.speed.lmx_c1_tps, 1)}`
          : "";
        const ctxStat = `${champ.serving.max_context_label} ${champ.serving.kv_dtype}`;
        return `
          <button type="button" class="champ-card" style="--tier-color:${color}" data-open-id="${esc(champ.id)}">
            <div class="champ-tier-row">
              <span class="champ-tier">${esc(tier.label)}</span>
              <span class="champ-vram">${tier.vram_gb} GB &middot; ${esc(champ.hardware.arch)}</span>
            </div>
            <div class="champ-name">${esc(champ.name)}</div>
            <div class="champ-metrics">
              ${headlineSpeed ? `<span class="mini-stat">${esc(headlineSpeed)}</span>` : ""}
              ${secondStat ? `<span class="mini-stat">${esc(secondStat)}</span>` : ""}
              <span class="mini-stat">${esc(ctxStat)}</span>
            </div>
            <div class="champ-best">${esc(champ.summary.headline)}</div>
          </button>
        `;
      })
      .join("");
    grid.innerHTML = cards;
    grid.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.openId, btn));
    });
  }

  function renderFacetPills() {
    const entries = state.data.entries;

    // Hardware tiers
    const tierOptions = [{ id: "all", label: "All Tiers", count: entries.length, dot: null }].concat(
      state.data.hardware_tiers.map((t) => ({
        id: t.id,
        label: t.label,
        count: entries.filter((e) => e.hardware.tier_id === t.id).length,
        dot: tierColor(t.id),
      }))
    );
    renderPillGroup("facet-hardware", tierOptions, state.tier, (val) => {
      state.tier = val;
      renderAll();
    });

    // Model families
    const famOrder = ["Qwen4-35B-A3B", "Inkling-2-Mini", "Inkling-2-Mini-Prime", "Muse-Glimmer-1.5-30B", "NemoChonk-Nano-95B-A7B-Preview", "DeepSeek-V4.1-Flash-1214", "Hydra-1-Flash", "Qwen3.8-27B", "Qwen3.8-Flash-Next"];
    const famIdx = (x) => {
      const i = famOrder.indexOf(x);
      return i === -1 ? 99 : i;
    };
    const families = Array.from(new Set(entries.map((e) => e.model.family))).sort(
      (a, b) => famIdx(a) - famIdx(b) || a.localeCompare(b)
    );
    const modelOptions = [{ id: "all", label: "All Models", count: entries.length }].concat(
      families.map((f) => ({
        id: f,
        label: f,
        count: entries.filter((e) => e.model.family === f).length,
      }))
    );
    renderPillGroup("facet-model", modelOptions, state.model, (val) => {
      state.model = val;
      renderAll();
    });

    // Precision
    const precOrder = ["BF16", "FP8", "INT8", "INT6", "NVFP4", "MXFP4", "STQ-2.750bpw", "Q8_0", "Q6_K", "Q4_K_XL", "Q4_K", "UD-IQ2_XXS", "GGUF", "EXL3", "AWQ"];
    const precIdx = (x) => {
      const i = precOrder.indexOf(x);
      return i === -1 ? 99 : i;
    };
    const precs = Array.from(new Set(entries.map((e) => e.model.precision))).sort(
      (a, b) => precIdx(a) - precIdx(b) || a.localeCompare(b)
    );
    const precOptions = [{ id: "all", label: "All", count: entries.length }].concat(
      precs.map((p) => ({
        id: p,
        label: p,
        count: entries.filter((e) => e.model.precision === p).length,
      }))
    );
    renderPillGroup("facet-precision", precOptions, state.precision, (val) => {
      state.precision = val;
      renderAll();
    });

    // Engine
    const engOrder = ["vLLM", "QEngine", "Basalt", "seppia", "capy-flash", "FlashRT", "qwen4_fast", "qwengine", "Strata", "SGLang", "muse-inference", "llama.cpp", "ExLlamaV3"];
    const engIdx = (x) => {
      const i = engOrder.indexOf(x);
      return i === -1 ? 99 : i;
    };
    const engines = Array.from(new Set(entries.map((e) => e.serving.engine))).sort(
      (a, b) => engIdx(a) - engIdx(b) || a.localeCompare(b)
    );
    const engOptions = [{ id: "all", label: "All", count: entries.length }].concat(
      engines.map((eng) => ({
        id: eng,
        label: eng,
        count: entries.filter((e) => e.serving.engine === eng).length,
      }))
    );
    renderPillGroup("facet-engine", engOptions, state.engine, (val) => {
      state.engine = val;
      renderAll();
    });
  }

  function renderPillGroup(containerId, items, activeVal, onSelect) {
    const el = $(containerId);
    el.innerHTML = items
      .map((item) => {
        const active = item.id === activeVal ? " active" : "";
        const dot = item.dot ? `<span class="pill-dot" style="background:${item.dot}"></span>` : "";
        return `<button type="button" class="filter-pill${active}" data-val="${esc(item.id)}" aria-pressed="${
          item.id === activeVal ? "true" : "false"
        }">${dot}<span>${esc(item.label)}</span><span class="pill-count">${item.count}</span></button>`;
      })
      .join("");
    el.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => onSelect(btn.dataset.val));
    });
  }

  function renderKPIs(filtered) {
    const total = state.data.entries.length;
    $("kpi-count").textContent = `${filtered.length} / ${total}`;
    const tiersPresent = new Set(filtered.map((e) => e.hardware.tier_id)).size;
    $("kpi-count-sub").textContent = `${tiersPresent} hardware tier${tiersPresent === 1 ? "" : "s"} active`;

    const bestOf = (getter) => {
      let best = null;
      let bestVal = -Infinity;
      for (const e of filtered) {
        const v = getter(e);
        if (v !== null && v !== undefined && v > bestVal) {
          bestVal = v;
          best = e;
        }
      }
      return best ? { entry: best, val: bestVal } : null;
    };

    const topCode = bestOf((e) => e.speed.archetype_code_tps);
    $("kpi-code").textContent = topCode ? `${fmtPlain(topCode.val, 1)} tok/s` : "-";
    $("kpi-code-sub").textContent = topCode ? `${topCode.entry.hardware.label} | ${topCode.entry.model.family}` : "No measured rows";

    const topR1 = bestOf((e) => e.speed.lmx_r1_tps);
    $("kpi-r1").textContent = topR1 ? `${fmtPlain(topR1.val, 1)} tok/s` : "-";
    $("kpi-r1-sub").textContent = topR1 ? `${topR1.entry.hardware.label} | ${topR1.entry.model.family}` : "No measured rows";

    const topMmlu = bestOf((e) => e.quality.mmlu_1140_pct);
    $("kpi-mmlu").textContent = topMmlu ? `${fmtPlain(topMmlu.val, 2)}%` : "-";
    $("kpi-mmlu-sub").textContent = topMmlu ? `${topMmlu.entry.hardware.label} | ${topMmlu.entry.model.family}` : "No measured rows";

    const topPf = bestOf((e) => e.long_context.max_ctx_prefill_tps);
    $("kpi-prefill").textContent = topPf ? `${fmtPlain(topPf.val, 0)} tok/s` : "-";
    $("kpi-prefill-sub").textContent = topPf
      ? `${topPf.entry.long_context.max_ctx_tested_label || ""} | ${topPf.entry.hardware.label}`
      : "No measured rows";

    const temps = filtered.map((e) => e.thermals.max_temp_c).filter((t) => t !== null && t !== undefined);
    if (temps.length) {
      const minT = Math.min(...temps);
      const maxT = Math.max(...temps);
      $("kpi-temp").textContent = minT === maxT ? `${maxT} C` : `${minT}-${maxT} C`;
    } else {
      $("kpi-temp").textContent = "-";
    }
  }

  /* Tooltip Helpers */
  function showTooltip(evt, html) {
    const tip = $("chart-tooltip");
    tip.innerHTML = html;
    tip.classList.remove("hidden");
    moveTooltip(evt);
  }

  function moveTooltip(evt) {
    const tip = $("chart-tooltip");
    const pad = 14;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    const rect = tip.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 10) x = evt.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 10) y = evt.clientY - rect.height - pad;
    tip.style.left = Math.max(8, x) + "px";
    tip.style.top = Math.max(8, y) + "px";
  }

  function hideTooltip() {
    $("chart-tooltip").classList.add("hidden");
  }

  /* Chart 1: Horizontal Bar Leaderboard */
  function renderBarChart(filtered) {
    const cfg = BAR_METRICS[state.barMetric];
    const rows = filtered
      .map((e) => ({ entry: e, val: cfg.get(e) }))
      .filter((r) => r.val !== null && r.val !== undefined)
      .sort((a, b) => b.val - a.val);

    const wrap = $("bar-chart-wrap");
    $("bar-chart-sub").textContent = `Showing ${rows.length} of ${filtered.length} filtered setups with measured ${cfg.label}. Click a bar to inspect.`;

    if (!rows.length) {
      wrap.innerHTML = `<div class="chart-empty">No filtered setups have measured data for ${esc(cfg.label)}.</div>`;
      return;
    }

    const width = 620;
    const labelW = 236;
    const rightPad = 68;
    const rowH = 30;
    const topPad = 14;
    const botPad = 24;
    const height = Math.max(240, topPad + rows.length * rowH + botPad);
    const plotW = width - labelW - rightPad;
    const maxVal = Math.max(...rows.map((r) => r.val)) * 1.08;

    const ticks = 4;
    let gridSvg = "";
    for (let i = 0; i <= ticks; i++) {
      const ratio = i / ticks;
      const x = labelW + ratio * plotW;
      const val = Math.round(maxVal * ratio);
      gridSvg += `<line x1="${x.toFixed(1)}" y1="${topPad}" x2="${x.toFixed(1)}" y2="${height - botPad}" stroke="var(--grid-line)" stroke-width="1" />`;
      gridSvg += `<text x="${x.toFixed(1)}" y="${height - 6}" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="var(--font-mono)">${val.toLocaleString()}</text>`;
    }

    const barsSvg = rows
      .map((r, idx) => {
        const y = topPad + idx * rowH;
        const barW = Math.max(3, (r.val / maxVal) * plotW);
        const color = tierColor(r.entry.hardware.tier_id);
        const famShort = r.entry.model.family.replace("-35B-A3B", "").replace("Inkling-2-Mini", "Inkling-2").replace("Muse-Glimmer-1.5-30B", "Muse-1.5");
        const shortLabel = `${r.entry.hardware.label.replace(" RTX ", " ")} · ${famShort} ${r.entry.model.precision} ${r.entry.serving.max_context_label}`;
        const trimmed = shortLabel.length > 35 ? shortLabel.slice(0, 34) + ".." : shortLabel;
        const valText = r.val >= 1000 ? Math.round(r.val).toLocaleString() : r.val.toFixed(1);
        return `
          <g class="bar-item" data-id="${esc(r.entry.id)}" tabindex="0" role="button" aria-label="${esc(r.entry.name)}: ${valText} ${cfg.unit}" style="cursor:pointer">
            <rect x="0" y="${y}" width="${width}" height="${rowH - 2}" fill="transparent" />
            <text x="${labelW - 8}" y="${y + 17}" text-anchor="end" fill="var(--text-secondary)" font-size="11" font-family="var(--font-sans)">${esc(trimmed)}</text>
            <rect x="${labelW}" y="${y + 5}" width="${plotW}" height="16" rx="3" fill="var(--bar-track)" />
            <rect x="${labelW}" y="${y + 5}" width="${barW.toFixed(1)}" height="16" rx="3" fill="${color}" fill-opacity="0.88" />
            <text x="${(labelW + barW + 6).toFixed(1)}" y="${y + 17}" fill="var(--text-primary)" font-size="11" font-weight="700" font-family="var(--font-mono)">${valText}</text>
          </g>
        `;
      })
      .join("");

    wrap.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(cfg.label)} bar chart">${gridSvg}${barsSvg}</svg>`;

    const byId = new Map(rows.map((r) => [r.entry.id, r]));
    wrap.querySelectorAll(".bar-item").forEach((g) => {
      const r = byId.get(g.dataset.id);
      g.addEventListener("mouseenter", (evt) => {
        showTooltip(
          evt,
          `<div class="tooltip-title">${esc(r.entry.name)}</div>
           <div class="tooltip-row"><span>Tier</span><strong>${esc(r.entry.hardware.label)}</strong></div>
           <div class="tooltip-row"><span>${esc(cfg.label)}</span><strong>${fmtPlain(r.val, r.val >= 1000 ? 0 : 1)} ${cfg.unit}</strong></div>
           <div class="tooltip-row"><span>Max Context</span><strong>${esc(r.entry.serving.max_context_label)} (${esc(r.entry.serving.kv_dtype)} KV)</strong></div>`
        );
      });
      g.addEventListener("mousemove", moveTooltip);
      g.addEventListener("mouseleave", hideTooltip);
      g.addEventListener("click", () => {
        hideTooltip();
        openDrawer(r.entry.id, g);
      });
      g.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter" || evt.key === " ") {
          evt.preventDefault();
          openDrawer(r.entry.id, g);
        }
      });
    });
  }

  /* Chart 2: Speed vs Quality Pareto Scatter */
  function renderScatterChart(filtered) {
    const xCfg = SCATTER_X[state.scatterX];
    const yCfg = SCATTER_Y[state.scatterY];
    const pts = filtered
      .map((e) => ({ entry: e, x: xCfg.get(e), y: yCfg.get(e) }))
      .filter((p) => p.x !== null && p.x !== undefined && p.y !== null && p.y !== undefined);

    const wrap = $("scatter-chart-wrap");
    $("scatter-chart-sub").textContent = `Showing ${pts.length} of ${filtered.length} filtered setups with both metrics measured. Bubble size = max context.`;

    if (!pts.length) {
      wrap.innerHTML = `<div class="chart-empty">No filtered setups have both ${esc(xCfg.label)} and ${esc(yCfg.label)} measured.</div>`;
      renderTierLegend();
      return;
    }

    const width = 620;
    const height = 295;
    const padL = 54;
    const padR = 26;
    const padT = 18;
    const padB = 40;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const minX = Math.max(0, Math.min(...xs) * 0.85);
    const maxX = Math.max(...xs) * 1.1;
    const minY = Math.max(0, Math.floor((Math.min(...ys) - 2) / 2) * 2);
    const maxY = Math.min(100, Math.ceil((Math.max(...ys) + 1.5) / 2) * 2);
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);

    const sx = (v) => padL + ((v - minX) / spanX) * plotW;
    const sy = (v) => padT + plotH - ((v - minY) / spanY) * plotH;

    // Gridlines
    let gridSvg = "";
    for (let i = 0; i <= 4; i++) {
      const r = i / 4;
      const gx = padL + r * plotW;
      const gy = padT + r * plotH;
      const xv = Math.round(minX + r * spanX);
      const yv = (maxY - r * spanY).toFixed(1);
      gridSvg += `<line x1="${gx.toFixed(1)}" y1="${padT}" x2="${gx.toFixed(1)}" y2="${padT + plotH}" stroke="var(--grid-line)" />`;
      gridSvg += `<text x="${gx.toFixed(1)}" y="${padT + plotH + 16}" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="var(--font-mono)">${xv}</text>`;
      gridSvg += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${padL + plotW}" y2="${gy.toFixed(1)}" stroke="var(--grid-line)" />`;
      gridSvg += `<text x="${padL - 8}" y="${(gy + 3.5).toFixed(1)}" text-anchor="end" fill="var(--text-muted)" font-size="10" font-family="var(--font-mono)">${yv}%</text>`;
    }

    // Axis captions
    gridSvg += `<text x="${padL + plotW / 2}" y="${height - 4}" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-weight="600">${esc(xCfg.label)}</text>`;
    gridSvg += `<text x="14" y="${padT + plotH / 2}" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-weight="600" transform="rotate(-90 14 ${padT + plotH / 2})">${esc(yCfg.label)}</text>`;

    // Pareto frontier (maximize X and maximize Y)
    const sortedByXDesc = pts.slice().sort((a, b) => b.x - a.x || b.y - a.y);
    const frontier = [];
    let bestY = -Infinity;
    for (const p of sortedByXDesc) {
      if (p.y > bestY) {
        frontier.push(p);
        bestY = p.y;
      }
    }
    frontier.sort((a, b) => a.x - b.x);
    let paretoSvg = "";
    if (frontier.length >= 2) {
      const pathD = frontier.map((p, i) => `${i === 0 ? "M" : "L"} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
      paretoSvg = `<path d="${pathD}" fill="none" stroke="var(--accent-emerald)" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.75" />`;
    }

    const radiusForCtx = (ctx) => {
      if (ctx >= 1000000) return 10;
      if (ctx >= 480000) return 8;
      return 6;
    };

    // Build distinct short labels (add context suffix when tier+family+precision duplicates exist)
    const baseKey = (e) => `${e.hardware.label.split(" ")[0]} ${e.model.family.replace("-35B-A3B", "").replace("Inkling-2-Mini", "Ink2").replace("Muse-Glimmer-1.5-30B", "Muse1.5").replace("Qwen3.8-27B", "Q3.8-27B")} ${e.model.precision}`;
    const keyCounts = new Map();
    for (const p of pts) {
      const k = baseKey(p.entry);
      keyCounts.set(k, (keyCounts.get(k) || 0) + 1);
    }

    const bubbles = pts.map((p) => ({
      p,
      cx: sx(p.x),
      cy: sy(p.y),
      r: radiusForCtx(p.entry.serving.max_context || 0),
      tag: keyCounts.get(baseKey(p.entry)) > 1
        ? `${baseKey(p.entry)} ${p.entry.serving.max_context_label}`
        : baseKey(p.entry),
    }));

    // Collision-aware label placement testing 8 candidate positions around each bubble
    const placedBoxes = [];
    const labelPlacements = bubbles.map((b) => {
      const estW = b.tag.length * 6.0 + 4;
      const estH = 12;
      const candidates = [
        { dx: b.r + 6, dy: -b.r - 3, anchor: "start" },
        { dx: b.r + 6, dy: b.r + 10, anchor: "start" },
        { dx: -b.r - 6, dy: -b.r - 3, anchor: "end" },
        { dx: -b.r - 6, dy: b.r + 10, anchor: "end" },
        { dx: 0, dy: -b.r - 8, anchor: "middle" },
        { dx: 0, dy: b.r + 15, anchor: "middle" },
        { dx: b.r + 10, dy: -b.r - 16, anchor: "start" },
        { dx: -b.r - 10, dy: b.r + 22, anchor: "end" },
      ];
      let best = null;
      let bestPenalty = Infinity;
      for (const c of candidates) {
        const lx = b.cx + c.dx;
        const ly = b.cy + c.dy;
        const x1 = c.anchor === "start" ? lx : c.anchor === "end" ? lx - estW : lx - estW / 2;
        const x2 = x1 + estW;
        const y1 = ly - estH;
        const y2 = ly + 2;
        let penalty = 0;
        if (x1 < padL + 2) penalty += (padL + 2 - x1) * 10;
        if (x2 > padL + plotW - 2) penalty += (x2 - (padL + plotW - 2)) * 10;
        if (y1 < padT + 2) penalty += (padT + 2 - y1) * 10;
        if (y2 > padT + plotH - 2) penalty += (y2 - (padT + plotH - 2)) * 10;
        for (const ob of bubbles) {
          const nearX = Math.max(x1, Math.min(ob.cx, x2));
          const nearY = Math.max(y1, Math.min(ob.cy, y2));
          const dist = Math.hypot(nearX - ob.cx, nearY - ob.cy);
          if (dist < ob.r + 3) penalty += 150;
        }
        for (const pb of placedBoxes) {
          const ox = Math.max(0, Math.min(x2, pb.x2) - Math.max(x1, pb.x1));
          const oy = Math.max(0, Math.min(y2, pb.y2) - Math.max(y1, pb.y1));
          if (ox > 0 && oy > 0) penalty += 200 + ox * oy;
        }
        if (penalty < bestPenalty) {
          bestPenalty = penalty;
          best = { lx, ly, anchor: c.anchor, box: { x1, x2, y1, y2 }, dist: Math.hypot(c.dx, c.dy) };
        }
      }
      placedBoxes.push(best.box);
      return best;
    });

    const pointsSvg = bubbles
      .map((b, i) => {
        const lp = labelPlacements[i];
        const color = tierColor(b.p.entry.hardware.tier_id);
        const leader = lp.dist > b.r + 14
          ? `<line x1="${b.cx.toFixed(1)}" y1="${b.cy.toFixed(1)}" x2="${lp.lx.toFixed(1)}" y2="${(lp.ly - 3).toFixed(1)}" stroke="var(--border-strong)" stroke-width="0.9" stroke-dasharray="2 2" />`
          : "";
        return `
          <g class="scatter-pt" data-id="${esc(b.p.entry.id)}" tabindex="0" role="button" aria-label="${esc(b.p.entry.name)}" style="cursor:pointer">
            ${leader}
            <circle cx="${b.cx.toFixed(1)}" cy="${b.cy.toFixed(1)}" r="${b.r}" fill="${color}" fill-opacity="0.86" stroke="var(--bg-surface)" stroke-width="1.8" />
            <text x="${lp.lx.toFixed(1)}" y="${lp.ly.toFixed(1)}" text-anchor="${lp.anchor}" fill="var(--text-secondary)" font-size="10" font-family="var(--font-mono)">${esc(b.tag)}</text>
          </g>
        `;
      })
      .join("");

    wrap.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Speed versus quality scatter plot">${gridSvg}${paretoSvg}${pointsSvg}</svg>`;

    const byId = new Map(pts.map((p) => [p.entry.id, p]));
    wrap.querySelectorAll(".scatter-pt").forEach((g) => {
      const p = byId.get(g.dataset.id);
      g.addEventListener("mouseenter", (evt) => {
        showTooltip(
          evt,
          `<div class="tooltip-title">${esc(p.entry.name)}</div>
           <div class="tooltip-row"><span>Tier</span><strong>${esc(p.entry.hardware.label)}</strong></div>
           <div class="tooltip-row"><span>${esc(xCfg.label)}</span><strong>${fmtPlain(p.x, 1)}</strong></div>
           <div class="tooltip-row"><span>${esc(yCfg.label)}</span><strong>${fmtPlain(p.y, 2)}%</strong></div>
           <div class="tooltip-row"><span>Context / KV</span><strong>${esc(p.entry.serving.max_context_label)} ${esc(p.entry.serving.kv_dtype)}</strong></div>`
        );
      });
      g.addEventListener("mousemove", moveTooltip);
      g.addEventListener("mouseleave", hideTooltip);
      g.addEventListener("click", () => {
        hideTooltip();
        openDrawer(p.entry.id, g);
      });
      g.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter" || evt.key === " ") {
          evt.preventDefault();
          openDrawer(p.entry.id, g);
        }
      });
    });

    renderTierLegend();
  }

  function renderTierLegend() {
    $("tier-legend").innerHTML = state.data.hardware_tiers
      .map(
        (t) =>
          `<span class="legend-item"><span class="pill-dot" style="background:${tierColor(t.id)}"></span><span>${esc(t.label)}</span></span>`
      )
      .join("");
  }

  /* Master Metrics Table */
  function getPresetColumns() {
    const base = [
      { key: "cmp", label: "Cmp", group: "Setup", sortable: false, num: false },
      { key: "name", label: "Setup", group: "Setup", sortable: true, num: false },
      { key: "tier", label: "Tier", group: "Setup", sortable: true, num: false },
    ];
    const presets = {
      overview: [
        ...base,
        { key: "precision", label: "Quant / KV", group: "Config", sortable: true, num: false },
        { key: "max_context", label: "Max Ctx", group: "Config", sortable: true, num: true },
        { key: "archetype_code_tps", label: "Code tok/s", group: "Speed", sortable: true, num: true, bar: true },
        { key: "lmx_r1_tps", label: "LMX R1", group: "Speed", sortable: true, num: true, bar: true },
        { key: "sb_1k_c4_tps", label: "SB 1k c4", group: "Speed", sortable: true, num: true, bar: true },
        { key: "max_ctx_prefill_tps", label: "Max-Ctx PF", group: "Long Context", sortable: true, num: true },
        { key: "mmlu_1140_pct", label: "MMLU-1140", group: "Quality", sortable: true, num: true },
        { key: "humaneval_plus_pct", label: "HumanEval+", group: "Quality", sortable: true, num: true },
        { key: "max_temp_c", label: "Max Temp", group: "Thermals", sortable: true, num: true },
      ],
      speed: [
        ...base,
        { key: "engine", label: "Engine", group: "Config", sortable: true, num: false },
        { key: "archetype_code_tps", label: "Code", group: "Archetypes (tok/s)", sortable: true, num: true, bar: true },
        { key: "archetype_tech_tps", label: "Tech", group: "Archetypes (tok/s)", sortable: true, num: true },
        { key: "archetype_prose_tps", label: "Prose", group: "Archetypes (tok/s)", sortable: true, num: true },
        { key: "step_ms", label: "Step ms", group: "Archetypes (tok/s)", sortable: true, num: true },
        { key: "sb_1k_c1_tps", label: "1k c1", group: "SPEED-Bench (tok/s)", sortable: true, num: true },
        { key: "sb_1k_c2_tps", label: "1k c2", group: "SPEED-Bench (tok/s)", sortable: true, num: true },
        { key: "sb_1k_c4_tps", label: "1k c4", group: "SPEED-Bench (tok/s)", sortable: true, num: true, bar: true },
        { key: "sb_16k_c1_tps", label: "16k c1", group: "SPEED-Bench (tok/s)", sortable: true, num: true },
        { key: "lmx_r1_tps", label: "LMX R1", group: "LocalMaxxing", sortable: true, num: true },
        { key: "lmx_c1_tps", label: "LMX C1", group: "LocalMaxxing", sortable: true, num: true },
      ],
      context: [
        ...base,
        { key: "kv_dtype", label: "KV Dtype", group: "Capacity", sortable: true, num: false },
        { key: "max_context", label: "Max Ctx", group: "Capacity", sortable: true, num: true },
        { key: "kv_tokens", label: "KV Pool", group: "Capacity", sortable: true, num: true },
        { key: "vision", label: "Vision", group: "Capacity", sortable: true, num: false },
        { key: "prefill_10k_tps", label: "10K Prefill", group: "Long-Context Speed", sortable: true, num: true, bar: true },
        { key: "prefill_10k_ttft_s", label: "10K TTFT", group: "Long-Context Speed", sortable: true, num: true },
        { key: "max_ctx_prefill_tps", label: "Max-Ctx PF", group: "Long-Context Speed", sortable: true, num: true, bar: true },
        { key: "max_ctx_decode_tps", label: "Max-Ctx Dec", group: "Long-Context Speed", sortable: true, num: true },
        { key: "max_ctx_warm_ttft_s", label: "Warm TTFT", group: "Long-Context Speed", sortable: true, num: true },
        { key: "recall_pct", label: "Needle Recall", group: "Long-Context Speed", sortable: true, num: false },
      ],
      quality: [
        ...base,
        { key: "precision", label: "Quant / KV", group: "Config", sortable: true, num: false },
        { key: "nll", label: "Mean NLL", group: "Quality Gate", sortable: true, num: true },
        { key: "mmlu_1140_pct", label: "MMLU-1140", group: "Quality Gate", sortable: true, num: true },
        { key: "gsm8k_pct", label: "GSM8K", group: "Quality Gate", sortable: true, num: true },
        { key: "humaneval_plus_pct", label: "HumanEval+", group: "Quality Gate", sortable: true, num: true },
        { key: "crud_bench_pct", label: "CRUD-Bench", group: "Quality Gate", sortable: true, num: true },
        { key: "goldens", label: "Goldens", group: "Quality Gate", sortable: false, num: false },
        { key: "agentic", label: "Agentic / Vision", group: "Quality Gate", sortable: false, num: false },
      ],
      all: [
        ...base,
        { key: "precision", label: "Quant / KV", group: "Config", sortable: true, num: false },
        { key: "engine", label: "Engine", group: "Config", sortable: true, num: false },
        { key: "max_context", label: "Max Ctx", group: "Config", sortable: true, num: true },
        { key: "kv_tokens", label: "KV Pool", group: "Config", sortable: true, num: true },
        { key: "vision", label: "Vision", group: "Config", sortable: true, num: false },
        { key: "archetype_code_tps", label: "Code", group: "Speed", sortable: true, num: true },
        { key: "archetype_tech_tps", label: "Tech", group: "Speed", sortable: true, num: true },
        { key: "archetype_prose_tps", label: "Prose", group: "Speed", sortable: true, num: true },
        { key: "step_ms", label: "Step ms", group: "Speed", sortable: true, num: true },
        { key: "sb_1k_c1_tps", label: "SB 1k c1", group: "Speed", sortable: true, num: true },
        { key: "sb_1k_c2_tps", label: "SB 1k c2", group: "Speed", sortable: true, num: true },
        { key: "sb_1k_c4_tps", label: "SB 1k c4", group: "Speed", sortable: true, num: true },
        { key: "sb_16k_c1_tps", label: "SB 16k c1", group: "Speed", sortable: true, num: true },
        { key: "lmx_r1_tps", label: "LMX R1", group: "Speed", sortable: true, num: true },
        { key: "lmx_c1_tps", label: "LMX C1", group: "Speed", sortable: true, num: true },
        { key: "prefill_10k_tps", label: "10K PF", group: "Long Context", sortable: true, num: true },
        { key: "max_ctx_prefill_tps", label: "Max PF", group: "Long Context", sortable: true, num: true },
        { key: "max_ctx_decode_tps", label: "Max Dec", group: "Long Context", sortable: true, num: true },
        { key: "max_ctx_warm_ttft_s", label: "Warm TTFT", group: "Long Context", sortable: true, num: true },
        { key: "recall_pct", label: "Recall", group: "Long Context", sortable: true, num: false },
        { key: "nll", label: "NLL", group: "Quality", sortable: true, num: true },
        { key: "mmlu_1140_pct", label: "MMLU", group: "Quality", sortable: true, num: true },
        { key: "gsm8k_pct", label: "GSM8K", group: "Quality", sortable: true, num: true },
        { key: "humaneval_plus_pct", label: "HE+", group: "Quality", sortable: true, num: true },
        { key: "crud_bench_pct", label: "CRUD", group: "Quality", sortable: true, num: true },
        { key: "goldens", label: "Goldens", group: "Quality", sortable: false, num: false },
        { key: "max_temp_c", label: "Temp", group: "Thermals", sortable: true, num: true },
      ],
    };
    return presets[state.preset] || presets.overview;
  }

  function renderCell(e, col, maxByCol) {
    const val = getSortValue(e, col.key);
    const barWrap = (display, raw) => {
      if (!col.bar || raw === null || raw === undefined || !maxByCol[col.key]) return display;
      const pct = Math.min(100, Math.round((raw / maxByCol[col.key]) * 100));
      return `<div class="bar-cell"><span>${display}</span><div class="inline-bar-track"><div class="inline-bar-fill" style="width:${pct}%"></div></div></div>`;
    };

    switch (col.key) {
      case "cmp": {
        const checked = state.compareIds.includes(e.id);
        const disabled = !checked && state.compareIds.length >= 4;
        return `<input class="compare-checkbox" type="checkbox" data-cmp-id="${esc(e.id)}" aria-label="Compare ${esc(e.name)}" ${
          checked ? "checked" : ""
        } ${disabled ? "disabled" : ""} />`;
      }
      case "name":
        return `
          <div class="setup-cell">
            <button type="button" class="setup-title-btn" data-open-id="${esc(e.id)}">${esc(e.name)}</button>
            <div class="setup-sub">
              ${e.tier_champion ? `<span class="tag tag-champ">${esc(e.badge || "Champion")}</span>` : e.badge ? `<span class="tag">${esc(e.badge)}</span>` : ""}
              <span>${esc(e.serving.engine)} &middot; ${esc(e.serving.parallelism)}</span>
            </div>
          </div>
        `;
      case "tier":
        return `<span class="tag tag-tier" style="--tier-color:${tierColor(e.hardware.tier_id)}"><span class="pill-dot" style="background:${tierColor(e.hardware.tier_id)}"></span>${esc(e.hardware.label)}</span>`;
      case "precision":
        return `<span class="mono">${esc(e.model.precision)} / ${esc(e.serving.kv_dtype)}</span>`;
      case "engine":
        return `<span class="tag">${esc(e.serving.engine)}</span>`;
      case "kv_dtype":
        return `<span class="mono">${esc(e.serving.kv_dtype)}</span>`;
      case "max_context":
        return `<span class="mono">${esc(e.serving.max_context_label)}${e.model.vision ? ' <span class="tag tag-pass">+V</span>' : ""}</span>`;
      case "kv_tokens":
        return fmtNum(e.serving.kv_tokens, 0);
      case "vision":
        return e.model.vision ? `<span class="tag tag-pass">Yes</span>` : `<span class="tag">Text</span>`;
      case "archetype_code_tps":
      case "archetype_tech_tps":
      case "archetype_prose_tps":
      case "sb_1k_c1_tps":
      case "sb_1k_c2_tps":
      case "sb_1k_c4_tps":
      case "sb_16k_c1_tps":
      case "lmx_r1_tps":
      case "lmx_c1_tps":
      case "max_ctx_decode_tps":
        return barWrap(fmtNum(val, 1), val);
      case "step_ms":
        return e.speed.step_ms_range ? `<span class="mono">${esc(e.speed.step_ms_range)}</span>` : fmtNum(val, 2);
      case "prefill_10k_tps":
      case "max_ctx_prefill_tps":
        return barWrap(fmtNum(val, 0), val);
      case "prefill_10k_ttft_s":
        return fmtNum(val, 2, "s");
      case "max_ctx_warm_ttft_s":
        return fmtNum(val, 3, "s");
      case "recall_pct":
        return e.long_context.recall_label
          ? `<span class="tag ${e.long_context.recall_pct === 100 ? "tag-pass" : ""}">${esc(e.long_context.recall_label)}</span>`
          : `<span class="muted-dash">-</span>`;
      case "nll":
        return fmtNum(val, 4);
      case "mmlu_1140_pct":
      case "humaneval_plus_pct":
      case "crud_bench_pct":
        return fmtNum(val, 2, "%");
      case "gsm8k_pct":
        return fmtNum(val, 1, "%");
      case "goldens":
        return e.quality.goldens ? `<span class="mono">${esc(e.quality.goldens)}</span>` : `<span class="muted-dash">-</span>`;
      case "agentic":
        return e.quality.agentic_checks ? `<span>${esc(e.quality.agentic_checks)}</span>` : `<span class="muted-dash">-</span>`;
      case "max_temp_c":
        return fmtNum(val, 0, " C");
      default:
        return `<span class="muted-dash">-</span>`;
    }
  }

  function renderTable(filtered) {
    const sorted = sortEntries(filtered);
    const cols = getPresetColumns();
    const thead = $("table-thead");
    const tbody = $("table-tbody");
    const empty = $("table-empty");
    const scroll = $("table-scroll");

    $("table-status").textContent = `Showing ${sorted.length} verified configuration${sorted.length === 1 ? "" : "s"}. Click any row title to inspect pros/cons & launch recipe.`;

    if (!sorted.length) {
      scroll.classList.add("hidden");
      empty.classList.remove("hidden");
      return;
    }
    scroll.classList.remove("hidden");
    empty.classList.add("hidden");

    // Compute grouped header spans
    const groups = [];
    for (const c of cols) {
      const last = groups[groups.length - 1];
      if (last && last.name === c.group) {
        last.span += 1;
      } else {
        groups.push({ name: c.group, span: 1 });
      }
    }

    const groupRow = `<tr class="group-row">${groups
      .map((g) => `<th colspan="${g.span}">${esc(g.name)}</th>`)
      .join("")}</tr>`;

    const colRow = `<tr class="col-row">${cols
      .map((c) => {
        const isSorted = state.sortKey === c.key;
        const ariaSort = !c.sortable ? "" : isSorted ? (state.sortDir === "asc" ? ' aria-sort="ascending"' : ' aria-sort="descending"') : ' aria-sort="none"';
        const ind = c.sortable
          ? `<span class="sort-ind">${isSorted ? (state.sortDir === "asc" ? "▲" : "▼") : "⇅"}</span>`
          : "";
        const cls = [c.num ? "num" : "", c.sortable ? "sortable" : "", isSorted ? "sorted" : ""].filter(Boolean).join(" ");
        return `<th class="${cls}"${ariaSort}${c.sortable ? ` data-sort-key="${c.key}" tabindex="0"` : ""}>${esc(c.label)}${ind}</th>`;
      })
      .join("")}</tr>`;

    thead.innerHTML = groupRow + colRow;

    // Max per bar column
    const maxByCol = {};
    for (const c of cols) {
      if (c.bar) {
        const vals = sorted.map((e) => getSortValue(e, c.key)).filter((v) => v !== null && v !== undefined);
        maxByCol[c.key] = vals.length ? Math.max(...vals) : 0;
      }
    }

    tbody.innerHTML = sorted
      .map((e) => {
        const sel = state.compareIds.includes(e.id) ? " class=\"selected-row\"" : "";
        return `<tr${sel}>${cols
          .map((c) => `<td class="${c.num ? "num" : ""}">${renderCell(e, c, maxByCol)}</td>`)
          .join("")}</tr>`;
      })
      .join("");

    // Bind sort clicks
    thead.querySelectorAll("th[data-sort-key]").forEach((th) => {
      const triggerSort = () => {
        const key = th.dataset.sortKey;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "desc" ? "asc" : "desc";
        } else {
          state.sortKey = key;
          const ascDefault = key === "name" || key === "step_ms" || key === "nll" || key === "max_temp_c" || key.includes("ttft");
          state.sortDir = ascDefault ? "asc" : "desc";
        }
        renderTable(getFilteredEntries());
      };
      th.addEventListener("click", triggerSort);
      th.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter" || evt.key === " ") {
          evt.preventDefault();
          triggerSort();
        }
      });
    });

    // Bind row open & compare checkboxes
    tbody.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.openId, btn));
    });
    tbody.querySelectorAll("[data-cmp-id]").forEach((cb) => {
      cb.addEventListener("change", () => toggleCompare(cb.dataset.cmpId));
    });
  }

  /* Compare Dock & Side-by-Side Modal */
  function toggleCompare(id) {
    const idx = state.compareIds.indexOf(id);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else if (state.compareIds.length < 4) {
      state.compareIds.push(id);
    }
    renderCompareDock();
    renderTable(getFilteredEntries());
    if (state.activeDrawerId === id) {
      updateDrawerCompareBtn(id);
    }
  }

  function renderCompareDock() {
    const dock = $("compare-dock");
    const count = state.compareIds.length;
    $("compare-count").textContent = String(count);
    $("compare-open-btn").disabled = count < 2;

    if (!count) {
      dock.classList.add("hidden");
      return;
    }
    dock.classList.remove("hidden");

    const byId = new Map(state.data.entries.map((e) => [e.id, e]));
    $("compare-chips").innerHTML = state.compareIds
      .map((id) => {
        const e = byId.get(id);
        if (!e) return "";
        return `<span class="compare-chip"><span class="pill-dot" style="background:${tierColor(e.hardware.tier_id)}"></span><span>${esc(
          e.hardware.label.replace(" RTX ", " ") + " " + e.model.family.replace("-35B-A3B", "") + " " + e.model.precision
        )}</span><button type="button" data-rm-cmp="${esc(id)}" aria-label="Remove ${esc(e.name)}">x</button></span>`;
      })
      .join("");

    $("compare-chips").querySelectorAll("[data-rm-cmp]").forEach((btn) => {
      btn.addEventListener("click", () => toggleCompare(btn.dataset.rmCmp));
    });
  }

  function openCompareModal() {
    if (state.compareIds.length < 2) return;
    state.lastFocusEl = document.activeElement;
    const byId = new Map(state.data.entries.map((e) => [e.id, e]));
    const items = state.compareIds.map((id) => byId.get(id)).filter(Boolean);

    const rows = [
      { sep: "Hardware & Serving" },
      { label: "Hardware Tier", get: (e) => e.hardware.label },
      { label: "VRAM / Power Cap", get: (e) => `${e.hardware.vram_gb} GB | ${e.hardware.power_cap_note}` },
      { label: "Checkpoint", get: (e) => e.model.checkpoint, mono: true },
      { label: "Precision / KV", get: (e) => `${e.model.precision} / ${e.serving.kv_dtype}`, mono: true },
      { label: "Engine / Parallelism", get: (e) => `${e.serving.engine} (${e.serving.parallelism})` },
      { label: "Max Context", num: (e) => e.serving.max_context, fmt: (e) => e.serving.max_context_label, best: "max" },
      { label: "KV Cache Tokens", num: (e) => e.serving.kv_tokens, fmt: (e) => fmtPlain(e.serving.kv_tokens, 0), best: "max" },
      { label: "Vision", get: (e) => (e.model.vision ? e.model.vision_detail : "Text-only") },
      { sep: "Speed & Concurrency" },
      { label: "Archetype Code (tok/s)", num: (e) => e.speed.archetype_code_tps, fmt: (e) => fmtPlain(e.speed.archetype_code_tps, 1), best: "max" },
      { label: "Archetype Tech (tok/s)", num: (e) => e.speed.archetype_tech_tps, fmt: (e) => fmtPlain(e.speed.archetype_tech_tps, 1), best: "max" },
      { label: "Archetype Prose (tok/s)", num: (e) => e.speed.archetype_prose_tps, fmt: (e) => fmtPlain(e.speed.archetype_prose_tps, 1), best: "max" },
      { label: "Step Time (ms)", num: (e) => (e.serving.engine === "vLLM" ? e.speed.step_ms : null), fmt: (e) => e.speed.step_ms_range || fmtPlain(e.speed.step_ms, 2), best: "min" },
      { label: "SPEED-Bench 1k c1", num: (e) => e.speed.sb_1k_c1_tps, fmt: (e) => fmtPlain(e.speed.sb_1k_c1_tps, 1), best: "max" },
      { label: "SPEED-Bench 1k c2", num: (e) => e.speed.sb_1k_c2_tps, fmt: (e) => fmtPlain(e.speed.sb_1k_c2_tps, 1), best: "max" },
      { label: "SPEED-Bench 1k c4", num: (e) => e.speed.sb_1k_c4_tps, fmt: (e) => fmtPlain(e.speed.sb_1k_c4_tps, 1), best: "max" },
      { label: "SPEED-Bench 16k c1", num: (e) => e.speed.sb_16k_c1_tps, fmt: (e) => fmtPlain(e.speed.sb_16k_c1_tps, 1), best: "max" },
      { label: "LMX reasoning-v1", num: (e) => e.speed.lmx_r1_tps, fmt: (e) => fmtPlain(e.speed.lmx_r1_tps, 1), best: "max" },
      { label: "LMX code-v1", num: (e) => e.speed.lmx_c1_tps, fmt: (e) => fmtPlain(e.speed.lmx_c1_tps, 1), best: "max" },
      { sep: "Long Context & Thermals" },
      { label: "10K Cold Prefill", num: (e) => e.long_context.prefill_10k_tps, fmt: (e) => fmtPlain(e.long_context.prefill_10k_tps, 0), best: "max" },
      { label: "Max-Ctx Prefill", num: (e) => e.long_context.max_ctx_prefill_tps, fmt: (e) => fmtPlain(e.long_context.max_ctx_prefill_tps, 0), best: "max" },
      { label: "Max-Ctx Decode", num: (e) => e.long_context.max_ctx_decode_tps, fmt: (e) => fmtPlain(e.long_context.max_ctx_decode_tps, 1), best: "max" },
      { label: "Max-Ctx Warm TTFT", num: (e) => e.long_context.max_ctx_warm_ttft_s, fmt: (e) => fmtPlain(e.long_context.max_ctx_warm_ttft_s, 3, "s"), best: "min" },
      { label: "Needle Recall", get: (e) => e.long_context.recall_label || "-" },
      { label: "Max GPU Temp", num: (e) => e.thermals.max_temp_c, fmt: (e) => fmtPlain(e.thermals.max_temp_c, 0, " C"), best: "min" },
      { sep: "Quality Gate" },
      { label: "Mean NLL (lower better)", num: (e) => e.quality.nll, fmt: (e) => fmtPlain(e.quality.nll, 4), best: "min" },
      { label: "MMLU-1140", num: (e) => e.quality.mmlu_1140_pct, fmt: (e) => fmtPlain(e.quality.mmlu_1140_pct, 2, "%"), best: "max" },
      { label: "GSM8K", num: (e) => e.quality.gsm8k_pct, fmt: (e) => fmtPlain(e.quality.gsm8k_pct, 1, "%"), best: "max" },
      { label: "HumanEval+", num: (e) => e.quality.humaneval_plus_pct, fmt: (e) => fmtPlain(e.quality.humaneval_plus_pct, 2, "%"), best: "max" },
      { label: "CRUD-Bench", num: (e) => e.quality.crud_bench_pct, fmt: (e) => fmtPlain(e.quality.crud_bench_pct, 2, "%"), best: "max" },
      { label: "Goldens", get: (e) => e.quality.goldens || "-" },
      { sep: "Summary" },
      { label: "Best For", get: (e) => e.summary.best_for },
      { label: "Key Pros", get: (e) => (e.summary.pros || []).slice(0, 2).join(" | ") },
      { label: "Key Cons", get: (e) => (e.summary.cons || []).slice(0, 2).join(" | ") },
    ];

    const thead = `<thead><tr><th>Metric</th>${items
      .map(
        (e) =>
          `<th><span class="tag tag-tier" style="--tier-color:${tierColor(e.hardware.tier_id)}">${esc(e.hardware.label)}</span><div style="margin-top:0.35rem">${esc(e.name)}</div></th>`
      )
      .join("")}</tr></thead>`;

    const tbody = rows
      .map((r) => {
        if (r.sep) {
          return `<tr class="section-sep"><td colspan="${items.length + 1}">${esc(r.sep)}</td></tr>`;
        }
        let targetVal = null;
        if (r.num && r.best) {
          const vals = items.map((e) => r.num(e)).filter((v) => v !== null && v !== undefined);
          if (vals.length >= 2) {
            targetVal = r.best === "max" ? Math.max(...vals) : Math.min(...vals);
          }
        }
        const cells = items
          .map((e) => {
            const raw = r.num ? r.num(e) : null;
            const isBest = targetVal !== null && raw === targetVal;
            const text = r.fmt ? r.fmt(e) : r.get(e);
            const cls = [r.num || r.mono ? "mono" : "", isBest ? "compare-best" : ""].filter(Boolean).join(" ");
            return `<td class="${cls}">${esc(text)}</td>`;
          })
          .join("");
        return `<tr><th>${esc(r.label)}</th>${cells}</tr>`;
      })
      .join("");

    $("compare-modal-body").innerHTML = `<div class="table-scroll"><table class="compare-table">${thead}<tbody>${tbody}</tbody></table></div>`;
    $("compare-backdrop").classList.remove("hidden");
    $("compare-modal").classList.remove("hidden");
    $("compare-close-btn").focus();
  }

  function closeCompareModal() {
    $("compare-backdrop").classList.add("hidden");
    $("compare-modal").classList.add("hidden");
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === "function") {
      state.lastFocusEl.focus();
    }
  }

  /* Slide-Over Setup Detail Drawer */
  function updateDrawerCompareBtn(id) {
    const inCmp = state.compareIds.includes(id);
    const btn = $("drawer-compare-btn");
    btn.textContent = inCmp ? "In Compare (Remove)" : "+ Add to Compare";
    btn.disabled = !inCmp && state.compareIds.length >= 4;
  }

  function openDrawer(id, triggerEl) {
    const e = state.data.entries.find((x) => x.id === id);
    if (!e) return;
    state.activeDrawerId = id;
    state.lastFocusEl = triggerEl || document.activeElement;

    const badges = [
      `<span class="tag tag-tier" style="--tier-color:${tierColor(e.hardware.tier_id)}"><span class="pill-dot" style="background:${tierColor(e.hardware.tier_id)}"></span>${esc(e.hardware.label)}</span>`,
      `<span class="tag">${esc(e.model.precision)} / ${esc(e.serving.kv_dtype)} KV</span>`,
      `<span class="tag">${esc(e.serving.max_context_label)} ctx</span>`,
    ];
    if (e.tier_champion) badges.push(`<span class="tag tag-champ">${esc(e.badge || "Tier Champion")}</span>`);
    else if (e.badge) badges.push(`<span class="tag">${esc(e.badge)}</span>`);
    if (e.model.vision) badges.push(`<span class="tag tag-pass">Vision</span>`);

    $("drawer-badges").innerHTML = badges.join("");
    $("drawer-title").textContent = e.name;
    $("drawer-checkpoint").textContent = `${e.model.checkpoint} | Verified ${e.verified_date}`;
    updateDrawerCompareBtn(id);

    const specItems = [
      ["Hardware & VRAM", `${e.hardware.label} (${e.hardware.vram_gb} GB, ${e.hardware.arch})`],
      ["Interconnect & Power", `${e.hardware.interconnect} | ${e.hardware.power_cap_note}`],
      ["Engine & Stack", `${e.serving.engine} (${e.serving.engine_version})`],
      ["Parallelism & KV", `${e.serving.parallelism} | ${e.serving.kv_dtype} KV (${fmtPlain(e.serving.kv_tokens, 0)} tokens)`],
      ["Speculative Drafter", e.model.drafter || "None"],
      ["Vision Support", e.model.vision_detail || (e.model.vision ? "Enabled" : "Disabled")],
      ["Precision Detail", e.model.precision_detail],
      ["Host Environment", e.hardware.host_notes],
    ];

    const metricItems = [
      ["Code / Tech / Prose", `${fmtPlain(e.speed.archetype_code_tps, 1)} / ${fmtPlain(e.speed.archetype_tech_tps, 1)} / ${fmtPlain(e.speed.archetype_prose_tps, 1)} tok/s`],
      ["Step Latency", `${e.speed.step_ms_range || fmtPlain(e.speed.step_ms, 2)} ms`],
      ["LMX R1 / C1", `${fmtPlain(e.speed.lmx_r1_tps, 1)} / ${fmtPlain(e.speed.lmx_c1_tps, 1)} tok/s`],
      ["SPEED-Bench 1k c1/c2/c4", `${fmtPlain(e.speed.sb_1k_c1_tps, 1)} / ${fmtPlain(e.speed.sb_1k_c2_tps, 1)} / ${fmtPlain(e.speed.sb_1k_c4_tps, 1)}`],
      ["SPEED-Bench 16k c1", fmtPlain(e.speed.sb_16k_c1_tps, 1, " tok/s")],
      ["10K Prefill / TTFT", `${fmtPlain(e.long_context.prefill_10k_tps, 0, " tok/s")} (${fmtPlain(e.long_context.prefill_10k_ttft_s, 2, "s")})`],
      ["Max-Ctx Prefill / Dec", `${e.long_context.max_ctx_tested_label || "-"}: ${fmtPlain(e.long_context.max_ctx_prefill_tps, 0)} / ${fmtPlain(e.long_context.max_ctx_decode_tps, 1)}`],
      ["Max-Ctx Warm TTFT", fmtPlain(e.long_context.max_ctx_warm_ttft_s, 3, "s")],
      ["Needle Recall", e.long_context.recall_label || "-"],
      ["Mean NLL", e.quality.nll !== null ? `${fmtPlain(e.quality.nll, 4)} (${e.quality.nll_delta_vs_ref || "ref"})` : "-"],
      ["MMLU-1140", e.quality.mmlu_1140_pct !== null ? `${fmtPlain(e.quality.mmlu_1140_pct, 2)}% (${e.quality.mmlu_1140_detail || ""})` : (e.quality.mmlu_1140_detail || "-")],
      ["GSM8K", e.quality.gsm8k_pct !== null ? `${fmtPlain(e.quality.gsm8k_pct, 1)}% (${e.quality.gsm8k_detail || ""})` : "-"],
      ["HumanEval+", e.quality.humaneval_plus_pct !== null ? `${fmtPlain(e.quality.humaneval_plus_pct, 2)}% (${e.quality.humaneval_plus_detail || ""})` : "-"],
      ["CRUD-Bench", e.quality.crud_bench_pct !== null ? `${fmtPlain(e.quality.crud_bench_pct, 2)}% (${e.quality.crud_bench_detail || ""})` : "-"],
      ["Goldens / Agentic", `${e.quality.goldens || "-"} | ${e.quality.agentic_checks || "-"}`],
      ["Thermals / Power", `${fmtPlain(e.thermals.max_temp_c, 0, " C")} peak (${e.thermals.power_note || ""})`],
    ];

    const notesList = [
      e.speed.step_ms_note,
      e.speed.lmx_peak_note,
      e.speed.extra_throughput_note,
      e.quality.extra_quality_note,
    ].filter(Boolean);

    const relatedHtml = (e.related_repos || []).length
      ? `<div class="related-links">${e.related_repos
          .map((r) => `<a class="btn btn-subtle btn-sm" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.label)} ↗</a>`)
          .join("")}</div>`
      : "";

    $("drawer-body").innerHTML = `
      <p class="drawer-headline">${esc(e.summary.headline)}</p>

      <div class="summary-box adv">
        <h3>Best For</h3>
        <p style="margin:0;font-size:0.82rem;color:var(--text-primary)">${esc(e.summary.best_for)}</p>
      </div>

      <div class="pros-cons-grid">
        <div class="summary-box pros">
          <h3>Pros</h3>
          <ul>${(e.summary.pros || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        <div class="summary-box cons">
          <h3>Cons &amp; Tradeoffs</h3>
          <ul>${(e.summary.cons || []).map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        </div>
      </div>

      ${(e.summary.key_advantages || []).length ? `
        <div class="summary-box adv">
          <h3>Key Engineering Advantages</h3>
          <ul>${e.summary.key_advantages.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
        </div>
      ` : ""}

      <div class="recipe-box">
        <div class="recipe-head">
          <span>${esc(e.launch_recipe.title)}</span>
          <button type="button" id="copy-recipe-btn" class="btn btn-primary btn-sm">Copy Command</button>
        </div>
        ${e.launch_recipe.notes ? `<div class="recipe-notes">${esc(e.launch_recipe.notes)}</div>` : ""}
        <pre class="recipe-code" id="recipe-code-block">${esc(e.launch_recipe.command)}</pre>
      </div>

      <div>
        <h3 style="margin:0 0 0.5rem;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted)">Verified Telemetry Breakdown</h3>
        <div class="metric-kv-grid">
          ${metricItems.map(([k, v]) => `<div class="spec-box"><div class="spec-k">${esc(k)}</div><div class="spec-v mono">${esc(v)}</div></div>`).join("")}
        </div>
      </div>

      ${notesList.length ? `
        <div class="summary-box">
          <h3 style="color:var(--text-secondary)">Verification Notes</h3>
          <ul>${notesList.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
        </div>
      ` : ""}

      <div>
        <h3 style="margin:0 0 0.5rem;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted)">Hardware &amp; Serving Specification</h3>
        <div class="spec-grid">
          ${specItems.map(([k, v]) => `<div class="spec-box"><div class="spec-k">${esc(k)}</div><div class="spec-v">${esc(v)}</div></div>`).join("")}
        </div>
      </div>

      ${relatedHtml}
    `;

    $("copy-recipe-btn").addEventListener("click", () => copyText(e.launch_recipe.command, $("copy-recipe-btn")));

    $("drawer-backdrop").classList.remove("hidden");
    $("detail-drawer").classList.remove("hidden");
    $("drawer-close-btn").focus();
  }

  function closeDrawer() {
    state.activeDrawerId = null;
    $("drawer-backdrop").classList.add("hidden");
    $("detail-drawer").classList.add("hidden");
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === "function") {
      state.lastFocusEl.focus();
    }
  }

  async function copyText(text, btn) {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {}
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch (_) {}
      document.body.removeChild(ta);
    }
    const orig = btn.textContent;
    btn.textContent = ok ? "Copied!" : "Copy Failed";
    setTimeout(() => {
      btn.textContent = orig;
    }, 1800);
  }

  function resetFilters() {
    state.tier = "all";
    state.model = "all";
    state.precision = "all";
    state.engine = "all";
    state.minCtx = 0;
    state.visionOnly = false;
    state.championsOnly = false;
    state.search = "";
    $("search-input").value = "";
    $("min-ctx-select").value = "0";
    $("vision-only-toggle").checked = false;
    $("champions-only-toggle").checked = false;
    renderAll();
  }

  function bindGlobalEvents() {
    $("search-input").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderAll();
    });
    $("min-ctx-select").addEventListener("change", (e) => {
      state.minCtx = Number(e.target.value) || 0;
      renderAll();
    });
    $("vision-only-toggle").addEventListener("change", (e) => {
      state.visionOnly = e.target.checked;
      renderAll();
    });
    $("champions-only-toggle").addEventListener("change", (e) => {
      state.championsOnly = e.target.checked;
      renderAll();
    });
    $("reset-filters-btn").addEventListener("click", resetFilters);
    $("empty-reset-btn").addEventListener("click", resetFilters);

    $("bar-metric-select").addEventListener("change", (e) => {
      state.barMetric = e.target.value;
      renderBarChart(getFilteredEntries());
    });
    $("scatter-x-select").addEventListener("change", (e) => {
      state.scatterX = e.target.value;
      renderScatterChart(getFilteredEntries());
    });
    $("scatter-y-select").addEventListener("change", (e) => {
      state.scatterY = e.target.value;
      renderScatterChart(getFilteredEntries());
    });

    $("preset-tabs").querySelectorAll(".preset-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.preset = tab.dataset.preset;
        $("preset-tabs").querySelectorAll(".preset-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderTable(getFilteredEntries());
      });
    });

    $("drawer-close-btn").addEventListener("click", closeDrawer);
    $("drawer-backdrop").addEventListener("click", closeDrawer);
    $("drawer-compare-btn").addEventListener("click", () => {
      if (state.activeDrawerId) toggleCompare(state.activeDrawerId);
    });

    $("compare-clear-btn").addEventListener("click", () => {
      state.compareIds = [];
      renderCompareDock();
      renderTable(getFilteredEntries());
    });
    $("compare-open-btn").addEventListener("click", openCompareModal);
    $("compare-close-btn").addEventListener("click", closeCompareModal);
    $("compare-backdrop").addEventListener("click", closeCompareModal);

    document.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape") {
        if (!$("compare-modal").classList.contains("hidden")) closeCompareModal();
        else if (!$("detail-drawer").classList.contains("hidden")) closeDrawer();
      }
    });
  }

  function renderAll() {
    renderFacetPills();
    const filtered = getFilteredEntries();
    renderKPIs(filtered);
    renderBarChart(filtered);
    renderScatterChart(filtered);
    renderTable(filtered);
    renderCompareDock();
  }

  async function boot() {
    initTheme();
    try {
      state.data = await loadData();
    } catch (err) {
      $("table-status").textContent = "Error loading benchmark data: " + err.message;
      return;
    }
    renderHeaderMeta();
    renderTierChampions();
    bindGlobalEvents();
    renderAll();
  }

  boot();
})();
