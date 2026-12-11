(function () {
  "use strict";

  const STORAGE_KEY = "estudia_a2_cm_2026_v1";
  const STATUS_LABELS = {
    pendiente: "Pendiente",
    estudiando: "En estudio",
    vuelta1: "1ª Vuelta",
    vuelta2: "2ª Vuelta",
    dominado: "Dominado"
  };

  const DEFAULT_STATE = {
    theme: "light",
    temaStatus: {}, // { G1: 'estudiando', ... }
    temaNotes: {},  // { G1: 'mis notas' }
    falladas: [],   // ['Q-G1-1', 'REF-4', ...]
    testHistory: [],// [{ date, title, score, right, wrong, blank, total, durationSec }]
    fcProgress: {}, // { 'FC-1': { level: 'dificil'|'dudosa'|'dominada', nextDue: timestamp } }
    streak: { count: 1, lastDate: new Date().toISOString().slice(0, 10) },
    geminiApiKey: ""
  };

  let state = loadState();
  let selectedTemaId = "G1";
  let currentTest = null;
  let timerInterval = null;
  let currentFcIndex = 0;
  let currentFcList = [];
  let fcRevealed = false;
  let profChatHistory = [];
  let selectedTestTopics = new Set(window.ESTUDIA.TEMARIO.map((t) => t.id));

  // Helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        streak: updateStreak(parsed.streak)
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function updateStreak(streakObj) {
    const today = new Date().toISOString().slice(0, 10);
    if (!streakObj || !streakObj.lastDate) return { count: 1, lastDate: today };
    if (streakObj.lastDate === today) return streakObj;
    const prev = new Date(streakObj.lastDate);
    const curr = new Date(today);
    const diffDays = Math.round((curr - prev) / 86400000);
    if (diffDays === 1) return { count: (streakObj.count || 1) + 1, lastDate: today };
    return { count: 1, lastDate: today };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateBadges();
  }

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._timer);
    t._timer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function getAllQuestions() {
    const refFormatted = window.ESTUDIA.EXAMEN_REF.map((q) => ({
      id: `REF-${q.n}`,
      bloque: getTemaById(q.temaRef)?.bloque || "general",
      temaId: q.temaRef,
      enunciado: q.enunciado,
      opciones: q.opciones,
      correcta: q.correcta,
      explicacion: q.explicacion,
      isRef: true,
      numRef: q.n
    }));
    return [...window.ESTUDIA.PREGUNTAS_2026, ...refFormatted];
  }

  function getTemaById(id) {
    return window.ESTUDIA.TEMARIO.find((t) => t.id === id);
  }

  function getBloqueById(id) {
    return window.ESTUDIA.BLOQUES.find((b) => b.id === id);
  }

  // ================= NAVIGATION & THEME =================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("#themeToggleBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function setSidebarOpen(open) {
    $("#sidebar").classList.toggle("open", open);
    const bd = $("#sidebarBackdrop");
    if (bd) bd.hidden = !open;
  }

  function switchView(viewId) {
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${viewId}`));
    $$(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === viewId));
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });

    if (viewId === "dashboard") renderDashboard();
    if (viewId === "temario") { renderTemarioList(); renderTemaReader(selectedTemaId); }
    if (viewId === "tests") { renderCustomTopicPicker(); renderTestHistory(); updateBadges(); }
    if (viewId === "flashcards") renderFlashcards();
    if (viewId === "plazos") renderPlazos();
    if (viewId === "profesor") renderProfesorView();
    if (viewId === "examen-ref") renderRefExamPreview();
  }

  function updateBadges() {
    const studied = window.ESTUDIA.TEMARIO.filter((t) => {
      const st = state.temaStatus[t.id] || "pendiente";
      return st !== "pendiente";
    }).length;
    $("#navTemarioBadge").textContent = `${studied}/${window.ESTUDIA.TEMARIO.length}`;
    $("#navFalladasBadge").textContent = state.falladas.length;
    const inline = $("#falladasCountInline");
    if (inline) inline.textContent = state.falladas.length;
    $("#streakCount").textContent = state.streak.count;
  }

  // ================= DASHBOARD =================
  function renderDashboard() {
    const totalTemas = window.ESTUDIA.TEMARIO.length;
    const statusCounts = { pendiente: 0, estudiando: 0, vuelta1: 0, vuelta2: 0, dominado: 0 };
    window.ESTUDIA.TEMARIO.forEach((t) => {
      const st = state.temaStatus[t.id] || "pendiente";
      statusCounts[st]++;
    });
    const avanzados = statusCounts.vuelta1 + statusCounts.vuelta2 + statusCounts.dominado;
    const pctGlobal = Math.round(((statusCounts.estudiando * 0.25 + statusCounts.vuelta1 * 0.5 + statusCounts.vuelta2 * 0.8 + statusCounts.dominado) / totalTemas) * 100);

    const avgScore = state.testHistory.length
      ? (state.testHistory.reduce((acc, h) => acc + h.score10, 0) / state.testHistory.length).toFixed(2)
      : "—";

    const fcDominadas = Object.values(state.fcProgress).filter((p) => p.level === "dominada").length;

    $("#dashboardKpis").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Avance global del temario</div>
        <div class="kpi-value">${pctGlobal}%</div>
        <div class="kpi-sub">${statusCounts.dominado} dominados · ${avanzados} con ≥1ª vuelta · ${totalTemas} totales</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Nota media en tests</div>
        <div class="kpi-value">${avgScore}${avgScore !== "—" ? " / 10" : ""}</div>
        <div class="kpi-sub">${state.testHistory.length} evaluaciones realizadas</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Preguntas falladas pendientes</div>
        <div class="kpi-value" style="color: ${state.falladas.length ? "var(--danger)" : "var(--success)"}">${state.falladas.length}</div>
        <div class="kpi-sub">Se eliminan automáticamente al acertarlas</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Flashcards dominadas</div>
        <div class="kpi-value">${fcDominadas} / ${window.ESTUDIA.FLASHCARDS.length}</div>
        <div class="kpi-sub">Plazos, artículos, porcentajes y órganos CM</div>
      </div>
    `;

    // Progreso por bloque
    $("#blockProgressList").innerHTML = window.ESTUDIA.BLOQUES.map((b) => {
      const temasB = window.ESTUDIA.TEMARIO.filter((t) => t.bloque === b.id);
      const pts = temasB.reduce((sum, t) => {
        const st = state.temaStatus[t.id] || "pendiente";
        return sum + (st === "dominado" ? 1 : st === "vuelta2" ? 0.8 : st === "vuelta1" ? 0.5 : st === "estudiando" ? 0.25 : 0);
      }, 0);
      const pct = Math.round((pts / temasB.length) * 100);
      const dom = temasB.filter((t) => state.temaStatus[t.id] === "dominado").length;
      return `
        <div class="bp-row">
          <div class="bp-head">
            <span>${b.nombre}</span>
            <span>${pct}% <span class="muted">(${dom}/${temasB.length} dominados)</span></span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%; background:${b.color}"></div>
          </div>
        </div>
      `;
    }).join("");

    // Últimos tests
    if (!state.testHistory.length) {
      $("#recentTestsList").innerHTML = `<p class="muted">Aún no has realizado ningún test. Empieza con un simulacro rápido o prueba el Examen Real 1993/2024.</p>`;
    } else {
      $("#recentTestsList").innerHTML = state.testHistory.slice(0, 5).map((h) => `
        <div class="recent-item">
          <div>
            <strong>${escapeHtml(h.title)}</strong>
            <div class="muted">${h.date} · ✔ ${h.right} · ✖ ${h.wrong} · ⚪ ${h.blank}</div>
          </div>
          <span class="badge ${h.score10 >= 5 ? "badge-success" : "badge-danger"}">${h.score10.toFixed(2)} / 10</span>
        </div>
      `).join("");
    }

    // Recomendaciones estratégicas A2 CM
    const nextPending = window.ESTUDIA.TEMARIO.find((t) => !state.temaStatus[t.id] || state.temaStatus[t.id] === "pendiente") || window.ESTUDIA.TEMARIO[0];
    $("#studyRecommendations").innerHTML = `
      <div class="reco-box">
        <h4>1. Siguiente tema recomendado</h4>
        <p><strong>${nextPending.codigo}:</strong> ${escapeHtml(nextPending.tituloCorto)}</p>
        <button class="btn btn-primary btn-sm" id="recoOpenTemaBtn">Abrir resumen →</button>
      </div>
      <div class="reco-box">
        <h4>2. Peso del Bloque IV (40% del temario)</h4>
        <p>32 de los 80 temas son de Fomento del Empleo y Formación (Ley 3/2023, RD 438/2024, LO 3/2022, RD 659/2023 y normativa CM). Prioriza darles al menos 2 vueltas.</p>
        <button class="btn btn-secondary btn-sm" id="recoBloque4Btn">Ir al Bloque IV →</button>
      </div>
      <div class="reco-box">
        <h4>3. Calibra el nivel del Tribunal</h4>
        <p>Haz el cuestionario oficial de la convocatoria 1993/2024 (85 preguntas) para ver la literalidad exacta con la que pregunta la Comunidad de Madrid.</p>
        <button class="btn btn-outline btn-sm" id="recoRefExamBtn">Ver Examen Real →</button>
      </div>
    `;
    $("#recoOpenTemaBtn").onclick = () => openTema(nextPending.id);
    $("#recoBloque4Btn").onclick = () => { $("#temarioBlockFilter").value = "b4"; switchView("temario"); };
    $("#recoRefExamBtn").onclick = () => switchView("examen-ref");
  }

  // ================= TEMARIO Y RESÚMENES =================
  function openTema(temaId) {
    selectedTemaId = temaId;
    const t = getTemaById(temaId);
    if (t && $("#temarioBlockFilter").value !== "all" && $("#temarioBlockFilter").value !== t.bloque) {
      $("#temarioBlockFilter").value = "all";
    }
    switchView("temario");
  }

  function renderTemarioList() {
    const blockFilter = $("#temarioBlockFilter").value;
    const statusFilter = $("#temarioStatusFilter").value;
    const filtered = window.ESTUDIA.TEMARIO.filter((t) => {
      const okB = blockFilter === "all" || t.bloque === blockFilter;
      const st = state.temaStatus[t.id] || "pendiente";
      const okS = statusFilter === "all" || st === statusFilter;
      return okB && okS;
    });

    if (!filtered.length) {
      $("#temarioList").innerHTML = `<div class="card muted">No hay temas que coincidan con los filtros seleccionados.</div>`;
      return;
    }

    $("#temarioList").innerHTML = filtered.map((t) => {
      const st = state.temaStatus[t.id] || "pendiente";
      const hasNote = Boolean((state.temaNotes[t.id] || "").trim());
      return `
        <div class="tema-card ${t.id === selectedTemaId ? "selected" : ""}" data-tema-id="${t.id}">
          <div class="tema-card-top">
            <span class="tema-code">${t.codigo} · ${getBloqueById(t.bloque).corto}</span>
            <span class="status-pill st-${st}">${STATUS_LABELS[st]}${hasNote ? " · 📝" : ""}</span>
          </div>
          <div class="tema-card-title">${escapeHtml(t.tituloCorto)}</div>
        </div>
      `;
    }).join("");

    $$(".tema-card").forEach((el) => {
      el.addEventListener("click", () => {
        selectedTemaId = el.dataset.temaId;
        renderTemarioList();
        renderTemaReader(selectedTemaId);
        if (window.innerWidth <= 1024) {
          $("#temaReader").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function renderTemaReader(temaId) {
    const t = getTemaById(temaId);
    if (!t) return;
    const res = window.ESTUDIA.RESUMENES[temaId];
    const st = state.temaStatus[temaId] || "pendiente";
    const note = state.temaNotes[temaId] || "";
    const qsCount = getAllQuestions().filter((q) => q.temaId === temaId).length;

    const seccionesHtml = res
      ? res.secciones.map((s) => `
          <div class="summary-section">
            <h4>${escapeHtml(s.titulo)}</h4>
            <ul>${s.puntos.map((p) => `<li>${p}</li>`).join("")}</ul>
          </div>
        `).join("")
      : `<p class="muted">Resumen en preparación.</p>`;

    const trampasHtml = res && res.trampas && res.trampas.length
      ? `
        <div class="trap-box">
          <h4>⚠️ Ojo en examen A2 Comunidad de Madrid (trampas habituales)</h4>
          <ul>${res.trampas.map((tr) => `<li>${escapeHtml(tr)}</li>`).join("")}</ul>
        </div>
      `
      : "";

    $("#temaReader").innerHTML = `
      <div class="reader-top">
        <div>
          <span class="badge badge-primary">${t.codigo} · ${getBloqueById(t.bloque).nombre}</span>
          <h3 style="margin:8px 0 0; font-size:20px;">${escapeHtml(t.tituloCorto)}</h3>
        </div>
        <div class="header-actions">
          <select id="readerStatusSelect" class="select-input" aria-label="Estado de estudio">
            ${Object.entries(STATUS_LABELS).map(([k, v]) => `<option value="${k}" ${st === k ? "selected" : ""}>${v}</option>`).join("")}
          </select>
          <button class="btn btn-primary btn-sm" id="readerTestBtn">📝 Test del tema (${qsCount})</button>
          <button class="btn btn-outline btn-sm" id="readerProfBtn">🧑‍🏫 Explicar / Truco IA</button>
          <button class="btn btn-secondary btn-sm" id="readerPrintBtn">🖨️ Imprimir</button>
        </div>
      </div>

      <div class="reader-official-box">
        <strong>Epígrafe oficial (BOCM 23/10/2026):</strong><br/>
        ${escapeHtml(t.epigrafeOficial)}
      </div>

      <div class="law-chips">
        ${t.leyes.map((l) => `<span class="law-chip">⚖️ ${escapeHtml(l)}</span>`).join("")}
      </div>

      ${seccionesHtml}
      ${trampasHtml}

      <div class="notes-box">
        <label for="temaNotesArea" style="font-weight:700; font-size:13.5px; display:block; margin-bottom:6px;">
          📝 Mis apuntes y reglas mnemotécnicas (guardado automático)
        </label>
        <textarea id="temaNotesArea" placeholder="Anota aquí artículos que se te resistan, esquemas propios o fechas clave...">${escapeHtml(note)}</textarea>
      </div>
    `;

    $("#readerStatusSelect").addEventListener("change", (e) => {
      state.temaStatus[temaId] = e.target.value;
      saveState();
      renderTemarioList();
      showToast(`${t.codigo} marcado como "${STATUS_LABELS[e.target.value]}"`);
    });

    $("#readerTestBtn").addEventListener("click", () => {
      const qs = getAllQuestions().filter((q) => q.temaId === temaId);
      if (!qs.length) {
        showToast("Este tema aún no tiene preguntas asociadas.");
        return;
      }
      switchView("tests");
      launchTest({
        title: `Test ${t.codigo} — ${t.tituloCorto}`,
        questions: qs,
        mode: "estudio",
        penalty: 0.25
      });
    });

    $("#readerPrintBtn").addEventListener("click", () => window.print());

    $("#readerProfBtn").addEventListener("click", () => {
      askProfesorAboutTopic(t.id);
    });

    $("#temaNotesArea").addEventListener("input", (e) => {
      state.temaNotes[temaId] = e.target.value;
      saveState();
    });
  }

  // ================= TESTS Y SIMULACROS =================
  function getCustomPool() {
    const scope = $("#testScope").value;
    const includeRef = $("#includeRefInCustom") ? $("#includeRefInCustom").checked : true;
    const allQs = includeRef ? getAllQuestions() : window.ESTUDIA.PREGUNTAS_2026;

    if (scope === "falladas") {
      return getAllQuestions().filter((q) => state.falladas.includes(q.id));
    }
    if (scope === "all") {
      return allQs;
    }
    // custom multi-bloque / multi-tema
    return allQs.filter((q) => selectedTestTopics.has(q.temaId));
  }

  function renderCustomTopicPicker() {
    const scope = $("#testScope").value;
    const picker = $("#customTopicPicker");
    if (!picker) return;
    picker.hidden = scope !== "custom";

    const includeRef = $("#includeRefInCustom") ? $("#includeRefInCustom").checked : true;
    const allQs = includeRef ? getAllQuestions() : window.ESTUDIA.PREGUNTAS_2026;
    const countsByTema = {};
    allQs.forEach((q) => { countsByTema[q.temaId] = (countsByTema[q.temaId] || 0) + 1; });

    const pool = getCustomPool();
    const poolBadge = $("#testPoolBadge");
    if (poolBadge) poolBadge.textContent = `${pool.length} preguntas disponibles`;

    if (scope !== "custom") return;

    // Píldoras de bloque (activar/desactivar bloque entero)
    $("#pickerBlockPills").innerHTML = window.ESTUDIA.BLOQUES.map((b) => {
      const temasB = window.ESTUDIA.TEMARIO.filter((t) => t.bloque === b.id);
      const checkedCount = temasB.filter((t) => selectedTestTopics.has(t.id)).length;
      const cls = checkedCount === temasB.length ? "active" : checkedCount > 0 ? "partial" : "";
      return `
        <button type="button" class="block-toggle-pill ${cls}" data-toggle-block="${b.id}">
          <span class="block-dot" style="background:${b.color}"></span>
          <span>${b.corto} (${checkedCount}/${temasB.length})</span>
        </button>
      `;
    }).join("");

    $$("[data-toggle-block]").forEach((btn) => {
      btn.onclick = () => {
        const bId = btn.dataset.toggleBlock;
        const temasB = window.ESTUDIA.TEMARIO.filter((t) => t.bloque === bId);
        const allSelected = temasB.every((t) => selectedTestTopics.has(t.id));
        temasB.forEach((t) => {
          if (allSelected) selectedTestTopics.delete(t.id);
          else selectedTestTopics.add(t.id);
        });
        renderCustomTopicPicker();
      };
    });

    // Resumen de selección
    const selCount = selectedTestTopics.size;
    $("#pickerSelectionSummary").textContent = selCount === 0
      ? "Ningún tema seleccionado. Marca 1 o más bloques o temas concretos abajo."
      : selCount === window.ESTUDIA.TEMARIO.length
        ? `Todos los bloques seleccionados (80/80 temas) · ${pool.length} preguntas disponibles.`
        : `${selCount} tema${selCount === 1 ? "" : "s"} seleccionado${selCount === 1 ? "" : "s"} · ${pool.length} preguntas disponibles.`;

    // Filtro por búsqueda
    const q = ($("#pickerSearchInput").value || "").trim().toLowerCase();

    $("#pickerGroups").innerHTML = window.ESTUDIA.BLOQUES.map((b) => {
      const temasB = window.ESTUDIA.TEMARIO.filter((t) => {
        if (t.bloque !== b.id) return false;
        if (!q) return true;
        return `${t.codigo} ${t.tituloCorto} ${t.leyes.join(" ")}`.toLowerCase().includes(q);
      });
      if (!temasB.length) return "";
      const checkedInGroup = temasB.filter((t) => selectedTestTopics.has(t.id)).length;
      return `
        <details class="picker-group" ${q || checkedInGroup > 0 && checkedInGroup < temasB.length ? "open" : ""}>
          <summary class="picker-group-head">
            <span><span class="block-dot" style="display:inline-block;margin-right:6px;background:${b.color}"></span>${b.nombre}</span>
            <span class="muted">${checkedInGroup}/${temasB.length} marcados</span>
          </summary>
          <div class="picker-topics-grid">
            ${temasB.map((t) => {
              const isChecked = selectedTestTopics.has(t.id);
              const qCount = countsByTema[t.id] || 0;
              return `
                <label class="picker-topic-item ${isChecked ? "checked" : ""}">
                  <input type="checkbox" data-pick-tema="${t.id}" ${isChecked ? "checked" : ""} />
                  <span><strong>${t.codigo}</strong> · ${escapeHtml(t.tituloCorto)}</span>
                  <span class="picker-q-count">${qCount}p</span>
                </label>
              `;
            }).join("")}
          </div>
        </details>
      `;
    }).join("") || `<div class="muted" style="padding:10px;">Sin temas que coincidan con "${escapeHtml(q)}".</div>`;

    $$("[data-pick-tema]").forEach((cb) => {
      cb.onchange = () => {
        if (cb.checked) selectedTestTopics.add(cb.dataset.pickTema);
        else selectedTestTopics.delete(cb.dataset.pickTema);
        renderCustomTopicPicker();
      };
    });
  }

  function renderOptionsBreakdownHtml(q, chosenIdx) {
    const letters = ["a", "b", "c", "d"];
    const perOpt = (window.ESTUDIA.EXPLICACIONES_OPCIONES || {})[q.id];
    if (!perOpt || perOpt.length !== 4) {
      return `<p style="margin:6px 0 8px;">${escapeHtml(q.explicacion)}</p>`;
    }
    return `
      <div class="opt-breakdown">
        ${perOpt.map((exp, idx) => {
          const isCorrect = idx === q.correcta;
          const isUserWrong = chosenIdx === idx && !isCorrect;
          const cls = isCorrect ? "is-correct" : isUserWrong ? "is-user-wrong" : "is-wrong";
          const icon = isCorrect ? "✅" : isUserWrong ? "❌ (Tu respuesta)" : "✖";
          return `
            <div class="opt-breakdown-item ${cls}">
              <strong>${icon} Opción ${letters[idx].toUpperCase()}:</strong> ${escapeHtml(exp)}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startConfiguredTest() {
    const scope = $("#testScope").value;
    const countVal = $("#testCount").value;
    const mode = $("#testMode").value;
    const penalty = parseFloat($("#testPenalty").value);

    let pool = getCustomPool();
    let title = "";

    if (scope === "falladas") {
      title = "Repaso de preguntas falladas";
    } else if (scope === "all") {
      title = "Simulacro Temario Oficial 2026";
    } else {
      const sel = Array.from(selectedTestTopics);
      if (!sel.length) {
        showToast("Selecciona al menos 1 bloque o tema antes de comenzar.");
        return;
      }
      title = sel.length <= 3
        ? `Test personalizado (${sel.join(", ")})`
        : `Test personalizado (${sel.length} temas)`;
    }

    if (!pool.length) {
      showToast("No hay preguntas disponibles para la selección actual.");
      return;
    }

    pool = shuffle(pool);
    const limit = countVal === "all" ? pool.length : Math.min(parseInt(countVal, 10), pool.length);
    launchTest({
      title: `${title} (${limit} preg.)`,
      questions: pool.slice(0, limit),
      mode,
      penalty
    });
  }

  function launchTest({ title, questions, mode, penalty }) {
    clearInterval(timerInterval);
    currentTest = {
      title,
      questions,
      mode,
      penalty,
      index: 0,
      answers: {}, // { idx: chosenOptionIdx }
      elapsedSec: 0,
      finished: false
    };

    $("#testConfigPanel").hidden = true;
    $("#testHistoryCard").hidden = true;
    $("#testResultsPanel").hidden = true;
    $("#testRunnerPanel").hidden = false;

    $("#testModeLabel").textContent = mode === "examen" ? "Modo Examen Oficial" : "Modo Estudio (inmediato)";
    $("#testTimer").textContent = "00:00";

    timerInterval = setInterval(() => {
      if (currentTest && !currentTest.finished) {
        currentTest.elapsedSec++;
        $("#testTimer").textContent = formatTime(currentTest.elapsedSec);
      }
    }, 1000);

    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const ct = currentTest;
    const q = ct.questions[ct.index];
    const chosen = ct.answers[ct.index];
    const showFeedback = ct.mode === "estudio" && chosen !== undefined;
    const tema = getTemaById(q.temaId);

    $("#testProgressText").textContent = `Pregunta ${ct.index + 1} de ${ct.questions.length}`;
    $("#prevQuestionBtn").disabled = ct.index === 0;
    $("#nextQuestionBtn").textContent = ct.index === ct.questions.length - 1 ? "Finalizar →" : "Siguiente →";

    const letters = ["a", "b", "c", "d"];
    $("#testQuestionCard").innerHTML = `
      <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <span class="badge badge-info">${q.isRef ? `Examen Real 1993/2024 · Nº ${q.numRef}` : `Temario 2026`} · ${q.temaId}${tema ? ` (${escapeHtml(tema.tituloCorto.slice(0, 42))})` : ""}</span>
        ${chosen !== undefined && ct.mode === "examen" ? `<button class="btn-ghost-sm" style="flex:0" id="clearAnswerBtn">Dejar en blanco</button>` : ""}
      </div>
      <div class="q-stem">${escapeHtml(q.enunciado)}</div>
      <div class="options-list">
        ${q.opciones.map((opt, idx) => {
          let cls = "option-btn";
          if (showFeedback) {
            if (idx === q.correcta) cls += " correct";
            else if (idx === chosen) cls += " wrong";
          } else if (idx === chosen) {
            cls += " selected";
          }
          return `
            <button class="${cls}" data-opt="${idx}" ${showFeedback ? "disabled" : ""}>
              <span class="opt-letter">${letters[idx]}</span>
              <span>${escapeHtml(opt)}</span>
            </button>
          `;
        }).join("")}
      </div>
      ${showFeedback ? `
        <div class="explanation-box">
          <strong>${chosen === q.correcta ? "✅ ¡Correcta!" : `❌ Incorrecta — La respuesta correcta es la ${letters[q.correcta].toUpperCase()}`}</strong>
          ${renderOptionsBreakdownHtml(q, chosen)}
          <div style="margin-top:10px;">
            <button class="btn btn-outline btn-sm" id="askProfCurrentQBtn">🧑‍🏫 Explicar con el Profesor IA y ver truco de memoria</button>
          </div>
        </div>
      ` : ""}
    `;

    $$(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.opt, 10);
        ct.answers[ct.index] = idx;
        if (ct.mode === "estudio") {
          trackFallada(q.id, idx === q.correcta);
        }
        renderCurrentQuestion();
      });
    });

    const clearBtn = $("#clearAnswerBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        delete ct.answers[ct.index];
        renderCurrentQuestion();
      });
    }

    const askProfBtn = $("#askProfCurrentQBtn");
    if (askProfBtn) {
      askProfBtn.addEventListener("click", () => {
        askProfesorAboutQuestion(q, chosen);
      });
    }

    // Dots
    $("#questionDots").innerHTML = ct.questions.map((qq, i) => {
      let cls = "q-dot";
      if (i === ct.index) cls += " current";
      const ans = ct.answers[i];
      if (ans !== undefined) {
        if (ct.mode === "estudio") cls += ans === qq.correcta ? " dot-ok" : " dot-bad";
        else cls += " answered";
      }
      return `<button class="${cls}" data-dot="${i}">${i + 1}</button>`;
    }).join("");

    $$(".q-dot").forEach((d) => {
      d.addEventListener("click", () => {
        ct.index = parseInt(d.dataset.dot, 10);
        renderCurrentQuestion();
      });
    });
  }

  function trackFallada(qId, isCorrect) {
    if (isCorrect) {
      state.falladas = state.falladas.filter((id) => id !== qId);
    } else if (!state.falladas.includes(qId)) {
      state.falladas.push(qId);
    }
    saveState();
  }

  function finishTest() {
    if (!currentTest) return;
    clearInterval(timerInterval);
    currentTest.finished = true;

    let right = 0, wrong = 0, blank = 0;
    const letters = ["a", "b", "c", "d"];

    currentTest.questions.forEach((q, i) => {
      const ans = currentTest.answers[i];
      if (ans === undefined) {
        blank++;
      } else if (ans === q.correcta) {
        right++;
        trackFallada(q.id, true);
      } else {
        wrong++;
        trackFallada(q.id, false);
      }
    });

    const total = currentTest.questions.length;
    const netPoints = Math.max(0, right - wrong * currentTest.penalty);
    const score10 = (netPoints / total) * 10;

    state.testHistory.unshift({
      date: new Date().toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short" }),
      title: currentTest.title,
      score10: Number(score10.toFixed(2)),
      right,
      wrong,
      blank,
      total,
      durationSec: currentTest.elapsedSec
    });
    state.testHistory = state.testHistory.slice(0, 40);
    saveState();

    $("#testRunnerPanel").hidden = true;
    $("#testResultsPanel").hidden = false;

    const reviewHtml = currentTest.questions.map((q, i) => {
      const ans = currentTest.answers[i];
      const statusBadge = ans === undefined
        ? `<span class="badge badge-warning">En blanco</span>`
        : ans === q.correcta
          ? `<span class="badge badge-success">Correcta</span>`
          : `<span class="badge badge-danger">Fallada (marcaste ${letters[ans].toUpperCase()})</span>`;
      return `
        <div class="ref-q-item">
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:6px; flex-wrap:wrap;">
            <strong>${i + 1}. [${q.temaId}]</strong>
            ${statusBadge}
          </div>
          <div style="font-size:13.8px; margin-bottom:6px;">${escapeHtml(q.enunciado)}</div>
          <div style="font-size:13px; color:var(--success); font-weight:600;">
            ✔ Correcta (${letters[q.correcta].toUpperCase()}): ${escapeHtml(q.opciones[q.correcta])}
          </div>
          ${renderOptionsBreakdownHtml(q, ans)}
          <div style="margin-top:8px;">
            <button class="btn btn-outline btn-sm" data-review-prof="${i}">🧑‍🏫 Explicar esta pregunta con el Profesor IA</button>
          </div>
        </div>
      `;
    }).join("");

    $("#testResultsPanel").innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3>Resultado: ${escapeHtml(currentTest.title)}</h3>
            <span class="muted">Tiempo: ${formatTime(currentTest.elapsedSec)} · Penalización: -${currentTest.penalty} por fallo</span>
          </div>
          <span class="badge ${score10 >= 5 ? "badge-success" : "badge-danger"}" style="font-size:18px; padding:8px 14px;">
            ${score10.toFixed(2)} / 10
          </span>
        </div>
        <div class="kpi-grid" style="margin-top:12px;">
          <div class="kpi-card"><div class="kpi-label">Aciertos</div><div class="kpi-value" style="color:var(--success)">${right}</div></div>
          <div class="kpi-card"><div class="kpi-label">Fallos</div><div class="kpi-value" style="color:var(--danger)">${wrong}</div></div>
          <div class="kpi-card"><div class="kpi-label">En blanco</div><div class="kpi-value">${blank}</div></div>
          <div class="kpi-card"><div class="kpi-label">Puntuación neta</div><div class="kpi-value">${netPoints.toFixed(2)} / ${total}</div></div>
        </div>
        <div class="config-actions">
          <button class="btn btn-primary" id="backToTestConfigBtn">← Configurar otro test</button>
          ${state.falladas.length ? `<button class="btn btn-outline" id="retryFalladasBtn">🔁 Repasar mis ${state.falladas.length} falladas</button>` : ""}
        </div>
      </div>

      <div class="card mt-20">
        <h3>Revisión completa pregunta a pregunta</h3>
        <div class="ref-preview-list" style="margin-top:12px;">${reviewHtml}</div>
      </div>
    `;

    $("#backToTestConfigBtn").onclick = resetTestView;
    $$("[data-review-prof]").forEach((btn) => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.reviewProf, 10);
        askProfesorAboutQuestion(currentTest.questions[idx], currentTest.answers[idx]);
      };
    });
    const retryBtn = $("#retryFalladasBtn");
    if (retryBtn) {
      retryBtn.onclick = () => {
        $("#testScope").value = "falladas";
        resetTestView();
        startConfiguredTest();
      };
    }
  }

  function resetTestView() {
    clearInterval(timerInterval);
    currentTest = null;
    $("#testRunnerPanel").hidden = true;
    $("#testResultsPanel").hidden = true;
    $("#testConfigPanel").hidden = false;
    $("#testHistoryCard").hidden = false;
    renderTestHistory();
  }

  function renderTestHistory() {
    if (!state.testHistory.length) {
      $("#testHistoryList").innerHTML = `<p class="muted">Sin evaluaciones registradas todavía.</p>`;
      return;
    }
    $("#testHistoryList").innerHTML = `
      <div class="table-scroll">
      <table class="data-table">
        <thead><tr><th>Fecha</th><th>Test / Simulacro</th><th>Aciertos</th><th>Fallos</th><th>Blanco</th><th>Nota</th></tr></thead>
        <tbody>
          ${state.testHistory.map((h) => `
            <tr>
              <td>${h.date}</td>
              <td>${escapeHtml(h.title)}</td>
              <td style="color:var(--success);font-weight:700">${h.right}</td>
              <td style="color:var(--danger);font-weight:700">${h.wrong}</td>
              <td>${h.blank}</td>
              <td><span class="badge ${h.score10 >= 5 ? "badge-success" : "badge-danger"}">${h.score10.toFixed(2)}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      </div>
    `;
  }

  // ================= FLASHCARDS =================
  function renderFlashcards() {
    const blockFilter = $("#fcBlockFilter").value;
    const dueFilter = $("#fcFilterDue").value;
    const now = Date.now();

    currentFcList = window.ESTUDIA.FLASHCARDS.filter((fc) => {
      if (blockFilter !== "all" && fc.bloque !== blockFilter) return false;
      const p = state.fcProgress[fc.id];
      if (dueFilter === "dificil") return p && p.level === "dificil";
      if (dueFilter === "due") return !p || !p.nextDue || p.nextDue <= now;
      return true;
    });

    const total = window.ESTUDIA.FLASHCARDS.length;
    const dom = Object.values(state.fcProgress).filter((p) => p.level === "dominada").length;
    const dif = Object.values(state.fcProgress).filter((p) => p.level === "dificil").length;

    $("#fcStatsBar").innerHTML = `
      <span class="badge badge-primary">Mostrando: ${currentFcList.length} tarjetas</span>
      <span class="badge badge-success">Dominadas: ${dom}/${total}</span>
      <span class="badge badge-danger">Difíciles: ${dif}</span>
    `;

    if (currentFcIndex >= currentFcList.length) currentFcIndex = 0;
    fcRevealed = false;
    drawCurrentFlashcard();
  }

  function drawCurrentFlashcard() {
    const stage = $("#flashcardStage");
    if (!currentFcList.length) {
      stage.innerHTML = `
        <div class="card empty-state">
          <div class="empty-icon">🎉</div>
          <h3>¡Al día con este bloque!</h3>
          <p>No tienes tarjetas pendientes de repaso en este filtro. Cambia a "Todas las tarjetas" si quieres repasar de nuevo.</p>
        </div>
      `;
      return;
    }

    const fc = currentFcList[currentFcIndex];
    const p = state.fcProgress[fc.id];
    const lvlBadge = p ? `<span class="badge ${p.level === "dominada" ? "badge-success" : p.level === "dificil" ? "badge-danger" : "badge-warning"}">${p.level}</span>` : `<span class="badge badge-info">Nueva</span>`;

    stage.innerHTML = `
      <div class="flashcard-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="badge badge-primary">${fc.temaId} · ${getBloqueById(fc.bloque).corto} (${currentFcIndex + 1}/${currentFcList.length})</span>
            ${lvlBadge}
          </div>
          <div class="fc-front">${escapeHtml(fc.frente)}</div>
          ${fcRevealed ? `<div class="fc-back"><strong>Respuesta exacta:</strong><br/>${escapeHtml(fc.reverso)}</div>` : ""}
        </div>

        <div class="fc-actions">
          ${!fcRevealed ? `
            <button class="btn btn-primary" id="fcRevealBtn">👁️ Mostrar respuesta</button>
            <button class="btn btn-secondary" id="fcSkipBtn">Saltar →</button>
          ` : `
            <button class="btn btn-outline" data-rate="dificil" style="border-color:var(--danger);color:var(--danger)">❌ Difícil (repasar hoy)</button>
            <button class="btn btn-secondary" data-rate="dudosa">🤔 Dudosa (en 2 días)</button>
            <button class="btn btn-primary" data-rate="dominada" style="background:var(--success)">✅ Dominada (en 7 días)</button>
          `}
        </div>
      </div>
    `;

    if (!fcRevealed) {
      $("#fcRevealBtn").onclick = () => { fcRevealed = true; drawCurrentFlashcard(); };
      $("#fcSkipBtn").onclick = () => { currentFcIndex = (currentFcIndex + 1) % currentFcList.length; drawCurrentFlashcard(); };
    } else {
      $$("[data-rate]").forEach((btn) => {
        btn.onclick = () => {
          const level = btn.dataset.rate;
          const days = level === "dominada" ? 7 : level === "dudosa" ? 2 : 0;
          state.fcProgress[fc.id] = { level, nextDue: Date.now() + days * 86400000 };
          saveState();
          currentFcIndex++;
          renderFlashcards();
        };
      });
    }
  }

  // ================= PLAZOS Y TABLAS MAESTRAS =================
  function renderPlazos() {
    const q = ($("#plazosFilterInput").value || "").trim().toLowerCase();
    $("#plazosContainer").innerHTML = window.ESTUDIA.PLAZOS_TABLAS.map((tbl) => {
      const rows = tbl.filas.filter((r) =>
        !q || `${r.concepto} ${r.dato} ${r.norma}`.toLowerCase().includes(q)
      );
      if (!rows.length) return "";
      return `
        <div class="card">
          <h3 style="margin:0 0 12px; font-size:15.5px; color:var(--primary);">${escapeHtml(tbl.titulo)}</h3>
          <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Concepto</th><th>Dato clave A2</th><th>Norma</th></tr></thead>
            <tbody>
              ${rows.map((r) => `
                <tr>
                  <td><strong>${escapeHtml(r.concepto)}</strong></td>
                  <td>${escapeHtml(r.dato)}</td>
                  <td class="muted">${escapeHtml(r.norma)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          </div>
        </div>
      `;
    }).join("") || `<div class="card muted">No hay coincidencias para "${escapeHtml(q)}".</div>`;
  }

  // ================= PROFESOR IA =================
  function formatGeminiMarkdown(md) {
    return escapeHtml(md)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\n\n+/g, "</p><p>")
      .replace(/\n/g, "<br/>")
      .replace(/^/, "<p>")
      .replace(/$/, "</p>");
  }

  function updateProfModeBadge() {
    const badge = $("#profModeBadge");
    if (!badge) return;
    if (state.geminiApiKey && state.geminiApiKey.trim()) {
      badge.textContent = "✨ Gemini IA Conectado (Temario 2026)";
      badge.className = "badge badge-info";
    } else {
      badge.textContent = "⚡ Tutor Offline Activo";
      badge.className = "badge badge-success";
    }
  }

  function renderProfesorView() {
    updateProfModeBadge();
    if ($("#geminiApiKeyInput")) {
      $("#geminiApiKeyInput").value = state.geminiApiKey || "";
    }

    // Poblar selector de temas si está vacío
    const sel = $("#profTemaSelect");
    if (sel && !sel.options.length) {
      sel.innerHTML = window.ESTUDIA.TEMARIO.map((t) =>
        `<option value="${t.id}">${t.codigo} — ${escapeHtml(t.tituloCorto)}</option>`
      ).join("");
    }

    // Mensaje inicial de bienvenida
    if (!profChatHistory.length) {
      profChatHistory.push({
        role: "bot",
        html: `
          <div class="prof-section"><strong>👋 ¡Hola! Soy tu Profesor IA de EstudIA (A2 Gestión de Empleo · Comunidad de Madrid).</strong></div>
          <p>Estoy entrenado estrictamente sobre los <strong>80 temas y leyes oficiales del BOCM 23/10/2026</strong>. Puedes preguntarme cualquier duda, pedirme que te explique un fallo de examen "en cristiano" o pedir una <strong>regla mnemotécnica</strong> para memorizar plazos, cifras u órganos.</p>
          <p class="muted">Prueba a pulsar una de las sugerencias rápidas de arriba o escríbeme abajo 👇</p>
        `
      });
    }

    renderProfMessages();
    renderProfFalladas();
  }

  function renderProfMessages() {
    const box = $("#profMessages");
    if (!box) return;
    box.innerHTML = profChatHistory.map((m) => `
      <div class="prof-msg ${m.role === "user" ? "prof-msg-user" : "prof-msg-bot"}">
        ${m.role === "user" ? escapeHtml(m.text) : m.html}
      </div>
    `).join("");

    $$("[data-prof-open-tema]").forEach((btn) => {
      btn.onclick = () => openTema(btn.dataset.profOpenTema);
    });
    box.scrollTop = box.scrollHeight;
  }

  function renderProfFalladas() {
    const all = getAllQuestions();
    const missed = all.filter((q) => state.falladas.includes(q.id));
    $("#profFalladasCount").textContent = missed.length;
    const list = $("#profFalladasList");
    if (!missed.length) {
      list.innerHTML = `<p class="muted" style="margin:0;">¡No tienes fallos pendientes! Cuando falles alguna pregunta en un test, aparecerá aquí para explicártela.</p>`;
      return;
    }
    list.innerHTML = missed.slice(0, 15).map((q) => `
      <div class="prof-fallada-item">
        <div><strong>${q.temaId}</strong> · ${escapeHtml(q.enunciado.slice(0, 95))}${q.enunciado.length > 95 ? "..." : ""}</div>
        <button class="btn btn-secondary btn-sm" data-prof-explain-id="${q.id}">🧑‍🏫 Explicar este fallo</button>
      </div>
    `).join("");

    $$("[data-prof-explain-id]").forEach((btn) => {
      btn.onclick = () => {
        const q = all.find((x) => x.id === btn.dataset.profExplainId);
        if (q) askProfesorAboutQuestion(q, undefined);
      };
    });
  }

  async function sendToProfesor(userText, contextQuestion = null) {
    const clean = (userText || "").trim();
    if (!clean) return;

    profChatHistory.push({ role: "user", text: clean });
    const loadingIdx = profChatHistory.length;
    profChatHistory.push({ role: "bot", html: `<span class="muted">⏳ Consultando el temario oficial 2026 y preparando explicación...</span>` });
    renderProfMessages();

    const apiKey = (state.geminiApiKey || "").trim();
    if (apiKey) {
      try {
        const md = await window.ESTUDIA.PROFESOR.askGemini(apiKey, clean, contextQuestion);
        const temaLink = contextQuestion?.temaId
          ? `<div style="margin-top:10px;"><button class="btn btn-secondary btn-sm" data-prof-open-tema="${contextQuestion.temaId}">📖 Abrir resumen de ${contextQuestion.temaId}</button></div>`
          : "";
        profChatHistory[loadingIdx] = {
          role: "bot",
          html: `<div style="margin-bottom:6px;"><span class="badge badge-info">✨ Gemini IA · Temario 2026</span></div>${formatGeminiMarkdown(md)}${temaLink}`
        };
        renderProfMessages();
        return;
      } catch (err) {
        const fallback = window.ESTUDIA.PROFESOR.buildOfflineAnswer(clean, contextQuestion);
        profChatHistory[loadingIdx] = {
          role: "bot",
          html: `<div class="muted" style="margin-bottom:8px;">⚠️ No se pudo conectar con Gemini (${escapeHtml(err.message)}). Respuesta del Tutor Offline:</div>${fallback}`
        };
        renderProfMessages();
        return;
      }
    }

    // Respuesta inmediata del Tutor Pedagógico Offline
    const html = window.ESTUDIA.PROFESOR.buildOfflineAnswer(clean, contextQuestion);
    profChatHistory[loadingIdx] = { role: "bot", html };
    renderProfMessages();
  }

  function askProfesorAboutTopic(temaId) {
    const t = getTemaById(temaId);
    if (!t) return;
    switchView("profesor");
    sendToProfesor(`Explícame el tema ${t.codigo} (${t.tituloCorto}) de forma clara, qué ley aplica y dame un truco para memorizarlo.`);
  }

  function askProfesorAboutQuestion(q, chosenIdx) {
    switchView("profesor");
    const letters = ["A", "B", "C", "D"];
    const extra = chosenIdx !== undefined && chosenIdx !== q.correcta
      ? ` (marqué la opción ${letters[chosenIdx]} y la fallé)`
      : "";
    sendToProfesor(`Explícame esta pregunta del tema ${q.temaId}${extra}: "${q.enunciado}"`, q);
  }

  // ================= EXAMEN REAL DE REFERENCIA 1993/2024 =================
  function renderRefExamPreview() {
    const q = ($("#refExamSearch").value || "").trim().toLowerCase();
    const letters = ["a", "b", "c", "d"];
    const list = window.ESTUDIA.EXAMEN_REF.filter((item) =>
      !q || `${item.enunciado} ${item.opciones.join(" ")} ${item.temaRef}`.toLowerCase().includes(q)
    );
    $("#refExamPreviewList").innerHTML = list.map((item) => {
      const refQ = { id: `REF-${item.n}`, correcta: item.correcta, explicacion: item.explicacion };
      return `
      <details class="ref-q-item">
        <summary>${item.n}. [${item.temaRef}] ${escapeHtml(item.enunciado)}</summary>
        <ol type="a" style="margin:10px 0 8px; padding-left:20px; font-size:13.5px;">
          ${item.opciones.map((o, idx) => `<li style="${idx === item.correcta ? "font-weight:700;color:var(--success)" : ""}">${escapeHtml(o)}</li>`).join("")}
        </ol>
        ${renderOptionsBreakdownHtml(refQ, undefined)}
      </details>
    `;
    }).join("");
  }

  function launchRefExam(mode) {
    const questions = window.ESTUDIA.EXAMEN_REF.map((q) => ({
      id: `REF-${q.n}`,
      bloque: getTemaById(q.temaRef)?.bloque || "general",
      temaId: q.temaRef,
      enunciado: q.enunciado,
      opciones: q.opciones,
      correcta: q.correcta,
      explicacion: q.explicacion,
      isRef: true,
      numRef: q.n
    }));
    switchView("tests");
    launchTest({
      title: "Examen Real Conv. 1993/2024 (85 preg.)",
      questions,
      mode,
      penalty: 0.25
    });
  }

  // ================= GLOBAL SEARCH =================
  function handleGlobalSearch(query) {
    const box = $("#globalSearchResults");
    const q = query.trim().toLowerCase();
    if (q.length < 2) { box.hidden = true; return; }

    const matches = [];
    window.ESTUDIA.TEMARIO.forEach((t) => {
      const res = window.ESTUDIA.RESUMENES[t.id];
      const text = `${t.codigo} ${t.tituloCorto} ${t.epigrafeOficial} ${t.leyes.join(" ")} ${res ? JSON.stringify(res) : ""}`.toLowerCase();
      if (text.includes(q)) {
        matches.push({ type: "tema", id: t.id, title: `${t.codigo} — ${t.tituloCorto}`, meta: t.leyes.slice(0, 2).join(" · ") });
      }
    });

    if (!matches.length) {
      box.innerHTML = `<div class="search-result-item"><span class="search-result-meta">Sin resultados para "${escapeHtml(query)}"</span></div>`;
    } else {
      box.innerHTML = matches.slice(0, 10).map((m) => `
        <div class="search-result-item" data-open-tema="${m.id}">
          <span class="search-result-title">📖 ${escapeHtml(m.title)}</span>
          <span class="search-result-meta">${escapeHtml(m.meta)}</span>
        </div>
      `).join("");
      $$("[data-open-tema]").forEach((el) => {
        el.onclick = () => {
          box.hidden = true;
          $("#globalSearchInput").value = "";
          openTema(el.dataset.openTema);
        };
      });
    }
    box.hidden = false;
  }

  // ================= EXPORT / IMPORT =================
  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `EstudIA-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast("Copia de seguridad descargada.");
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        state = { ...structuredClone(DEFAULT_STATE), ...parsed };
        saveState();
        applyTheme();
        renderDashboard();
        showToast("Progreso restaurado correctamente.");
      } catch {
        showToast("Error: el archivo JSON no es válido.");
      }
    };
    reader.readAsText(file);
  }

  // ================= INIT =================
  function init() {
    applyTheme();
    renderCustomTopicPicker();
    updateBadges();
    renderDashboard();

    $$(".nav-item").forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.view)));
    $$("[data-goto]").forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.goto)));
    $$(".block-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#temarioBlockFilter").value = btn.dataset.jumpBlock;
        const firstTema = window.ESTUDIA.TEMARIO.find((t) => t.bloque === btn.dataset.jumpBlock);
        if (firstTema) selectedTemaId = firstTema.id;
        switchView("temario");
      });
    });

    $("#themeToggleBtn").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    };

    $("#openSidebarBtn").onclick = () => setSidebarOpen(true);
    $("#closeSidebarBtn").onclick = () => setSidebarOpen(false);
    const bd = $("#sidebarBackdrop");
    if (bd) bd.onclick = () => setSidebarOpen(false);

    // Dashboard quick actions
    $("#quickSimulacroBtn").onclick = () => {
      switchView("tests");
      launchTest({
        title: "Simulacro rápido Temario 2026 (20 preg.)",
        questions: shuffle(window.ESTUDIA.PREGUNTAS_2026).slice(0, 20),
        mode: "estudio",
        penalty: 0.25
      });
    };
    $("#quickRepasoBtn").onclick = () => switchView("flashcards");

    // Temario filters
    $("#temarioBlockFilter").onchange = renderTemarioList;
    $("#temarioStatusFilter").onchange = renderTemarioList;

    // Tests events
    $("#testScope").onchange = renderCustomTopicPicker;
    $("#includeRefInCustom").onchange = renderCustomTopicPicker;
    $("#pickerSearchInput").oninput = renderCustomTopicPicker;
    $("#pickerSelectAllBtn").onclick = () => {
      window.ESTUDIA.TEMARIO.forEach((t) => selectedTestTopics.add(t.id));
      renderCustomTopicPicker();
    };
    $("#pickerClearAllBtn").onclick = () => {
      selectedTestTopics.clear();
      renderCustomTopicPicker();
    };
    $("#startTestBtn").onclick = startConfiguredTest;
    $("#startFalladasBtn").onclick = () => {
      $("#testScope").value = "falladas";
      startConfiguredTest();
    };
    $("#prevQuestionBtn").onclick = () => { if (currentTest && currentTest.index > 0) { currentTest.index--; renderCurrentQuestion(); } };
    $("#nextQuestionBtn").onclick = () => {
      if (!currentTest) return;
      if (currentTest.index === currentTest.questions.length - 1) finishTest();
      else { currentTest.index++; renderCurrentQuestion(); }
    };
    $("#finishTestBtn").onclick = finishTest;
    $("#abortTestBtn").onclick = resetTestView;
    $("#clearHistoryBtn").onclick = () => {
      state.testHistory = [];
      saveState();
      renderTestHistory();
      showToast("Historial limpiado.");
    };

    // Flashcards filters
    $("#fcBlockFilter").onchange = () => { currentFcIndex = 0; renderFlashcards(); };
    $("#fcFilterDue").onchange = () => { currentFcIndex = 0; renderFlashcards(); };

    // Plazos & Ref exam search
    $("#plazosFilterInput").oninput = renderPlazos;
    $("#refExamSearch").oninput = renderRefExamPreview;
    $("#startRefExamBtn").onclick = () => launchRefExam("examen");
    $("#startRefStudyBtn").onclick = () => launchRefExam("estudio");

    // Global search
    $("#globalSearchInput").oninput = (e) => handleGlobalSearch(e.target.value);
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) $("#globalSearchResults").hidden = true;
    });

    // Export/Import
    $("#exportDataBtn").onclick = exportBackup;
    $("#importDataBtn").onclick = () => $("#importFileInput").click();
    $("#importFileInput").onchange = (e) => {
      if (e.target.files[0]) importBackup(e.target.files[0]);
      e.target.value = "";
    };

    // Profesor IA events
    $("#profForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("#profInput").value;
      $("#profInput").value = "";
      sendToProfesor(val);
    });
    $$("#profQuickChips .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => sendToProfesor(btn.dataset.prompt));
    });
    $("#profAskTemaBtn").onclick = () => {
      const tid = $("#profTemaSelect").value;
      if (tid) askProfesorAboutTopic(tid);
    };
    $("#clearChatBtn").onclick = () => {
      profChatHistory = [];
      renderProfesorView();
      showToast("Conversación limpiada.");
    };
    $("#toggleGeminiConfigBtn").onclick = () => {
      const p = $("#geminiConfigPanel");
      p.hidden = !p.hidden;
    };
    $("#closeGeminiConfigBtn").onclick = () => { $("#geminiConfigPanel").hidden = true; };
    $("#saveGeminiKeyBtn").onclick = () => {
      const key = ($("#geminiApiKeyInput").value || "").trim();
      state.geminiApiKey = key;
      saveState();
      updateProfModeBadge();
      $("#geminiConfigPanel").hidden = true;
      showToast(key ? "Gemini IA activado para tus consultas." : "Modo Tutor Offline activo.");
    };
    $("#removeGeminiKeyBtn").onclick = () => {
      state.geminiApiKey = "";
      $("#geminiApiKeyInput").value = "";
      saveState();
      updateProfModeBadge();
      $("#geminiConfigPanel").hidden = true;
      showToast("Desconectado. Usando Tutor Offline.");
    };
  }

  document.addEventListener("DOMContentLoaded", init);
})();
