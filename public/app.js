const rawDataEl = document.getElementById('pico-data');
const parsedData = rawDataEl ? JSON.parse(rawDataEl.textContent || '{}') : {};
const LESSONS = parsedData.initialLessons || [];
const BACS = parsedData.initialBacs || [];

const I18N = {
  fr: {
    subtitle: "Sciences de l'Ingénieur", btnFormulaire: "Formulaire", navCourses: "Cours & BAC", navQcm: "QCM Rapide",
    navTools: "Outils SI", navContribute: "Contribuer", navAbout: "À propos", navAdmin: "Admin",
    progressLabel: "Progression", btnReset: "Réinitialiser", secLessons: "Cours, Résumés & Exercices",
    secBac: "Examens Nationaux (BAC) — Filtrables par notion", qcmTitle: "Auto-évaluation rapide — 2STM",
    toolsTitle: "Calculatrices & Convertisseurs (Hors-ligne)", toolGearTitle: "Engrenages & Transmission",
    toolGearSub: "Calcul du rapport r, vitesse N₂ et couple C₂ (η = 0.95)", toolRdmTitle: "RdM — Condition de résistance (Traction)",
    toolRdmSub: "Vérification de σ = N / S ≤ Rpe", toolBinTitle: "Convertisseur Numérique (Décimal / Bin / Hex / Gray)",
    toolBinSub: "Utile pour Chaîne d'information (TCT / STE / SMB)", contribTitle: "Contribuer — Partage du savoir (Fi Sabilillah)",
    contribSub: "Partagez un résumé, un corrigé ou signalez une erreur. Aucun compte GitHub requis.",
    lblName: "Nom (Optionnel)", lblFiliere: "Filière", lblType: "Type de contribution",
    lblLink: "Lien du fichier (Google Drive / OneDrive / YouTube)", lblNote: "Note / Chapitre concerné",
    btnSend: "Envoyer la contribution", contribHelpTitle: "Comment contribuer efficacement ?",
    contribHelpSub: "Toutes les contributions sont vérifiées avant publication.",
    contribTip1: "Mettez votre PDF sur Google Drive (accès « Tous les utilisateurs disposant du lien »).",
    contribTip2: "Précisez la filière et le chapitre exact dans la note.",
    contribTip3: "Votre nom apparaîtra en remerciement si vous le souhaitez (ou en anonyme).",
    aboutCreatorTitle: "Anas — Fondateur de Pico SI",
    aboutCreatorSub: "Élève en 2ème Bac Sciences et Technologies Mécaniques (2STM) · Maroc",
    aboutMission1: "<strong>Pico SI</strong> est une plateforme éducative gratuite et sans publicité, créée dans le cadre du partage du savoir (<em>Fi Sabilillah</em>) pour aider les élèves des filières techniques et scientifiques marocaines (TCT, 1STE, 1STM, 2STE, 2STM, 2SMB).",
    aboutMission2: "L'objectif est de regrouper des cours clairs, les annales du Baccalauréat classées par notions, des outils de calcul et l'assistant intelligent <strong>anas-bot</strong> dédié uniquement aux Sciences de l'Ingénieur.",
    aboutContactTitle: "Contact & Réseaux Sociaux", aboutContactSub: "Pour proposer une amélioration ou collaborer sur du contenu :",
    btnRead: "Lire PDF", btnVideo: "Vidéo", btnAskBot: "anas-bot", doneLabel: "Terminé", allTags: "Tous",
    emptyFiliere: "Aucun cours ajouté pour cette filière pour le moment. Vous pouvez en ajouter via /admin ou contribuer !"
  },
  ar: {
    subtitle: "علوم المهندس — المغرب", btnFormulaire: "ملخص القوانين", navCourses: "الدروس والباك", navQcm: "اختبار QCM",
    navTools: "أدوات هندسية", navContribute: "ساهم معنا", navAbout: "عن الموقع", navAdmin: "الإدارة",
    progressLabel: "تقدم المراجعة", btnReset: "إعادة ضبط", secLessons: "الدروس، الملخصات والتمارين",
    secBac: "الامتحانات الوطنية (<span class='tech-term'>BAC</span>) — قابلة للفرز حسب الدرس", qcmTitle: "اختبار سريع للمكتسبات — <span class='tech-term'>2STM</span>",
    toolsTitle: "حاسبات ومحولات هندسية (تعمل بدون أنترنت)", toolGearTitle: "المسننات ونقل القدرة (<span class='tech-term'>Engrenages</span>)",
    toolGearSub: "حساب نسبة النقل <span class='tech-term'>r</span>، السرعة <span class='tech-term'>N₂</span> والعزم <span class='tech-term'>C₂</span>",
    toolRdmTitle: "مقاومة المواد (<span class='tech-term'>RdM</span>) — شرط المقاومة", toolRdmSub: "التحقق من العلاقة <span class='tech-term'>σ = N / S ≤ Rpe</span>",
    toolBinTitle: "محول الأنظمة الرقمية (<span class='tech-term'>Bin / Hex / Gray</span>)", toolBinSub: "مفيد لجزء <span class='tech-term'>Chaîne d'information</span>",
    contribTitle: "ساهم معنا — نشر العلم في سبيل الله", contribSub: "شارك ملخصاً، تصحيح امتحان وطني، أو أبلغ عن خطأ بدون الحاجة لحساب <span class='tech-term'>GitHub</span>.",
    lblName: "الاسم (اختياري)", lblFiliere: "الشعبة", lblType: "نوع المساهمة",
    lblLink: "رابط الملف (<span class='tech-term'>Google Drive / YouTube</span>)", lblNote: "ملاحظة أو الدرس المعني",
    btnSend: "إرسال المساهمة", contribHelpTitle: "كيف تساهم بشكل فعال؟",
    contribHelpSub: "تتم مراجعة كل المساهمات قبل النشر لضمان الجودة.",
    contribTip1: "ارفع ملف <span class='tech-term'>PDF</span> على <span class='tech-term'>Google Drive</span> واجعل الوصول متاحاً عبر الرابط.",
    contribTip2: "حدد الشعبة والدرس المعني في الملاحظات.",
    contribTip3: "سيُذكر اسمك في الشكر إذا أردت أو كفاعل خير (صدقة جارية).",
    aboutCreatorTitle: "أنس — مؤسس منصة <span class='tech-term'>Pico SI</span>",
    aboutCreatorSub: "تلميذ بالسنة الثانية بكالوريا علوم وتكنولوجيات ميكانيكية (<span class='tech-term'>2STM</span>) · المغرب",
    aboutMission1: "منصة <span class='tech-term'>Pico SI</span> هي مبادرة تعليمية مجانية 100% وبدون إعلانات، تهدف لنشر العلم في سبيل الله ومساعدة تلاميذ الشعب التقنية والعلمية بالمغرب (<span class='tech-term'>TCT, 1STE, 1STM, 2STE, 2STM, 2SMB</span>).",
    aboutMission2: "تجمع المنصة الدروس المنظمة، الامتحانات الوطنية المصنفة حسب الدروس، أدوات الحساب، والمساعد الذكي <span class='tech-term'>anas-bot</span> المخصص حصرياً لعلوم المهندس.",
    aboutContactTitle: "التواصل وحسابات السوشيال ميديا", aboutContactSub: "لاقتراح تحسين أو مشاركة محتوى تعليمي:",
    btnRead: "قراءة PDF", btnVideo: "فيديو", btnAskBot: "anas-bot", doneLabel: "مكتمل", allTags: "الكل",
    emptyFiliere: "لم تتم إضافة دروس لهذه الشعبة بعد. يمكنك إضافتها من الإدارة أو عبر صفحة ساهم معنا!"
  },
  en: {
    subtitle: "Engineering Sciences", btnFormulaire: "Formula Sheet", navCourses: "Courses & Exams", navQcm: "Quick Quiz",
    navTools: "SI Tools", navContribute: "Contribute", navAbout: "About", navAdmin: "Admin",
    progressLabel: "Progress", btnReset: "Reset", secLessons: "Lessons, Summaries & Exercises",
    secBac: "National Exams (BAC) — Filterable by topic", qcmTitle: "Quick Self-Check — 2STM",
    toolsTitle: "Offline Calculators & Converters", toolGearTitle: "Gears & Power Transmission",
    toolGearSub: "Compute ratio r, output speed N₂ and torque C₂", toolRdmTitle: "Mechanics of Materials (RdM) — Stress Check",
    toolRdmSub: "Check σ = N / S ≤ Rpe", toolBinTitle: "Digital Number Converter (Dec / Bin / Hex / Gray)",
    toolBinSub: "Useful for Information Chain (TCT / STE / SMB)", contribTitle: "Contribute — Open Knowledge",
    contribSub: "Share a summary, exam solution, or report an issue. No GitHub account needed.",
    lblName: "Name (Optional)", lblFiliere: "Track / Filière", lblType: "Contribution Type",
    lblLink: "File Link (Google Drive / OneDrive / YouTube)", lblNote: "Notes / Topic",
    btnSend: "Submit Contribution", contribHelpTitle: "How to contribute effectively?",
    contribHelpSub: "All submissions are reviewed before publishing.",
    contribTip1: "Upload your PDF to Google Drive (set link access to Anyone with the link).",
    contribTip2: "Specify the track and lesson in the notes.",
    contribTip3: "Your name can be credited or kept anonymous.",
    aboutCreatorTitle: "Anas — Founder of Pico SI",
    aboutCreatorSub: "2nd Year Bac Mechanical Sciences & Technologies (2STM) Student · Morocco",
    aboutMission1: "<strong>Pico SI</strong> is a free, ad-free educational platform built to share engineering knowledge openly with Moroccan technical & science high school students (TCT, 1STE, 1STM, 2STE, 2STM, 2SMB).",
    aboutMission2: "It brings together structured lessons, topic-tagged national BAC exams, engineering calculators, and <strong>anas-bot</strong>—an AI tutor strictly scoped to Engineering Sciences.",
    aboutContactTitle: "Contact & Social Links", aboutContactSub: "To suggest improvements or collaborate on content:",
    btnRead: "Read PDF", btnVideo: "Video", btnAskBot: "anas-bot", doneLabel: "Done", allTags: "All",
    emptyFiliere: "No lessons added for this track yet. Add some via /admin or Contribute!"
  }
};

const FILIERES = ["2STM", "2STE", "2SMB", "1STM", "1STE", "TCT"];
let currentFiliere = "2STM";
let currentLang = "fr";
let activeTag = null;
let completedIds = JSON.parse(localStorage.getItem("pico_si_done") || "[]");
let qcmAnswered = {};
let botContext = "2STM · Général";
let turnstileToken = "";
let turnstileRendered = false;

const QCMS = [
  {
    id: "q1",
    q: { fr: "Dans un engrenage cylindrique extérieur, Z₁ = 20 et Z₂ = 60. Quel est |r| = N₂/N₁ ?", ar: "في مسنن خارجي، <span class='tech-term'>Z₁ = 20</span> و <span class='tech-term'>Z₂ = 60</span>. ما قيمة <span class='tech-term'>|r| = N₂/N₁</span>؟", en: "With Z₁ = 20 and Z₂ = 60, what is |r| = N₂/N₁?" },
    opts: ["3", "1/3 (0.333)", "40", "1200"], ans: 1,
    explain: { fr: "r = Z₁ / Z₂ = 20 / 60 = 1/3.", ar: "<span class='tech-term'>r = Z₁ / Z₂ = 20 / 60 = 1/3</span>.", en: "r = Z₁ / Z₂ = 1/3." }
  },
  {
    id: "q2",
    q: { fr: "En traction simple, quelle est la formule de la contrainte normale σ ?", ar: "في الشد البسيط، ما هي علاقة الإجهاد العادي <span class='tech-term'>σ</span>؟", en: "In uniaxial tension, what is the normal stress formula σ?" },
    opts: ["σ = N × S", "σ = N / S", "σ = Mt / (I₀/v)", "σ = Mf / (Igz/v)"], ans: 1,
    explain: { fr: "σ = N / S (avec N en Newton et S en mm² ⇒ σ en MPa).", ar: "<span class='tech-term'>σ = N / S</span> وتعطي <span class='tech-term'>MPa</span>.", en: "σ = N / S (MPa)." }
  },
  {
    id: "q3",
    q: { fr: "Dans un GRAFCET, une transition est franchie lorsque :", ar: "في <span class='tech-term'>GRAFCET</span>، يتم عبور الانتقال عندما:", en: "In a GRAFCET, a transition fires when:" },
    opts: ["La réceptivité associée est vraie uniquement", "L'étape amont est active uniquement", "Toutes les étapes amont sont actives ET la réceptivité associée est vraie", "L'étape aval est déjà active"], ans: 2,
    explain: { fr: "Règle 2 : Validation (étapes amont actives) + Réceptivité vraie.", ar: "القاعدة الثانية: المراحل السابقة نشطة وشرط الاستقبال صحيح.", en: "Rule 2: Preceding steps active AND receptivity true." }
  }
];

function toggleDone(id) {
  completedIds = completedIds.includes(id) ? completedIds.filter(x => x !== id) : [...completedIds, id];
  localStorage.setItem("pico_si_done", JSON.stringify(completedIds));
  renderCoursesAndBac();
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  ["fr", "ar", "en"].forEach(l => document.getElementById("lang-" + l).classList.toggle("active", l === lang));
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
  });
  renderCoursesAndBac();
  renderQcm();
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  document.getElementById("theme-icon").textContent = next === "dark" ? "☀" : "☾";
}

function switchTab(tab) {
  ["courses", "qcm", "tools", "contribute", "about"].forEach(t => {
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
      window.turnstile.render('#turnstile-box', {
        sitekey: data.turnstileSiteKey,
        callback: (t) => { turnstileToken = t; },
      });
    }
  } catch {}
}

function renderFilierePills() {
  document.getElementById("filiere-pills").innerHTML = FILIERES.map(f =>
    `<button class="filiere-btn ${f === currentFiliere ? "active" : ""}" onclick="selectFiliere('${f}')">${f}</button>`
  ).join("");
}

function selectFiliere(f) {
  currentFiliere = f;
  activeTag = null;
  botContext = `${f} · Général`;
  document.getElementById("bot-context-label").textContent = `Contexte: ${botContext}`;
  renderFilierePills();
  renderCoursesAndBac();
}

function setTag(tag) { activeTag = (activeTag === tag) ? null : tag; renderCoursesAndBac(); }
function clearFilters() { activeTag = null; document.getElementById("search-input").value = ""; renderCoursesAndBac(); }

function renderCoursesAndBac() {
  const q = document.getElementById("search-input").value.trim().toLowerCase();
  const t = I18N[currentLang];
  const fLessons = LESSONS.filter(l => l.filiere === currentFiliere);
  const fBacs = BACS.filter(b => b.filiere === currentFiliere);
  const notice = document.getElementById("filiere-notice");
  const cont = document.getElementById("courses-container");

  if (fLessons.length === 0 && fBacs.length === 0) {
    notice.innerHTML = t.emptyFiliere;
    notice.classList.remove("hidden");
    cont.classList.add("hidden");
    updateProgress(0, 0);
    document.getElementById("tag-row").innerHTML = "";
    return;
  }
  notice.classList.add("hidden");
  cont.classList.remove("hidden");

  const allTags = [...new Set([...fLessons.flatMap(l => l.tags || []), ...fBacs.flatMap(b => b.tags || [])])];
  document.getElementById("tag-row").innerHTML =
    `<span class="tag-chip ${activeTag === null ? "active" : ""}" onclick="setTag(null)">${t.allTags}</span>` +
    allTags.map(tag => `<span class="tag-chip ${activeTag === tag ? "active" : ""}" onclick="setTag('${tag}')">#${tag}</span>`).join("");

  const filteredLessons = fLessons.filter(l => {
    const text = `${l.title_fr} ${l.title_ar} ${l.title_en || ""} ${l.desc_fr} ${(l.tags || []).join(" ")}`.toLowerCase();
    return (!q || text.includes(q)) && (!activeTag || (l.tags || []).includes(activeTag));
  });

  document.getElementById("lessons-count").textContent = filteredLessons.length;
  document.getElementById("lessons-grid").innerHTML = filteredLessons.map(l => {
    const isDone = completedIds.includes(l.id);
    const title = currentLang === "ar" ? l.title_ar : (currentLang === "en" && l.title_en ? l.title_en : l.title_fr);
    const desc = currentLang === "ar" ? l.desc_ar : (currentLang === "en" && l.desc_en ? l.desc_en : l.desc_fr);
    return `
      <article class="card ${isDone ? "done" : ""}">
        <div>
          <div class="card-top">
            <span class="module-code">${l.code}</span>
            <label class="check-done">
              <input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleDone('${l.id}')">
              <span>${t.doneLabel}</span>
            </label>
          </div>
          <h3>${title}</h3>
          <p class="card-desc">${desc}</p>
        </div>
        <div>
          <div class="card-tags" style="margin-bottom:0.65rem;">
            ${(l.tags || []).map(tg => `<span class="mini-tag" onclick="setTag('${tg}')">#${tg}</span>`).join("")}
          </div>
          <div class="card-actions">
            <div class="btn-group">
              <button class="btn-sm btn-primary" onclick="openDoc('${encodeURIComponent(title)}', '${encodeURIComponent(l.pdf_url || '')}', 'pdf')">${t.btnRead}</button>
              <button class="btn-sm" onclick="openDoc('${encodeURIComponent(title)}', '${encodeURIComponent(l.video_url || '')}', 'video')">▶ ${t.btnVideo}</button>
            </div>
            <button class="btn-sm mono" onclick="askBotForLesson('${encodeURIComponent(l.title_fr)}', '${l.filiere} · ${l.code}')">${t.btnAskBot}</button>
          </div>
        </div>
      </article>`;
  }).join("");

  const filteredBacs = fBacs.filter(b => {
    const text = `${b.title_fr} ${b.title_ar} ${b.system} ${(b.tags || []).join(" ")}`.toLowerCase();
    return (!q || text.includes(q)) && (!activeTag || (b.tags || []).includes(activeTag));
  });

  document.getElementById("bac-count").textContent = filteredBacs.length;
  document.getElementById("bac-list").innerHTML = filteredBacs.map(b => {
    const title = currentLang === "ar" ? b.title_ar : b.title_fr;
    return `
      <div class="bac-row">
        <div class="bac-info">
          <h4>${title}</h4>
          <div class="bac-meta">
            <span style="font-size:0.82rem; color:var(--text-muted);">${b.system}</span>
            ${(b.tags || []).map(tg => `<span class="mini-tag" onclick="setTag('${tg}')">#${tg}</span>`).join("")}
          </div>
        </div>
        <div class="bac-files">
          <button class="btn-sm" onclick="openDoc('Sujet', '${encodeURIComponent(b.sujet_url || '')}', 'pdf')">Sujet</button>
          <button class="btn-sm" onclick="openDoc('Dossier Tech', '${encodeURIComponent(b.dt_url || '')}', 'pdf')">Dossier Tech</button>
          <button class="btn-sm" onclick="openDoc('Dossier Rép', '${encodeURIComponent(b.dr_url || '')}', 'pdf')">Dossier Rép</button>
          <button class="btn-sm btn-primary" onclick="openDoc('Corrigé', '${encodeURIComponent(b.corrige_url || '')}', 'pdf')">Corrigé</button>
        </div>
      </div>`;
  }).join("");

  const doneCount = fLessons.filter(l => completedIds.includes(l.id)).length;
  updateProgress(doneCount, fLessons.length);
}

function updateProgress(done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("progress-text").textContent = `${done} / ${total} (${pct}%)`;
  document.getElementById("progress-fill").style.width = pct + "%";
}

function renderQcm() {
  document.getElementById("qcm-container").innerHTML = QCMS.map((item, idx) => {
    const picked = qcmAnswered[item.id];
    const showExp = picked !== undefined;
    return `
      <div class="qcm-card">
        <div><span class="module-code">Q${idx + 1}</span></div>
        <p style="margin-top:0.4rem; font-weight:500;">${item.q[currentLang]}</p>
        <div class="qcm-options">
          ${item.opts.map((opt, oi) => {
            let cls = "qcm-opt";
            if (showExp) {
              if (oi === item.ans) cls += " correct";
              else if (oi === picked) cls += " wrong";
            }
            return `<button class="${cls}" onclick="answerQcm('${item.id}', ${oi})">${opt}</button>`;
          }).join("")}
        </div>
        <div class="qcm-explain" style="display:${showExp ? "block" : "none"};">${item.explain[currentLang]}</div>
      </div>`;
  }).join("");
  const score = QCMS.filter(x => qcmAnswered[x.id] === x.ans).length;
  document.getElementById("qcm-score").textContent = `Score: ${score} / ${QCMS.length}`;
}
function answerQcm(id, oi) { qcmAnswered[id] = oi; renderQcm(); }

function calcGear() {
  const z1 = parseFloat(document.getElementById("g-z1").value) || 1;
  const z2 = parseFloat(document.getElementById("g-z2").value) || 1;
  const n1 = parseFloat(document.getElementById("g-n1").value) || 0;
  const c1 = parseFloat(document.getElementById("g-c1").value) || 0;
  const eta = 0.95, r = z1 / z2, n2 = n1 * r, w1 = (2 * Math.PI * n1) / 60, p1 = c1 * w1, p2 = p1 * eta, c2 = r > 0 ? (c1 / r) * eta : 0;
  document.getElementById("gear-result").innerHTML = `r = Z₁/Z₂ = ${r.toFixed(4)}<br>N₂ = ${n2.toFixed(1)} tr/min<br>P₁ = ${p1.toFixed(1)} W | P₂ = ${p2.toFixed(1)} W<br>C₂ = ${c2.toFixed(2)} N·m`;
}
function calcRdm() {
  const f = parseFloat(document.getElementById("r-f").value) || 0;
  const s = parseFloat(document.getElementById("r-s").value) || 1;
  const rpe = parseFloat(document.getElementById("r-rpe").value) || 0;
  const sigma = f / s, ok = sigma <= rpe;
  document.getElementById("rdm-result").innerHTML = `σ = N / S = ${sigma.toFixed(2)} MPa<br><span class="${ok ? "status-ok" : "status-bad"}">${ok ? `✓ Vérif
