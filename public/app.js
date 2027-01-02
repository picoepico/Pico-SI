const rawDataEl = document.getElementById('pico-data');
const parsedData = rawDataEl ? JSON.parse(rawDataEl.textContent || '{}') : {};
const LESSONS = parsedData.initialLessons || [];
const BACS = parsedData.initialBacs || [];
const I18N = window.PICO_I18N || {};
const QCMS = window.PICO_QCMS || [];
const FORMULAS = window.PICO_FORMULAS || [];

const FILIERES = ["2STM", "2STE", "2SMB", "1STM", "1STE", "TCT"];
const BAC_FILIERES = ["STM", "STE", "SMB"];
let currentFiliere = "2STM";
let currentBacFiliere = "STM";
let currentBacSession = "all";
let currentQcmTrack = "all";
let currentFormulaCat = "all";
let currentLang = localStorage.getItem("pico_si_lang") || "fr";
let activeTag = null;
let filterFavLessons = false;
let filterFavBacs = false;
let completedIds = JSON.parse(localStorage.getItem("pico_si_done") || "[]");
let completedBacIds = JSON.parse(localStorage.getItem("pico_si_bac_done") || "[]");
let favLessonIds = JSON.parse(localStorage.getItem("pico_si_fav_lessons") || "[]");
let favBacIds = JSON.parse(localStorage.getItem("pico_si_fav_bacs") || "[]");
let qcmAnswered = {};
let botContext = "2STM · Général";
let turnstileToken = "";
let turnstileRendered = false;

function icon(name, size = 14, filled = false) {
  return window.picoIcon ? window.picoIcon(name, size, filled) : "";
}

function toggleDone(id) {
  completedIds = completedIds.includes(id) ? completedIds.filter(x => x !== id) : [...completedIds, id];
  localStorage.setItem("pico_si_done", JSON.stringify(completedIds));
  renderCourses();
}

function toggleBacDone(id) {
  completedBacIds = completedBacIds.includes(id) ? completedBacIds.filter(x => x !== id) : [...completedBacIds, id];
  localStorage.setItem("pico_si_bac_done", JSON.stringify(completedBacIds));
  renderBacs();
}

function toggleFav(kind, id) {
  const isBac = kind === "bac", arr = isBac ? favBacIds : favLessonIds;
  if (!arr.includes(id)) {
    if (isBac) { favBacIds.push(id); localStorage.setItem("pico_si_fav_bacs", JSON.stringify(favBacIds)); renderBacs(); }
    else { favLessonIds.push(id); localStorage.setItem("pico_si_fav_lessons", JSON.stringify(favLessonIds)); renderCourses(); }
    return;
  }
  const title = currentLang === "ar" ? "تأكيد الإزالة" : currentLang === "en" ? "Confirm removal" : "Confirmation";
  const msg = currentLang === "ar" ? "هل تريد فعلاً إزالة هذا العنصر من المفضلة؟" : currentLang === "en" ? "Remove this item from favorites?" : "Retirer cet élément des favoris ?";
  const yes = currentLang === "ar" ? "إزالة" : currentLang === "en" ? "Remove" : "Retirer";
  const no = currentLang === "ar" ? "إلغاء" : currentLang === "en" ? "Cancel" : "Annuler";
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = `<p style="margin-bottom:1rem;">${msg}</p><div style="display:flex;gap:0.5rem;justify-content:flex-end;"><button type="button" onclick="closeModal()">${no}</button><button type="button" class="btn-danger" onclick="confirmRemoveFav('${kind}','${id}')">${yes}</button></div>`;
  document.getElementById("modal-backdrop").classList.add("open");
}

function confirmRemoveFav(kind, id) {
  if (kind === "bac") { favBacIds = favBacIds.filter(x => x !== id); localStorage.setItem("pico_si_fav_bacs", JSON.stringify(favBacIds)); renderBacs(); }
  else { favLessonIds = favLessonIds.filter(x => x !== id); localStorage.setItem("pico_si_fav_lessons", JSON.stringify(favLessonIds)); renderCourses(); }
  closeModal();
}

function goContribute(filiere) {
  const sel = document.getElementById("c-filiere");
  const mapped = ["STM", "STE", "SMB"].includes(filiere) ? "2" + filiere : filiere;
  if (sel && [...sel.options].some(o => o.value === mapped)) sel.value = mapped;
  switchTab("contribute");
}

async function shareItem(kind, id, btn) {
  let url = location.origin + "/", title = "Pico SI";
  if (kind === "lesson") {
    const l = LESSONS.find(x => x.id === id);
    if (l) { url = `${location.origin}/?tab=courses&f=${encodeURIComponent(l.filiere)}&q=${encodeURIComponent(l.title_fr)}`; title = `Pico SI — ${l.title_fr}`; }
  } else {
    const b = BACS.find(x => x.id === id);
    if (b) { url = `${location.origin}/?tab=bac&f=${encodeURIComponent((b.filiere || "").replace(/^2/, ""))}&y=${b.year}`; title = `Pico SI — ${b.title_fr}`; }
  }
  if (navigator.share) {
    try { await navigator.share({ title, url }); return; } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    if (typeof showToast === "function") showToast(currentLang === "ar" ? "تم نسخ الرابط ✓" : currentLang === "en" ? "Link copied ✓" : "Lien copié ✓");
    if (btn) { const old = btn.innerHTML; btn.innerHTML = icon("check", 14); setTimeout(() => { btn.innerHTML = old; }, 1400); }
  } catch { prompt("Lien :", url); }
}

function setLang(lang) {
  currentLang = I18N[lang] ? lang : "fr";
  localStorage.setItem("pico_si_lang", currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = (currentLang === "ar") ? "rtl" : "ltr";
  ["fr", "ar", "en"].forEach(l => document.getElementById("lang-" + l).classList.toggle("active", l === currentLang));
  const t = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t && t[key]) el.innerHTML = t[key];
  });
  if (t) {
    const s1 = document.getElementById("search-input"), s2 = document.getElementById("bac-search-input");
    const s3 = document.getElementById("formula-search-input"), bi = document.getElementById("bot-input");
    if (s1 && t.searchLessonsPh) s1.placeholder = t.searchLessonsPh;
    if (s2 && t.searchBacPh) s2.placeholder = t.searchBacPh;
    if (s3 && t.searchFormulasPh) s3.placeholder = t.searchFormulasPh;
    if (bi && t.botInputPh) bi.placeholder = t.botInputPh;
  }
  renderFilierePills(); renderCourses(); renderBacs(); renderQcm(); renderFormulas();
}

function switchTab(tab) {
  ["courses", "bac", "qcm", "tools", "formulaire", "contribute"].forEach(t => {
    document.getElementById("tab-" + t).classList.toggle("hidden", t !== tab);
  });
  document.querySelectorAll(".nav-tab[data-tab]").forEach(btn => btn.classList.toggle("active", btn.getAttribute("data-tab") === tab));
  if (tab === "contribute" && !turnstileRendered) initTurnstile();
}

async function initTurnstile() {
  turnstileRendered = true;
  try {
    const res = await fetch('/api/config');
    const data = await res.json();
    if (data.turnstileSiteKey && window.turnstile) {
      window.turnstile.render('#turnstile-box', { sitekey: data.turnstileSiteKey, callback: (t) => { turnstileToken = t; } });
    }
  } catch {}
}

function renderFilierePills() {
  const t = I18N[currentLang] || I18N.fr;
  const favLabel = currentLang === "ar" ? "المفضلة" : currentLang === "en" ? "Favorites" : "Favoris";
  document.getElementById("filiere-pills").innerHTML = FILIERES.map(f =>
    `<button class="filiere-btn ${f === currentFiliere ? "active" : ""}" onclick="selectFiliere('${f}')">${f}</button>`
  ).join("");
  document.getElementById("bac-filiere-pills").innerHTML = BAC_FILIERES.map(f =>
    `<button class="filiere-btn ${f === currentBacFiliere ? "active" : ""}" onclick="selectBacFiliere('${f}')">${f}</button>`
  ).join("");
  document.getElementById("bac-session-pills").innerHTML = [
    { id: "all", label: t.filterAll || "Toutes" },
    { id: "Normale", label: t.filterNormale || "Normale" },
    { id: "Rattrapage", label: t.filterRattrapage || "Rattrapage" }
  ].map(s => `<button class="tag-chip ${!filterFavBacs && s.id === currentBacSession ? "active" : ""}" onclick="setBacSession('${s.id}')">${s.label}</button>`).join("") +
  `<button class="tag-chip fav-chip ${filterFavBacs ? "active" : ""}" onclick="toggleFavBacFilter()">${icon("star", 12, true)} ${favLabel}</button>`;
  document.getElementById("qcm-filiere-pills").innerHTML =
    `<button class="filiere-btn ${currentQcmTrack === "all" ? "active" : ""}" onclick="selectQcmTrack('all')">${t.qcmAllTracks || "Toutes"}</button>` +
    FILIERES.map(f => `<button class="filiere-btn ${f === currentQcmTrack ? "active" : ""}" onclick="selectQcmTrack('${f}')">${f}</button>`).join("");
  document.getElementById("formula-cat-pills").innerHTML = [
    { id: "all", label: t.fCatAll || "Toutes" }, { id: "gears", label: t.fCatGears || "Engrenages" },
    { id: "dyn", label: t.fCatDyn || "Dynamique" }, { id: "rdm", label: t.fCatRdm || "RdM" },
    { id: "elec", label: t.fCatElec || "Électricité" }, { id: "info", label: t.fCatInfo || "Info & Logique" }
  ].map(c => `<button class="tag-chip ${c.id === currentFormulaCat ? "active" : ""}" onclick="selectFormulaCat('${c.id}')">${c.label}</button>`).join("");
}

function selectFiliere(f) {
  currentFiliere = f; activeTag = null; filterFavLessons = false; botContext = `${f} · Général`;
  document.getElementById("bot-context-label").textContent = `Contexte: ${botContext}`;
  renderFilierePills(); renderCourses();
}
function selectBacFiliere(f) {
  currentBacFiliere = f; filterFavBacs = false; botContext = `BAC ${f}`;
  document.getElementById("bot-context-label").textContent = `Contexte: ${botContext}`;
  renderFilierePills(); renderBacs();
}
function setBacSession(s) { filterFavBacs = false; currentBacSession = s; renderFilierePills(); renderBacs(); }
function toggleFavBacFilter() { filterFavBacs = !filterFavBacs; renderFilierePills(); renderBacs(); }
function toggleFavLessonFilter() { filterFavLessons = !filterFavLessons; renderCourses(); }
function selectQcmTrack(tr) { currentQcmTrack = tr; renderFilierePills(); renderQcm(); }
function selectFormulaCat(cat) { currentFormulaCat = cat; renderFilierePills(); renderFormulas(); }
function setTag(tag) { activeTag = (activeTag === tag) ? null : tag; renderCourses(); }
function clearFilters() { activeTag = null; filterFavLessons = false; document.getElementById("search-input").value = ""; renderCourses(); }
function clearBacFilters() { currentBacSession = "all"; filterFavBacs = false; document.getElementById("bac-search-input").value = ""; renderFilierePills(); renderBacs(); }
function clearFormulaFilter() { currentFormulaCat = "all"; document.getElementById("formula-search-input").value = ""; renderFilierePills(); renderFormulas(); }

function getLessonGroup(code) {
  const raw = (code || "").split("·")[0].trim(), low = raw.toLowerCase();
  const map = {
    rappel: { fr: "Rappel & Mise à niveau", ar: "تذكير ومكتسبات قبلية", en: "Review & Prerequisites" },
    alimenter: { fr: "Alimenter en énergie", ar: "التغذية بالطاقة (Alimenter)", en: "Energy Supply" },
    distribuer: { fr: "Distribuer l'énergie", ar: "توزيع الطاقة (Distribuer)", en: "Energy Distribution" },
    convertir: { fr: "Convertir l'énergie", ar: "تحويل الطاقة (Convertir)", en: "Energy Conversion" },
    rdm: { fr: "Résistance des Matériaux (RdM)", ar: "مقاومة المواد (RdM)", en: "Mechanics of Materials (RdM)" },
    transmettre: { fr: "Transmettre la puissance", ar: "نقل القدرة (Transmettre)", en: "Power Transmission" },
    "mécanique": { fr: "Mécanique & Dynamique", ar: "الميكانيك والديناميك", en: "Mechanics & Dynamics" },
    dynamique: { fr: "Dynamique des solides", ar: "ديناميك الأجسام الصلبة", en: "Rigid Body Dynamics" },
    traiter: { fr: "Traiter l'information", ar: "معالجة المعلومات (Traiter)", en: "Information Processing" }
  };
  const found = map[low];
  return { key: low || "other", label: found ? (found[currentLang] || found.fr) : (raw || "Modules") };
}

function renderLessonCard(l, t) {
  const isDone = completedIds.includes(l.id), isFav = favLessonIds.includes(l.id);
  const title = currentLang === "ar" ? l.title_ar : (currentLang === "en" && l.title_en ? l.title_en : l.title_fr);
  const desc = currentLang === "ar" ? l.desc_ar : (currentLang === "en" && l.desc_en ? l.desc_en : l.desc_fr);
  return `
    <article class="card ${isDone ? "done" : ""}">
      <div>
        <div class="card-top">
          <span class="module-code">${l.code}</span>
          <div style="display:flex;align-items:center;gap:0.45rem;">
            <button type="button" class="fav-btn ${isFav ? "active" : ""}" onclick="toggleFav('lesson', '${l.id}')" title="Favori">${icon("star", 15, isFav)}</button>
            <label class="check-done"><input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleDone('${l.id}')"><span>${t.doneLabel}</span></label>
          </div>
        </div>
        <h3>${title}</h3><p class="card-desc">${desc}</p>
      </div>
      <div>
        <div class="card-tags" style="margin-bottom:0.65rem;">${(l.tags || []).map(tg => `<span class="mini-tag" onclick="setTag('${tg}')">#${tg}</span>`).join("")}</div>
        <div class="card-actions">
          <div class="btn-group">
            <button class="btn-sm btn-primary" onclick="openLessonDoc('${l.id}', 'pdf')">${t.btnRead}</button>
            <button class="btn-sm" onclick="openLessonDoc('${l.id}', 'video')">${icon("play", 13)} ${t.btnVideo}</button>
          </div>
          <div class="btn-group">
            <button class="btn-sm share-btn" onclick="shareItem('lesson', '${l.id}', this)" title="Partager">${icon("share", 14)}</button>
            <button class="btn-sm mono" onclick="askBotForLesson('${l.id}')">${t.btnAskBot}</button>
          </div>
        </div>
      </div>
    </article>`;
}

function renderCourses() {
  const q = document.getElementById("search-input").value.trim().toLowerCase();
  const t = I18N[currentLang] || I18N.fr;
  const favLabel = currentLang === "ar" ? "المفضلة" : currentLang === "en" ? "Favorites" : "Favoris";
  const cBtn = currentLang === "ar" ? "ساهم بدروس لهذه الشعبة ←" : currentLang === "en" ? "Contribute to this track →" : "Contribuer à cette filière →";
  const fLessons = LESSONS.filter(l => l.filiere === currentFiliere);
  const notice = document.getElementById("filiere-notice"), cont = document.getElementById("courses-container");

  if (fLessons.length === 0) {
    notice.innerHTML = `<p style="margin-bottom:0.85rem;">${t.emptyFiliere}</p><button class="btn-primary btn-sm" onclick="goContribute('${currentFiliere}')">${cBtn}</button>`;
    notice.classList.remove("hidden"); cont.classList.add("hidden");
    updateBar("progress-text", "progress-fill", 0, 0); document.getElementById("tag-row").innerHTML = ""; return;
  }

  const allTags = [...new Set(fLessons.flatMap(l => l.tags || []))];
  document.getElementById("tag-row").innerHTML =
    `<span class="tag-chip ${!filterFavLessons && activeTag === null ? "active" : ""}" onclick="filterFavLessons=false;setTag(null)">${t.allTags}</span>` +
    `<span class="tag-chip fav-chip ${filterFavLessons ? "active" : ""}" onclick="toggleFavLessonFilter()">${icon("star", 12, true)} ${favLabel}</span>` +
    allTags.map(tag => `<span class="tag-chip ${activeTag === tag ? "active" : ""}" onclick="setTag('${tag}')">#${tag}</span>`).join("");

  const filtered = fLessons.filter(l => {
    const text = `${l.title_fr} ${l.title_ar} ${l.title_en || ""} ${l.desc_fr} ${(l.tags || []).join(" ")}`.toLowerCase();
    return (!q || text.includes(q)) && (!activeTag || (l.tags || []).includes(activeTag)) && (!filterFavLessons || favLessonIds.includes(l.id));
  });

  updateBar("progress-text", "progress-fill", fLessons.filter(l => completedIds.includes(l.id)).length, fLessons.length);
  if (filtered.length === 0) {
    notice.innerHTML = t.emptyFiliere; notice.classList.remove("hidden"); cont.classList.add("hidden"); return;
  }
  notice.classList.add("hidden"); cont.classList.remove("hidden");
  document.getElementById("lessons-count").textContent = filtered.length;

  const gridEl = document.getElementById("lessons-grid");
  if (!q && !activeTag && !filterFavLessons) {
    const groups = [], map = {};
    filtered.forEach(l => {
      const g = getLessonGroup(l.code);
      if (!map[g.key]) { map[g.key] = { label: g.label, items: [] }; groups.push(map[g.key]); }
      map[g.key].items.push(l);
    });
    gridEl.className = "";
    gridEl.innerHTML = groups.map(g => `
      <div class="unit-group">
        <div class="unit-head"><span>${g.label}</span><span class="count-badge">${g.items.length}</span></div>
        <div class="grid">${g.items.map(l => renderLessonCard(l, t)).join("")}</div>
      </div>`).join("");
  } else {
    gridEl.className = "grid";
    gridEl.innerHTML = filtered.map(l => renderLessonCard(l, t)).join("");
  }
}

function renderBacs() {
  const q = document.getElementById("bac-search-input").value.trim().toLowerCase();
  const t = I18N[currentLang] || I18N.fr;
  const cBtn = currentLang === "ar" ? "ساهم بوطنيات لهذه الشعبة ←" : currentLang === "en" ? "Contribute exams →" : "Contribuer à cette filière →";
  const normBac = (f) => (f || "").replace(/^2/, "");
  const fBacs = BACS.filter(b => normBac(b.filiere) === currentBacFiliere);
  const notice = document.getElementById("bac-notice"), cont = document.getElementById("bac-container");
  const tagRow = document.getElementById("bac-tag-row");
  if (tagRow) tagRow.style.display = "none";

  updateBar("bac-progress-text", "bac-progress-fill", fBacs.filter(b => completedBacIds.includes(b.id)).length, fBacs.length);

  const filtered = fBacs.filter(b => {
    const text = `${b.year} ${b.session} ${b.title_fr} ${b.title_ar} ${b.system}`.toLowerCase();
    return (!q || text.includes(q)) && (currentBacSession === "all" || b.session === currentBacSession) && (!filterFavBacs || favBacIds.includes(b.id));
  });

  if (filtered.length === 0) {
    notice.innerHTML = fBacs.length === 0
      ? `<p style="margin-bottom:0.85rem;">${t.emptyBac || t.emptyFiliere}</p><button class="btn-primary btn-sm" onclick="goContribute('${currentBacFiliere}')">${cBtn}</button>`
      : (t.emptyBac || t.emptyFiliere);
    notice.classList.remove("hidden"); cont.classList.add("hidden"); return;
  }
  notice.classList.add("hidden"); cont.classList.remove("hidden");

  document.getElementById("bac-count").textContent = filtered.length;
  document.getElementById("bac-list").innerHTML = filtered.map(b => {
    const isDone = completedBacIds.includes(b.id), isFav = favBacIds.includes(b.id);
    const title = currentLang === "ar" ? b.title_ar : b.title_fr;
    const sClass = b.session === "Normale" ? "normale" : "rattrapage";
    const sLabel = b.session === "Normale" ? (t.filterNormale || "Normale") : (t.filterRattrapage || "Rattrapage");
    return `
      <div class="bac-row ${isDone ? "done" : ""}">
        <div class="bac-info" style="flex:1; min-width:200px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.25rem;">
            <span class="session-badge ${sClass}">${b.year} · ${sLabel}</span>
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <button type="button" class="fav-btn ${isFav ? "active" : ""}" onclick="toggleFav('bac', '${b.id}')" title="Favori">${icon("star", 15, isFav)}</button>
              <label class="check-done"><input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleBacDone('${b.id}')"><span>${t.bacDoneLabel || "Fait"}</span></label>
            </div>
          </div>
          <h4>${title}</h4>
          <div class="bac-meta"><span style="font-size:0.82rem; color:var(--text-muted);">${b.system}</span></div>
        </div>
        <div class="bac-files">
          ${b.sujet_url ? `<button class="btn-sm" onclick="openBacDoc('${b.id}', 'sujet_url', 'Sujet')">Sujet</button>` : ''}
          ${b.dt_url ? `<button class="btn-sm" onclick="openBacDoc('${b.id}', 'dt_url', 'Doc Ressource')">Doc Ressource</button>` : ''}
          ${b.dr_url ? `<button class="btn-sm" onclick="openBacDoc('${b.id}', 'dr_url', 'Doc Réponse')">Doc Réponse</button>` : ''}
          ${b.corrige_url ? `<button class="btn-sm btn-primary" onclick="openBacDoc('${b.id}', 'corrige_url', 'Corrigé')">Corrigé</button>` : ''}
          <button class="btn-sm share-btn" onclick="shareItem('bac', '${b.id}', this)" title="Partager">${icon("share", 14)}</button>
        </div>
      </div>`;
  }).join("");
}

function renderAppMath(el) {
  if (!el || typeof window.renderMathInElement !== "function") return;
  try {
    window.renderMathInElement(el, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      throwOnError: false
    });
  } catch {}
}

function renderFormulas() {
  const qEl = document.getElementById("formula-search-input"), q = qEl ? qEl.value.trim().toLowerCase() : "";
  const cards = FORMULAS.filter(sec => currentFormulaCat === "all" || sec.cat === currentFormulaCat).map(sec => {
    const items = sec.items.filter(it => !q || `${it.label.fr} ${it.label.ar} ${it.label.en} ${it.eq} ${it.note}`.toLowerCase().includes(q));
    if (!items.length) return "";
    return `<div class="tool-box"><div class="formula-card-title">${sec.title[currentLang] || sec.title.fr}</div>${items.map(it => `<div class="formula-row"><div><div>${it.label[currentLang] || it.label.fr}</div>${it.note ? `<div class="formula-note">${it.note}</div>` : ''}</div><span class="formula-eq">${it.eq}</span></div>`).join("")}</div>`;
  }).filter(Boolean);
  const grid = document.getElementById("formula-grid");
  grid.innerHTML = cards.length ? cards.join("") : `<div class="empty-state">Aucune formule trouvée.</div>`;
  renderAppMath(grid);
}

function updateBar(textId, fillId, done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById(textId).textContent = `${done} / ${total} (${pct}%)`;
  document.getElementById(fillId).style.width = pct + "%";
}

function renderQcm() {
  const list = currentQcmTrack === "all" ? QCMS : QCMS.filter(x => (x.tracks || []).includes(currentQcmTrack));
  const cont = document.getElementById("qcm-container");
  cont.innerHTML = list.map((item, idx) => {
    const picked = qcmAnswered[item.id], showExp = picked !== undefined;
    return `
      <div class="qcm-card">
        <div style="display:flex; justify-content:space-between; align-items:center;"><span class="module-code">Q${idx + 1} · ${item.topic || "SI"}</span><span class="mono" style="font-size:0.72rem; color:var(--text-muted);">${(item.tracks || []).join(" / ")}</span></div>
        <p style="margin-top:0.45rem; font-weight:500;">${item.q[currentLang] || item.q.fr}</p>
        <div class="qcm-options">${item.opts.map((opt, oi) => `<button class="qcm-opt ${showExp ? (oi === item.ans ? "correct" : oi === picked ? "wrong" : "") : ""}" onclick="answerQcm('${item.id}', ${oi})">${opt}</button>`).join("")}</div>
        <div class="qcm-explain" style="display:${showExp ? "block" : "none"};">${item.explain[currentLang] || item.explain.fr}</div>
      </div>`;
  }).join("");
  document.getElementById("qcm-score").textContent = `Score: ${list.filter(x => qcmAnswered[x.id] === x.ans).length} / ${list.length}`;
  renderAppMath(cont);
}
function answerQcm(id, oi) { qcmAnswered[id] = oi; renderQcm(); }

function calcGear() {
  const z1 = parseFloat(document.getElementById("g-z1").value) || 1, z2 = parseFloat(document.getElementById("g-z2").value) || 1;
  const n1 = parseFloat(document.getElementById("g-n1").value) || 0, c1 = parseFloat(document.getElementById("g-c1").value) || 0;
  const eta = 0.95, r = z1 / z2, n2 = n1 * r, p1 = c1 * (2 * Math.PI * n1) / 60, p2 = p1 * eta, c2 = r > 0 ? (c1 / r) * eta : 0;
  document.getElementById("gear-result").innerHTML = `r = Z₁/Z₂ = ${r.toFixed(4)}<br>N₂ = ${n2.toFixed(1)} tr/min<br>P₁ = ${p1.toFixed(1)} W | P₂ = ${p2.toFixed(1)} W<br>C₂ = ${c2.toFixed(2)} N·m`;
}
function calcRdm() {
  const f = parseFloat(document.getElementById("r-f").value) || 0, s = parseFloat(document.getElementById("r-s").value) || 1, rpe = parseFloat(document.getElementById("r-rpe").value) || 0;
  const sigma = f / s, ok = sigma <= rpe;
  document.getElementById("rdm-result").innerHTML = `σ = N / S = ${sigma.toFixed(2)} MPa<br><span class="${ok ? "status-ok" : "status-bad"}">${ok ? `✓ Vérifiée (≤ ${rpe} MPa)` : `✗ Non vérifiée (> ${rpe} MPa)`}</span>`;
}
function calcTorsion() {
  const d = parseFloat(document.getElementById("t-d").value) || 1, mt = parseFloat(document.getElementById("t-mt").value) || 0, rpg = parseFloat(document.getElementById("t-rpg").value) || 0;
  const i0 = (Math.PI * Math.pow(d, 4)) / 32, tau = (mt * 1000) / (i0 / (d / 2)), ok = tau <= rpg;
  document.getElementById("tor-result").innerHTML = `I₀ = ${i0.toFixed(0)} mm⁴ | τmax = ${tau.toFixed(2)} MPa<br><span class="${ok ? "status-ok" : "status-bad"}">${ok ? `✓ Vérifiée (≤ ${rpg} MPa)` : `✗ Non vérifiée (> ${rpg} MPa)`}</span>`;
}
function calcMotor() {
  const f = parseFloat(document.getElementById("m-f").value) || 50, p = parseFloat(document.getElementById("m-p").value) || 1, n = parseFloat(document.getElementById("m-n").value) || 0;
  const u = parseFloat(document.getElementById("m-u").value) || 0, i = parseFloat(document.getElementById("m-i").value) || 0, c = parseFloat(document.getElementById("m-cos").value) || 0;
  const ns = (60 * f) / p, g = ns > 0 ? ((ns - n) / ns) * 100 : 0, pw = Math.sqrt(3) * u * i * c;
  document.getElementById("motor-result").innerHTML = `ns = ${ns.toFixed(0)} tr/min | g = ${g.toFixed(2)} %<br>P = ${pw.toFixed(0)} W (${(pw / 1000).toFixed(2)} kW)`;
}
function calcBin() {
  let dec = Math.min(65535, Math.max(0, parseInt(document.getElementById("b-dec").value, 10) || 0));
  document.getElementById("bin-result").innerHTML = `BIN  : ${dec.toString(2).padStart(8, "0")}<br>HEX  : 0x${dec.toString(16).toUpperCase().padStart(2, "0")}<br>GRAY : ${(dec ^ (dec >> 1)).toString(2).padStart(8, "0")}`;
}

function toEmbedUrl(raw, mode) {
  if (!raw) return "";
  if (mode === "video") { const m = raw.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/); return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : raw; }
  const d = raw.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  return d ? `https://drive.google.com/file/d/${d[1]}/preview` : raw;
}
function openLessonDoc(id, mode) {
  const l = LESSONS.find(x => x.id === id); if (!l) return;
  showDocModal(currentLang === "ar" ? l.title_ar : (currentLang === "en" && l.title_en ? l.title_en : l.title_fr), mode === "video" ? (l.video_url || "") : (l.pdf_url || ""), mode);
}
function openBacDoc(id, field, label) {
  const b = BACS.find(x => x.id === id); if (!b) return;
  showDocModal(`${label} — ${b.title_fr}`, b[field] || "", "pdf");
}
function showDocModal(title, rawUrl, mode) {
  document.getElementById("modal-title").innerHTML = title;
  if (!rawUrl) { document.getElementById("modal-body").innerHTML = `<div class="empty-state">Document bientôt disponible.</div>`; }
  else {
    const embed = toEmbedUrl(rawUrl, mode);
    document.getElementById("modal-body").innerHTML = `<div style="margin-bottom:0.75rem;display:flex;justify-content:flex-end;"><a class="btn btn-sm btn-primary" href="${rawUrl}" target="_blank" rel="noopener">Ouvrir / Télécharger ↗</a></div><iframe src="${embed}" style="width:100%;height:62vh;border:1px solid var(--border);border-radius:6px;" allowfullscreen></iframe>`;
  }
  document.getElementById("modal-backdrop").classList.add("open");
}
function closeModal() { document.getElementById("modal-backdrop").classList.remove("open"); }

async function submitContrib(e) {
  e.preventDefault();
  const btn = document.getElementById("contrib-submit-btn"), status = document.getElementById("contrib-status");
  btn.disabled = true; status.innerHTML = "";
  try {
    const res = await fetch('/api/contribute', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: document.getElementById("c-name").value, filiere: document.getElementById("c-filiere").value,
        type: document.getElementById("c-type").value, link: document.getElementById("c-link").value,
        note: document.getElementById("c-note").value, turnstileToken,
      }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      status.innerHTML = `<div class="alert alert-ok">Merci ! Contribution envoyée pour validation. Jazak Allahu Khayran.</div>`;
      document.getElementById("contrib-form").reset();
      if (window.turnstile) window.turnstile.reset();
      turnstileToken = "";
    } else { status.innerHTML = `<div class="alert alert-err">${data.error || "Erreur lors de l'envoi."}</div>`; }
  } catch { status.innerHTML = `<div class="alert alert-err">Erreur réseau. Réessaie plus tard.</div>`; }
  finally { btn.disabled = false; }
}

function applyUrlParams() {
  const sp = new URLSearchParams(location.search);
  const tab = sp.get("tab"), f = sp.get("f"), q = sp.get("q") || sp.get("y");
  if (tab === "bac") {
    if (f && BAC_FILIERES.includes(f)) currentBacFiliere = f;
    if (q) document.getElementById("bac-search-input").value = q;
    switchTab("bac");
  } else {
    if (f && FILIERES.includes(f)) currentFiliere = f;
    if (q) document.getElementById("search-input").value = q;
    if (tab === "about") openSettings("about");
    else if (tab === "settings") openSettings("settings");
    else if (tab && ["courses", "qcm", "tools", "formulaire", "contribute"].includes(tab)) switchTab(tab);
  }
}

applyUrlParams();
setLang(currentLang);
calcGear(); calcRdm(); calcTorsion(); calcMotor(); calcBin();
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/sw.js').catch(() => {}); }
// END_APP
