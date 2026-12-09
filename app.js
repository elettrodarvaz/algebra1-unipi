(function () {
  const DATA = window.ALGEBRA1_DATA;
  const STORAGE_KEY = "algebra1_unipi_state_v1";

  const defaultState = {
    theme: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    score: 0,
    bookmarks: [],
    wrongIds: [],
    ceKnown: [],
    syllabusDone: []
  };

  let state = loadState();
  let activeTopic = "all";
  let reviewOnly = false;
  let currentList = [...DATA.exercises];
  let currentIdx = 0;
  let answered = false;
  let ceFilter = "all";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // KaTeX inline/display parser
  function renderMathText(el, text) {
    if (!el) return;
    if (typeof window.katex === "undefined") {
      el.textContent = text;
      return;
    }
    const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^\$]+?\$)/g);
    el.innerHTML = "";
    parts.forEach((part) => {
      if (!part) return;
      if (part.startsWith("$$") && part.endsWith("$$")) {
        const span = document.createElement("span");
        try {
          window.katex.render(part.slice(2, -2), span, { displayMode: true, throwOnError: false });
        } catch {
          span.textContent = part;
        }
        el.appendChild(span);
      } else if (part.startsWith("$") && part.endsWith("$")) {
        const span = document.createElement("span");
        try {
          window.katex.render(part.slice(1, -1), span, { displayMode: false, throwOnError: false });
        } catch {
          span.textContent = part;
        }
        el.appendChild(span);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = state.theme === "dark" ? "☀" : "☾";
  }

  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  // Navigation
  function switchView(viewName) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn, .mobile-nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });

    if (viewName === "strumenti") {
      renderMathInStaticTools();
    }
  }

  document.querySelectorAll(".nav-btn, .mobile-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Exercise filtering & rendering
  function getReviewIds() {
    return new Set([...state.bookmarks, ...state.wrongIds]);
  }

  function rebuildList() {
    const rev = getReviewIds();
    currentList = DATA.exercises.filter((ex) => {
      const topicOk = activeTopic === "all" || ex.topic === activeTopic;
      const revOk = !reviewOnly || rev.has(ex.id);
      return topicOk && revOk;
    });
    currentIdx = 0;
    answered = false;
    renderExercise();
  }

  function updateReviewCount() {
    document.getElementById("review-count").textContent = getReviewIds().size;
    document.getElementById("header-score").textContent = state.score;
  }

  function renderExercise() {
    updateReviewCount();
    const card = document.getElementById("exercise-card");
    const qEl = document.getElementById("ex-question");
    const optsEl = document.getElementById("ex-options");
    const hintEl = document.getElementById("ex-hint");
    const fbEl = document.getElementById("ex-feedback");
    const hintBtn = document.getElementById("hint-btn");
    const bmBtn = document.getElementById("bookmark-btn");

    hintEl.classList.add("hidden");
    fbEl.classList.add("hidden");
    hintBtn.textContent = "Mostra suggerimento";

    if (currentList.length === 0) {
      document.getElementById("ex-topic-badge").textContent = "Nessun esercizio";
      document.getElementById("ex-type-badge").textContent = "Filtro vuoto";
      document.getElementById("ex-counter").textContent = "0 / 0";
      qEl.textContent = "Non ci sono esercizi salvati o da ripassare per questo filtro. Disattiva 'Da ripassare' oppure cambia argomento.";
      optsEl.innerHTML = "";
      bmBtn.classList.add("hidden");
      return;
    }

    bmBtn.classList.remove("hidden");
    const ex = currentList[currentIdx];
    document.getElementById("ex-topic-badge").textContent = DATA.topicLabels[ex.topic] || ex.topic;
    document.getElementById("ex-type-badge").textContent = ex.type;
    document.getElementById("ex-counter").textContent = `${currentIdx + 1} / ${currentList.length}`;

    const isBookmarked = state.bookmarks.includes(ex.id);
    bmBtn.textContent = isBookmarked ? "★ Salvato" : "☆ Salva";

    renderMathText(qEl, ex.q);

    optsEl.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    ex.opts.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const key = document.createElement("span");
      key.className = "option-key";
      key.textContent = letters[idx] || String(idx + 1);

      const label = document.createElement("span");
      renderMathText(label, optText);

      btn.appendChild(key);
      btn.appendChild(label);
      btn.addEventListener("click", () => handleAnswer(idx));
      optsEl.appendChild(btn);
    });
  }

  function handleAnswer(chosenIdx) {
    if (answered || currentList.length === 0) return;
    answered = true;
    const ex = currentList[currentIdx];
    const ok = chosenIdx === ex.ans;

    if (ok) {
      state.score += 1;
      state.wrongIds = state.wrongIds.filter((id) => id !== ex.id);
    } else if (!state.wrongIds.includes(ex.id)) {
      state.wrongIds.push(ex.id);
    }
    saveState();
    updateReviewCount();

    const btns = document.querySelectorAll("#ex-options .option-btn");
    btns.forEach((b, j) => {
      b.disabled = true;
      if (j === ex.ans) {
        b.classList.add("is-correct");
      } else if (j === chosenIdx && !ok) {
        b.classList.add("is-wrong");
      } else {
        b.classList.add("is-dimmed");
      }
    });

    const fbEl = document.getElementById("ex-feedback");
    fbEl.className = "callout " + (ok ? "callout-success" : "callout-error");
    const prefix = ok ? "Corretto! " : "Non proprio. ";
    renderMathText(fbEl, prefix + ex.exp);
  }

  document.getElementById("hint-btn").addEventListener("click", () => {
    if (currentList.length === 0) return;
    const hintEl = document.getElementById("ex-hint");
    const btn = document.getElementById("hint-btn");
    if (hintEl.classList.contains("hidden")) {
      renderMathText(hintEl, "Suggerimento: " + currentList[currentIdx].hint);
      hintEl.classList.remove("hidden");
      btn.textContent = "Nascondi suggerimento";
    } else {
      hintEl.classList.add("hidden");
      btn.textContent = "Mostra suggerimento";
    }
  });

  document.getElementById("bookmark-btn").addEventListener("click", () => {
    if (currentList.length === 0) return;
    const id = currentList[currentIdx].id;
    if (state.bookmarks.includes(id)) {
      state.bookmarks = state.bookmarks.filter((x) => x !== id);
    } else {
      state.bookmarks.push(id);
    }
    saveState();
    updateReviewCount();
    document.getElementById("bookmark-btn").textContent = state.bookmarks.includes(id) ? "★ Salvato" : "☆ Salva";
  });

  document.getElementById("next-btn").addEventListener("click", () => {
    if (currentList.length === 0) return;
    currentIdx = (currentIdx + 1) % currentList.length;
    answered = false;
    renderExercise();
  });

  document.getElementById("prev-btn").addEventListener("click", () => {
    if (currentList.length === 0) return;
    currentIdx = (currentIdx - 1 + currentList.length) % currentList.length;
    answered = false;
    renderExercise();
  });

  document.querySelectorAll("#topic-filters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#topic-filters .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeTopic = chip.dataset.topic;
      rebuildList();
    });
  });

  document.getElementById("toggle-review-only").addEventListener("click", (e) => {
    reviewOnly = !reviewOnly;
    e.currentTarget.classList.toggle("active", reviewOnly);
    rebuildList();
  });

  document.getElementById("shuffle-btn").addEventListener("click", () => {
    for (let i = currentList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [currentList[i], currentList[j]] = [currentList[j], currentList[i]];
    }
    currentIdx = 0;
    answered = false;
    renderExercise();
  });

  // Counterexamples
  function renderCounterexamples() {
    const grid = document.getElementById("counterexamples-grid");
    grid.innerHTML = "";
    const list = DATA.counterexamples.filter((ce) => ceFilter === "all" || !state.ceKnown.includes(ce.id));

    if (list.length === 0) {
      grid.innerHTML = `<div class="ce-card"><p class="ce-prompt">Ottimo! Hai segnato tutti i controesempi come conosciuti.</p></div>`;
      return;
    }

    list.forEach((ce) => {
      const known = state.ceKnown.includes(ce.id);
      const card = document.createElement("article");
      card.className = "ce-card";

      const top = document.createElement("div");
      top.className = "ce-top";
      top.innerHTML = `<span class="meta-badge">${ce.topic}</span>`;

      const knownBtn = document.createElement("button");
      knownBtn.type = "button";
      knownBtn.className = "text-btn";
      knownBtn.textContent = known ? "✓ Lo so" : "Segna come noto";
      knownBtn.addEventListener("click", () => {
        if (state.ceKnown.includes(ce.id)) {
          state.ceKnown = state.ceKnown.filter((x) => x !== ce.id);
        } else {
          state.ceKnown.push(ce.id);
        }
        saveState();
        renderCounterexamples();
      });
      top.appendChild(knownBtn);

      const prompt = document.createElement("p");
      prompt.className = "ce-prompt";
      renderMathText(prompt, ce.prompt);

      const ansBox = document.createElement("div");
      ansBox.className = "ce-answer hidden";
      renderMathText(ansBox, ce.example + " — " + ce.why);

      const actions = document.createElement("div");
      actions.className = "ce-actions";
      const revealBtn = document.createElement("button");
      revealBtn.type = "button";
      revealBtn.className = "btn btn-secondary";
      revealBtn.textContent = "Mostra controesempio";
      revealBtn.addEventListener("click", () => {
        const hidden = ansBox.classList.toggle("hidden");
        revealBtn.textContent = hidden ? "Mostra controesempio" : "Nascondi";
      });
      actions.appendChild(revealBtn);

      card.appendChild(top);
      card.appendChild(prompt);
      card.appendChild(ansBox);
      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  document.querySelectorAll("[data-ce-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ce-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      ceFilter = btn.dataset.ceFilter;
      renderCounterexamples();
    });
  });

  // Tools: Sylow Analyzer
  function factorize(n) {
    const factors = [];
    let d = 2;
    let rem = n;
    while (d * d <= rem) {
      if (rem % d === 0) {
        let exp = 0;
        while (rem % d === 0) {
          rem /= d;
          exp++;
        }
        factors.push({ p: d, e: exp });
      }
      d += d === 2 ? 1 : 2;
    }
    if (rem > 1) factors.push({ p: rem, e: 1 });
    return factors;
  }

  function runSylow(n) {
    const out = document.getElementById("sylow-output");
    if (!Number.isInteger(n) || n < 2 || n > 10000) {
      out.textContent = "Inserisci un intero compreso tra 2 e 10000.";
      return;
    }
    const factors = factorize(n);
    const factStr = factors.map((f) => (f.e > 1 ? `${f.p}^{${f.e}}` : `${f.p}`)).join(" \\cdot ");
    let html = `<div class="sylow-row"><strong>Fattorizzazione:</strong> $|G| = ${n} = ${factStr}$</div>`;

    let guaranteedNormal = [];
    factors.forEach(({ p, e }) => {
      const m = n / Math.pow(p, e);
      const candidates = [];
      for (let d = 1; d <= m; d++) {
        if (m % d === 0 && d % p === 1) candidates.push(d);
      }
      const isUnique = candidates.length === 1 && candidates[0] === 1;
      if (isUnique) guaranteedNormal.push(p);
      html += `<div class="sylow-row"><strong>$p = ${p}$</strong> (ordine $p$-Sylow $= ${Math.pow(p, e)}$, indice $m = ${m}$): $n_{${p}} \\in \\{${candidates.join(", ")}\\}$ ${isUnique ? "→ <strong>unico (normale!)</strong>" : ""}</div>`;
    });

    if (factors.length === 1) {
      html += `<div class="sylow-row">È un $p$-gruppo: il centro $Z(G)$ è non banale.</div>`;
    } else if (guaranteedNormal.length > 0) {
      html += `<div class="sylow-row">Conclusione: esiste almeno un Sylow normale garantito ($p = ${guaranteedNormal.join(", ")}$), quindi nessun gruppo di ordine $${n}$ è semplice.</div>`;
    } else {
      html += `<div class="sylow-row">Nota: nessun $n_p$ è forzato a $1$ solo dalla congruenza; prova a contare gli elementi o usare l'azione sui laterali.</div>`;
    }

    out.innerHTML = html;
    out.querySelectorAll(".sylow-row").forEach((r) => {
      const raw = r.innerHTML;
      // Render math inside HTML preserving <strong>
      const temp = document.createElement("div");
      temp.innerHTML = raw;
      temp.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const span = document.createElement("span");
          renderMathText(span, node.textContent);
          node.replaceWith(span);
        }
      });
      r.innerHTML = temp.innerHTML;
    });
  }

  document.getElementById("sylow-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = parseInt(document.getElementById("sylow-input").value, 10);
    runSylow(val);
  });

  document.querySelectorAll("[data-sylow]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const v = parseInt(btn.dataset.sylow, 10);
      document.getElementById("sylow-input").value = v;
      runSylow(v);
    });
  });

  // Tools: S_n Permutation Analyzer
  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }
  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }
  function factorial(k) {
    let r = 1;
    for (let i = 2; i <= k; i++) r *= i;
    return r;
  }

  function runPerm(cycleStr, n) {
    const out = document.getElementById("perm-output");
    if (!Number.isInteger(n) || n < 2 || n > 15) {
      out.textContent = "Inserisci un grado n tra 2 e 15.";
      return;
    }

    const matches = [...cycleStr.matchAll(/\(([^)]+)\)/g)];
    if (matches.length === 0) {
      out.textContent = "Inserisci almeno un ciclo tra parentesi, es. (1 2 3)(4 5).";
      return;
    }

    const seen = new Set();
    const lengths = [];
    for (const m of matches) {
      const nums = m[1].trim().split(/[\s,]+/).filter(Boolean).map(Number);
      if (nums.some((x) => !Number.isInteger(x) || x < 1 || x > n)) {
        out.textContent = `Tutti gli elementi devono essere interi tra 1 e ${n}.`;
        return;
      }
      for (const x of nums) {
        if (seen.has(x)) {
          out.textContent = `L'elemento ${x} compare più volte: inserisci cicli disgiunti.`;
          return;
        }
        seen.add(x);
      }
      if (nums.length > 1) lengths.push(nums.length);
    }

    const order = lengths.length === 0 ? 1 : lengths.reduce((acc, l) => lcm(acc, l), 1);
    const transpositions = lengths.reduce((acc, l) => acc + (l - 1), 0);
    const isEven = transpositions % 2 === 0;

    // Conjugacy class size in S_n (include 1-cycles for fixed points)
    const fixed = n - seen.size + matches.filter((m) => m[1].trim().split(/[\s,]+/).filter(Boolean).length === 1).length;
    const counts = {};
    if (fixed > 0) counts[1] = fixed;
    lengths.forEach((l) => {
      counts[l] = (counts[l] || 0) + 1;
    });

    let denom = 1;
    Object.entries(counts).forEach(([len, cnt]) => {
      denom *= Math.pow(Number(len), cnt) * factorial(cnt);
    });
    const conjSize = factorial(n) / denom;
    const typeList = [...lengths.sort((a, b) => b - a), ...Array(fixed).fill(1)];

    out.innerHTML = `
      <div class="sylow-row"><strong>Tipo ciclico in $S_{${n}}$:</strong> $(${typeList.join(", ")})$</div>
      <div class="sylow-row"><strong>Ordine:</strong> $${order}$</div>
      <div class="sylow-row"><strong>Segno / Parità:</strong> $${isEven ? "+1" : "-1"}$ (${isEven ? "pari → appartiene ad $A_{" + n + "}$" : "dispari → non sta in $A_{" + n + "}$"})</div>
      <div class="sylow-row"><strong>Cardinalità classe di coniugio in $S_{${n}}$:</strong> $${conjSize}$</div>
    `;
    out.querySelectorAll(".sylow-row").forEach((r) => {
      const temp = document.createElement("div");
      temp.innerHTML = r.innerHTML;
      temp.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const span = document.createElement("span");
          renderMathText(span, node.textContent);
          node.replaceWith(span);
        }
      });
      r.innerHTML = temp.innerHTML;
    });
  }

  document.getElementById("perm-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runPerm(
      document.getElementById("perm-cycles").value,
      parseInt(document.getElementById("perm-n").value, 10)
    );
  });

  function renderMathInStaticTools() {
    document.querySelectorAll("#view-strumenti .tool-title, #view-strumenti .tool-desc").forEach((el) => {
      if (!el.dataset.mathRendered) {
        renderMathText(el, el.textContent);
        el.dataset.mathRendered = "1";
      }
    });
  }

  // Syllabus
  function renderSyllabus() {
    const container = document.getElementById("syllabus-list");
    container.innerHTML = "";
    let total = 0;
    let done = 0;

    DATA.syllabus.forEach((blk) => {
      const card = document.createElement("div");
      card.className = "syllabus-card";
      const h = document.createElement("h3");
      h.className = "syllabus-block-title";
      h.textContent = blk.block;
      card.appendChild(h);

      blk.items.forEach((item) => {
        total++;
        const isDone = state.syllabusDone.includes(item.id);
        if (isDone) done++;

        const label = document.createElement("label");
        label.className = "check-item" + (isDone ? " done" : "");

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = isDone;
        cb.addEventListener("change", () => {
          if (cb.checked) {
            if (!state.syllabusDone.includes(item.id)) state.syllabusDone.push(item.id);
          } else {
            state.syllabusDone = state.syllabusDone.filter((x) => x !== item.id);
          }
          saveState();
          renderSyllabus();
        });

        const span = document.createElement("span");
        span.textContent = item.text;
        label.appendChild(cb);
        label.appendChild(span);
        card.appendChild(label);
      });

      container.appendChild(card);
    });

    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    document.getElementById("syllabus-pct").textContent = `${done}/${total} (${pct}%)`;
    document.getElementById("syllabus-bar").style.width = `${pct}%`;
  }

  // Export / Import / Reset
  document.getElementById("export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "algebra1-unipi-progressi.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...defaultState, ...parsed };
        saveState();
        applyTheme();
        renderExercise();
        renderCounterexamples();
        renderSyllabus();
      } catch {
        alert("File JSON non valido.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    if (!confirm("Azzerare punteggio, segnalibri e spunte del programma?")) return;
    state = { ...defaultState, theme: state.theme };
    saveState();
    renderExercise();
    renderCounterexamples();
    renderSyllabus();
  });

  // Init
  window.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    // Wait briefly if KaTeX defer is still loading
    const initAll = () => {
      renderExercise();
      renderCounterexamples();
      renderSyllabus();
      runSylow(30);
      runPerm("(1 2 3)(4 5)", 5);
    };
    if (typeof window.katex !== "undefined") {
      initAll();
    } else {
      setTimeout(initAll, 250);
    }
  });
})();
