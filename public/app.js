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
let completedIds = JSON.parse(localStorage.getItem("pico_si_done") || "[]");
let completedBacIds = JSON.parse(localStorage.getItem("pico_si_bac_done") || "[]");
let qcmAnswered = {};
let botContext = "2STM · Général";
let turnstileToken = "";
let turnstileRendered = false;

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
    const s1 = document.getElementById("search-input");
    const s2 = document.getElementById("bac-search-input");
    const s3 = document.getElementById("formula-search-input");
    const bi = document.getElementById("bot-input");
    if (s1 && t.searchLessonsPh) s1.placeholder = t.searchLessonsPh;
    if (s2 && t.searchBacPh) s2.placeholder = t.searchBacPh;
    if (s3 && t.searchFormulasPh) s3.placeholder = t.searchFormulasPh;
    if (bi && t.botInputPh) bi.placeholder = t.botInputPh;
  }
  renderFilierePills();
  renderCourses();
  renderBacs();
  renderQcm();
  renderFormulas();
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("pico_si_theme", theme);
  const icon = document.getElementById("theme-icon");
  if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
}

function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
}

function switchTab(tab) {
  ["courses", "bac", "qcm", "tools", "formulaire", "contribute", "about"].forEach(t => {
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
  ].map(s => `<button class="tag-chip ${s.id === currentBacSession ? "active" : ""}" onclick="setBacSession('${s.id}')">${s.label}</button>`).join("");
  document.getElementById("qcm-filiere-pills").innerHTML =
    `<button class="filiere-btn ${currentQcmTrack === "all" ? "active" : ""}" onclick="selectQcmTrack('all')">${t.qcmAllTracks || "Toutes"}</button>` +
    FILIERES.map(f => `<button class="filiere-btn ${f === currentQcmTrack ? "active" : ""}" onclick="selectQcmTrack('${f}')">${f}</button>`).join("");
  document.getElementById("formula-cat-pills").innerHTML = [
    { id: "all", label: t.fCatAll || "Toutes" },
    { id: "gears", label: t.fCatGears || "Engrenages" },
    { id: "dyn", label: t.fCatDyn || "Dynamique" },
    { id: "rdm", label: t.fCatRdm || "RdM" },
    { id: "elec", label: t.fCatElec || "Électricité" },
    { id: "info", label: t.fCatInfo || "Info & Logique" }
  ].map(c => `<button class="tag-chip ${c.id === currentFormulaCat ? "active" : ""}" onclick="selectFormulaCat('${c.id}')">${c.label}</button>`).join("");
}

function selectFiliere(f) {
  currentFiliere = f; activeTag = null; botContext = `${f} · Général`;
  document.getElementById("bot-context-label").textContent = `Contexte: ${botContext}`;
  renderFilierePills(); renderCourses();
}
function selectBacFiliere(f) {
  currentBacFiliere = f; botContext = `BAC ${f}`;
  document.getElementById("bot-context-label").textContent = `Contexte: ${botContext}`;
  renderFilierePills(); renderBacs();
}
function setBacSession(s) { currentBacSession = s; renderFilierePills(); renderBacs(); }
function selectQcmTrack(tr) { currentQcmTrack = tr; renderFilierePills(); renderQcm(); }
function selectFormulaCat(cat) { currentFormulaCat = cat; renderFilierePills(); renderFormulas(); }
function setTag(tag) { activeTag = (activeTag === tag) ? null : tag; renderCourses(); }
function clearFilters() { activeTag = null; document.getElementById("search-input").value = ""; renderCourses(); }
function clearBacFilters() { currentBacSession = "all"; document.getElementById("bac-search-input").value = ""; renderFilierePills(); renderBacs(); }
function clearFormulaFilter() { currentFormulaCat = "all"; document.getElementById("formula-search-input").value = ""; renderFilierePills(); renderFormulas(); }

function renderCourses() {
  const q = document.getElementById("search-input").value.trim().toLowerCase();
  const t = I18N[currentLang] || I18N.fr;
  const fLessons = LESSONS.filter(l => l.filiere === currentFiliere);
  const notice = document.getElementById("filiere-notice");
  const cont = document.getElementById("courses-container");

  if (fLessons.length === 0) {
    notice.innerHTML = t.emptyFiliere; notice.classList.remove("hidden"); cont.classList.add("hidden");
    updateBar("progress-text", "progress-fill", 0, 0); document.getElementById("tag-row").innerHTML = ""; return;
  }
  notice.classList.add("hidden"); cont.classList.remove("hidden");

  const allTags = [...new Set(fLessons.flatMap(l => l.tags || []))];
  document.getElementById("tag-row").innerHTML =
    `<span class="tag-chip ${activeTag === null ? "active" : ""}" onclick="setTag(null)">${t.allTags}</span>` +
    allTags.map(tag => `<span class="tag-chip ${activeTag === tag ? "active" : ""}" onclick="setTag('${tag}')">#${tag}</span>`).join("");

  const filtered = fLessons.filter(l => {
    const text = `${l.title_fr} ${l.title_ar} ${l.title_en || ""} ${l.desc_fr} ${(l.tags || []).join(" ")}`.toLowerCase();
    return (!q || text.includes(q)) && (!activeTag || (l.tags || []).includes(activeTag));
  });

  document.getElementById("lessons-count").textContent = filtered.length;
  document.getElementById("lessons-grid").innerHTML = filtered.map(l => {
    const isDone = completedIds.includes(l.id);
    const title = currentLang === "ar" ? l.title_ar : (currentLang === "en" && l.title_en ? l.title_en : l.title_fr);
    const desc = currentLang === "ar" ? l.desc_ar : (currentLang === "en" && l.desc_en ? l.desc_en : l.desc_fr);
    return `
      <article class="card ${isDone ? "done" : ""}">
        <div>
          <div class="card-top"><span class="module-code">${l.code}</span><label class="check-done"><input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleDone('${l.id}')"><span>${t.doneLabel}</span></label></div>
          <h3>${title}</h3><p class="card-desc">${desc}</p>
        </div>
        <div>
          <div class="card-tags" style="margin-bottom:0.65rem;">${(l.tags || []).map(tg => `<span class="mini-tag" onclick="setTag('${tg}')">#${tg}</span>`).join("")}</div>
          <div class="card-actions">
            <div class="btn-group">
              <button class="btn-sm btn-primary" onclick="openLessonDoc('${l.id}', 'pdf')">${t.btnRead}</button>
              <button class="btn-sm" onclick="openLessonDoc('${l.id}', 'video')">▶ ${t.btnVideo}</button>
            </div>
            <button class="btn-sm mono" onclick="askBotForLesson('${l.id}')">${t.btnAskBot}</button>
          </div>
        </div>
      </article>`;
  }).join("");

  updateBar("progress-text", "progress-fill", fLessons.filter(l => completedIds.includes(l.id)).length, fLessons.length);
}

function renderBacs() {
  const q = document.getElementById("bac-search-input").value.trim().toLowerCase();
  const t = I18N[currentLang] || I18N.fr;
  const normBac = (f) => (f || "").replace(/^2/, "");
  const fBacs = BACS.filter(b => normBac(b.filiere) === currentBacFiliere);
  const notice = document.getElementById("bac-notice");
  const cont = document.getElementById("bac-container");
  const tagRow = document.getElementById("bac-tag-row");
  if (tagRow) tagRow.style.display = "none";

  updateBar("bac-progress-text", "bac-progress-fill", fBacs.filter(b => completedBacIds.includes(b.id)).length, fBacs.length);

  const filtered = fBacs.filter(b => {
    const text = `${b.year} ${b.session} ${b.title_fr} ${b.title_ar} ${b.system}`.toLowerCase();
    return (!q || text.includes(q)) && (currentBacSession === "all" || b.session === currentBacSession);
  });

  if (filtered.length === 0) {
    notice.innerHTML = t.emptyBac || t.emptyFiliere; notice.classList.remove("hidden"); cont.classList.add("hidden"); return;
  }
  notice.classList.add("hidden"); cont.classList.remove("hidden");

  document.getElementById("bac-count").textContent = filtered.length;
  document.getElementById("bac-list").innerHTML = filtered.map(b => {
    const isDone = completedBacIds.includes(b.id);
    const title = currentLang === "ar" ? b.title_ar : b.title_fr;
    const sClass = b.session === "Normale" ? "normale" : "rattrapage";
    const sLabel = b.session === "Normale" ? (t.filterNormale || "Normale") : (t.filterRattrapage || "Rattrapage");
    return `
      <div class="bac-row ${isDone ? "done" : ""}">
        <div class="bac-info" style="flex:1; min-width:200px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.25rem;">
            <span class="session-badge ${sClass}">${b.year} · ${sLabel}</span>
            <label class="check-done"><input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleBacDone('${b.id}')"><span>${t.bacDoneLabel || "Fait"}</span></label>
          </div>
          <h4>${title}</h4>
          <div class="bac-meta"><span style="font-size:0.82rem; color:var(--text-muted);">${b.system}</span></div>
        </div>
        <div class="bac-files">
          ${b.sujet_url ? `<button class="btn-sm" onclick="openBacDoc('${b.id}', 'sujet_url', 'Sujet')">Sujet</button>` : ''}
          ${b.dt_url ? `<button class="btn-sm" onclick="openBacDoc('${b.id}', 'dt_url', 'Doc Ressource')">Doc Ressource</button>` : ''}
          ${b.dr_url ? `<button class="btn-sm" onclick="openBacDoc('${b.id}', 'dr_url', 'Doc Réponse')">Doc Réponse</button>` : ''}
          ${b.corrige_url ? `<button class="btn-sm btn-primary" onclick="openBacDoc('${b.id}', 'corrige_url', 'Corrigé')">Corrigé</button>` : ''}
        </div>
      </div>`;
  }).join("");
}

function renderFormulas() {
  const qEl = document.getElementById("formula-search-input");
  const q = qEl ? qEl.value.trim().toLowerCase() : "";
  const cards = FORMULAS.filter(sec => currentFormulaCat === "all" || sec.cat === currentFormulaCat).map(sec => {
    const items = sec.items.filter(it => {
      if (!q) return true;
      return `${it.label.fr} ${it.label.ar} ${it.label.en} ${it.eq} ${it.note}`.toLowerCase().includes(q);
    });
    if (!items.length) return "";
    const title = sec.title[currentLang] || sec.title.fr;
    return `
      <div class="tool-box">
        <div class="formula-card-title">${title}</div>
        ${items.map(it => `
          <div class="formula-row">
            <div>
              <div>${it.label[currentLang] || it.label.fr}</div>
              ${it.note ? `<div class="formula-note">${it.note}</div>` : ''}
            </div>
            <span class="formula-eq">${it.eq}</span>
          </div>`).join("")}
      </div>`;
  }).filter(Boolean);
  document.getElementById("formula-grid").innerHTML = cards.length ? cards.join("") : `<div class="empty-state">Aucune formule trouvée.</div>`;
}

function updateBar(textId, fillId, done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById(textId).textContent = `${done} / ${total} (${pct}%)`;
  document.getElementById(fillId).style.width = pct + "%";
}

function renderQcm() {
  const list = currentQcmTrack === "all" ? QCMS : QCMS.filter(x => (x.tracks || []).includes(currentQcmTrack));
  document.getElementById("qcm-container").innerHTML = list.map((item, idx) => {
    const picked = qcmAnswered[item.id];
    const showExp = picked !== undefined;
    return `
      <div class="qcm-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="module-code">Q${idx + 1} · ${item.topic || "SI"}</span>
          <span class="mono" style="font-size:0.72rem; color:var(--text-muted);">${(item.tracks || []).join(" / ")}</span>
        </div>
        <p style="margin-top:0.45rem; font-weight:500;">${item.q[currentLang] || item.q.fr}</p>
        <div class="qcm-options">
          ${item.opts.map((opt, oi) => {
            let cls = "qcm-opt";
            if (showExp) { if (oi === item.ans) cls += " correct"; else if (oi === picked) cls += " wrong"; }
            return `<button class="${cls}" onclick="answerQcm('${item.id}', ${oi})">${opt}</button>`;
          }).join("")}
        </div>
        <div class="qcm-explain" style="display:${showExp ? "block" : "none"};">${item.explain[currentLang] || item.explain.fr}</div>
      </div>`;
  }).join("");
  document.getElementById("qcm-score").textContent = `Score: ${list.filter(x => qcmAnswered[x.id] === x.ans).length} / ${list.length}`;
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
  if (mode === "video") {
    const m = raw.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : raw;
  }
  const d = raw.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  return d ? `https://drive.google.com/file/d/${d[1]}/preview` : raw;
}
function openLessonDoc(id, mode) {
  const l = LESSONS.find(x => x.id === id); if (!l) return;
  const title = currentLang === "ar" ? l.title_ar : (currentLang === "en" && l.title_en ? l.title_en : l.title_fr);
  showDocModal(title, mode === "video" ? (l.video_url || "") : (l.pdf_url || ""), mode);
}
function openBacDoc(id, field, label) {
  const b = BACS.find(x => x.id === id); if (!b) return;
  showDocModal(`${label} — ${b.title_fr}`, b[field] || "", "pdf");
}
function showDocModal(title, rawUrl, mode) {
  document.getElementById("modal-title").innerHTML = title;
  if (!rawUrl) {
    document.getElementById("modal-body").innerHTML = `<div class="empty-state">Document bientôt disponible.</div>`;
  } else {
    const embed = toEmbedUrl(rawUrl, mode);
    document.getElementById("modal-body").innerHTML = `<div style="margin-bottom:0.75rem; display:flex; justify-content:flex-end;"><a class="btn btn-sm btn-primary" href="${rawUrl}" target="_blank" rel="noopener">Ouvrir / Télécharger ↗</a></div><iframe src="${embed}" style="width:100%; height:62vh; border:1px solid var(--border); border-radius:6px;" allowfullscreen></iframe>`;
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

function toggleBotExpand() {
  const drawer = document.getElementById("bot-drawer"), btn = document.getElementById("bot-expand-btn");
  const isExp = drawer.classList.toggle("expanded");
  if (btn) btn.textContent = isExp ? "⤡" : "⤢";
}
function toggleBot(forceOpen) {
  const drawer = document.getElementById("bot-drawer");
  if (forceOpen === true) drawer.classList.add("open"); else drawer.classList.toggle("open");
  if (drawer.classList.contains("open") && document.getElementById("bot-messages").children.length === 0) {
    appendBotMsg("bot", currentLang === "ar"
      ? "مرحباً! أنا anas-bot، مساعدك في علوم المهندس (SI). اطرح سؤالك في الدروس أو امتحانات الباك."
      : "Bonjour ! Je suis anas-bot, dédié aux Sciences de l'Ingénieur (SI). Pose-moi une question sur tes cours ou examens.");
  }
}
function askBotForLesson(id) {
  const l = LESSONS.find(x => x.id === id); if (!l) return;
  botContext = `${l.filiere} · ${l.code}`;
  document.getElementById("bot-context-label").textContent = `Contexte: ${botContext}`;
  toggleBot(true);
  appendBotMsg("bot", `Chapitre sélectionné : ${l.title_fr}. Que veux-tu comprendre ?`);
}
function appendBotMsg(type, text) {
  const box = document.getElementById("bot-messages"), div = document.createElement("div");
  div.className = "msg " + (type === "user" ? "msg-user" : type === "blocked" ? "msg-blocked" : "msg-bot");
  div.textContent = text; box.appendChild(div); box.scrollTop = box.scrollHeight; return div;
}
function sendQuick(text) { document.getElementById("bot-input").value = text; sendBotMsg(new Event('submit')); }
async function sendBotMsg(e) {
  e.preventDefault();
  const input = document.getElementById("bot-input"), btn = document.getElementById("bot-send-btn"), q = input.value.trim();
  if (!q) return; input.value = ""; appendBotMsg("user", q); btn.disabled = true;
  const loading = appendBotMsg("bot", "...");
  try {
    const res = await fetch('/api/bot', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q, context: botContext }) });
    const data = await res.json();
    loading.className = "msg " + (data.in_si_scope === false ? "msg-blocked" : "msg-bot");
    loading.textContent = data.reply || "Aucune réponse reçue.";
  } catch { loading.className = "msg msg-blocked"; loading.textContent = "Erreur de connexion avec anas-bot."; }
  finally { btn.disabled = false; }
}

applyTheme(localStorage.getItem("pico_si_theme") || "light");
setLang(currentLang);
calcGear(); calcRdm(); calcTorsion(); calcMotor(); calcBin();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
// END_APP