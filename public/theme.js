const THEME_PRESETS = [
  { hex: '#0969da', name: 'Blueprint' },
  { hex: '#059669', name: 'Emerald' },
  { hex: '#4f46e5', name: 'Indigo' },
  { hex: '#d97706', name: 'Amber' },
  { hex: '#dc2626', name: 'Crimson' },
  { hex: '#475569', name: 'Graphite' }
];

const SETTINGS_TXT = {
  fr: {
    settings: 'Paramètres', about: 'À propos',
    colorTitle: 'Couleur du thème', colorSub: 'Choisissez une couleur ou utilisez le sélecteur libre',
    custom: 'Personnalisée', recents: 'Couleurs récentes', clearRecents: 'Effacer',
    fontTitle: 'Taille du texte', fontNormal: 'Normal', fontLarge: 'Grand',
    dataTitle: 'Progression & Favoris', resetBtn: 'Réinitialiser mes données',
    resetConfirm: 'Supprimer toute votre progression et vos favoris ?', resetYes: 'Oui, réinitialiser', cancel: 'Annuler',
    resetDone: 'Données réinitialisées ✓', colorSaved: 'Couleur enregistrée ✓',
    creatorTitle: 'Anas Ouaddaf — Fondateur de Pico SI',
    creatorSub: 'Élève en 2ème Bac Sciences et Technologies Mécaniques (2STM) · Maroc',
    mission1: '<strong>Pico SI</strong> est une plateforme éducative gratuite et sans publicité, créée dans le cadre du partage du savoir pour aider les élèves des filières techniques et scientifiques marocaines (TCT, 1STE, 1STM, 2STE, 2STM, 2SMB).',
    mission2: 'Elle regroupe des cours clairs, les annales du Baccalauréat, des outils de calcul, un formulaire et l’assistant intelligent <strong>anas-bot</strong> dédié aux Sciences de l’Ingénieur.'
  },
  ar: {
    settings: 'الإعدادات', about: 'عن الموقع',
    colorTitle: 'لون المظهر', colorSub: 'اختر لوناً جاهزاً أو استعمل منتقي الألوان الحر',
    custom: 'لون مخصص', recents: 'الألوان الأخيرة', clearRecents: 'مسح',
    fontTitle: 'حجم الخط', fontNormal: 'عادي', fontLarge: 'كبير',
    dataTitle: 'التقدم والمفضلة', resetBtn: 'إعادة ضبط تقدمي',
    resetConfirm: 'هل تريد مسح جميع علامات الإنجاز والمفضلة؟', resetYes: 'نعم، مسح', cancel: 'إلغاء',
    resetDone: 'تمت إعادة الضبط ✓', colorSaved: 'تم حفظ اللون ✓',
    creatorTitle: 'أنس وضاف — مؤسس منصة Pico SI',
    creatorSub: 'تلميذ بالسنة الثانية بكالوريا علوم وتكنولوجيات ميكانيكية (2STM) · المغرب',
    mission1: 'منصة <strong>Pico SI</strong> هي مبادرة تعليمية مجانية 100% وبدون إعلانات، تهدف لنشر العلم ومساعدة تلاميذ الشعب التقنية والعلمية بالمغرب (TCT, 1STE, 1STM, 2STE, 2STM, 2SMB).',
    mission2: 'تجمع المنصة الدروس المنظمة، الامتحانات الوطنية، أدوات الحساب، ملخص القوانين، والمساعد الذكي <strong>anas-bot</strong> المخصص حصرياً لعلوم المهندس.'
  },
  en: {
    settings: 'Settings', about: 'About',
    colorTitle: 'Accent Color', colorSub: 'Pick a preset or choose any custom color',
    custom: 'Custom', recents: 'Recent colors', clearRecents: 'Clear',
    fontTitle: 'Text Size', fontNormal: 'Normal', fontLarge: 'Large',
    dataTitle: 'Progress & Favorites', resetBtn: 'Reset my local data',
    resetConfirm: 'Clear all completed items and favorites?', resetYes: 'Yes, reset', cancel: 'Cancel',
    resetDone: 'Data cleared ✓', colorSaved: 'Color saved ✓',
    creatorTitle: 'Anas Ouaddaf — Founder of Pico SI',
    creatorSub: '2nd Year Bac Mechanical Sciences & Technologies (2STM) Student · Morocco',
    mission1: '<strong>Pico SI</strong> is a free, ad-free educational platform built to share engineering knowledge openly with Moroccan technical & science high school students (TCT, 1STE, 1STM, 2STE, 2STM, 2SMB).',
    mission2: 'It brings together structured lessons, national BAC exams, offline tools, a formula reference, and <strong>anas-bot</strong> strictly scoped to Engineering Sciences.'
  }
};

const ico = (name, size = 15) => (window.picoIcon ? window.picoIcon(name, size) : '');

function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec((hex || '').trim());
  if (!m) return { r: 9, g: 105, b: 218 };
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function relLuminance(r, g, b) {
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

let currentAccentHex = localStorage.getItem('pico_si_accent') || '#0969da';
let recentColors = JSON.parse(localStorage.getItem('pico_si_recent_colors') || '[]');
let settingsTab = 'settings';

function applyAccentColor(hex, saveRecent) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || '')) hex = '#0969da';
  hex = hex.toLowerCase();
  currentAccentHex = hex;
  localStorage.setItem('pico_si_accent', hex);

  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  const btnL = isDark ? Math.max(l, 52) : l;
  const accentVal = isDark && l < 52 ? `hsl(${h}, ${s}%, ${btnL}%)` : hex;
  const fgLum = isDark && l < 52 ? 0.45 : relLuminance(r, g, b);
  const fgColor = fgLum > 0.42 ? '#0f172a' : '#ffffff';
  const textColor = isDark ? `hsl(${h}, ${Math.min(s, 90)}%, ${Math.max(l, 68)}%)` : `hsl(${h}, ${Math.min(s, 95)}%, ${Math.min(l, 38)}%)`;
  const softColor = `rgba(${r}, ${g}, ${b}, ${isDark ? 0.18 : 0.12})`;

  const root = document.documentElement.style;
  root.setProperty('--accent', accentVal);
  root.setProperty('--accent-fg', fgColor);
  root.setProperty('--accent-soft', softColor);
  root.setProperty('--accent-text', textColor);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', hex);

  if (saveRecent) {
    const isPreset = THEME_PRESETS.some(p => p.hex === hex);
    if (!isPreset) {
      recentColors = [hex, ...recentColors.filter(c => c !== hex)].slice(0, 6);
      localStorage.setItem('pico_si_recent_colors', JSON.stringify(recentColors));
    }
    const lang = document.documentElement.lang || 'fr';
    showToast((SETTINGS_TXT[lang] || SETTINGS_TXT.fr).colorSaved);
    if (document.getElementById('settings-modal-root')) renderSettingsModal();
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pico_si_theme', theme);
  const icon = document.getElementById('theme-icon');
  if (icon) icon.innerHTML = window.picoIcon ? window.picoIcon(theme === 'dark' ? 'sun' : 'moon', 15) : (theme === 'dark' ? '☀' : '☾');
  applyAccentColor(currentAccentHex, false);
}

function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
}

function applyFontSize(size) {
  const s = size === 'large' ? 'large' : 'normal';
  document.documentElement.setAttribute('data-font', s);
  localStorage.setItem('pico_si_font', s);
  if (document.getElementById('settings-modal-root')) renderSettingsModal();
}

function clearRecentColors() {
  recentColors = [];
  localStorage.removeItem('pico_si_recent_colors');
  renderSettingsModal();
}

function openSettings(tab) {
  settingsTab = tab === 'about' ? 'about' : 'settings';
  renderSettingsModal();
  document.getElementById('modal-backdrop').classList.add('open');
}

function renderSettingsModal() {
  const lang = document.documentElement.lang || 'fr';
  const tx = SETTINGS_TXT[lang] || SETTINGS_TXT.fr;
  const curFont = localStorage.getItem('pico_si_font') || 'normal';
  document.getElementById('modal-title').textContent = `Pico SI · ${settingsTab === 'about' ? tx.about : tx.settings}`;

  const tabsHtml = `
    <div id="settings-modal-root" class="settings-tabs">
      <button type="button" class="btn-sm ${settingsTab === 'settings' ? 'btn-primary' : ''}" onclick="openSettings('settings')">${ico('settings', 14)} ${tx.settings}</button>
      <button type="button" class="btn-sm ${settingsTab === 'about' ? 'btn-primary' : ''}" onclick="openSettings('about')">${ico('info', 14)} ${tx.about}</button>
    </div>`;

  if (settingsTab === 'about') {
    document.getElementById('modal-body').innerHTML = tabsHtml + `
      <div class="about-profile">
        <div class="avatar-box">A·SI</div>
        <div>
          <h3 style="font-size:1rem;">${tx.creatorTitle}</h3>
          <p class="tool-sub" style="margin:0;">${tx.creatorSub}</p>
        </div>
      </div>
      <p style="font-size:0.9rem; margin-bottom:0.75rem;">${tx.mission1}</p>
      <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:1rem;">${tx.mission2}</p>
      <div class="social-list">
        <a href="mailto:anasouaddaf@gmail.com" class="social-item"><span>Email</span><span class="mono" style="color:var(--accent-text);">anasouaddaf@gmail.com</span></a>
        <a href="https://instagram.com/pico.epico" target="_blank" rel="noopener" class="social-item"><span>Instagram</span><span class="mono" style="color:var(--accent-text);">@pico.epico</span></a>
        <a href="https://t.me/pico_epico" target="_blank" rel="noopener" class="social-item"><span>Telegram</span><span class="mono" style="color:var(--accent-text);">t.me/pico_epico</span></a>
        <a href="https://github.com/picoepico/Pico-SI" target="_blank" rel="noopener" class="social-item"><span>GitHub</span><span class="mono" style="color:var(--accent-text);">picoepico/Pico-SI</span></a>
      </div>`;
    return;
  }

  const checkMark = ico('check', 14) || '✓';
  const presetsHtml = THEME_PRESETS.map(p =>
    `<button type="button" class="swatch ${currentAccentHex === p.hex ? 'active' : ''}" style="background:${p.hex};" onclick="applyAccentColor('${p.hex}', true)" title="${p.name}" aria-label="${p.name}">${currentAccentHex === p.hex ? checkMark : ''}</button>`
  ).join('');

  const recentsHtml = recentColors.length ? `
    <div style="margin-top:0.65rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.78rem; color:var(--text-muted); margin-bottom:0.35rem;">
        <span>${tx.recents}</span>
        <button type="button" class="btn-sm" style="padding:0.12rem 0.45rem;font-size:0.72rem;" onclick="clearRecentColors()">${tx.clearRecents}</button>
      </div>
      <div class="swatch-row">
        ${recentColors.map(c => `<button type="button" class="swatch ${currentAccentHex === c ? 'active' : ''}" style="background:${c};" onclick="applyAccentColor('${c}', true)" title="${c}">${currentAccentHex === c ? checkMark : ''}</button>`).join('')}
      </div>
    </div>` : '';

  document.getElementById('modal-body').innerHTML = tabsHtml + `
    <div class="settings-block">
      <div class="settings-label">${tx.colorTitle}</div>
      <p class="tool-sub" style="margin-bottom:0.6rem;">${tx.colorSub}</p>
      <div class="swatch-row">
        ${presetsHtml}
        <label class="color-pick-btn" title="${tx.custom}">
          <span>+ ${tx.custom}</span>
          <input type="color" value="${currentAccentHex}" oninput="applyAccentColor(this.value, false)" onchange="applyAccentColor(this.value, true)" />
        </label>
      </div>
      ${recentsHtml}
    </div>
    <div class="settings-block">
      <div class="settings-label">${tx.fontTitle}</div>
      <div style="display:flex; gap:0.5rem; margin-top:0.4rem;">
        <button type="button" class="btn-sm ${curFont === 'normal' ? 'btn-primary' : ''}" onclick="applyFontSize('normal')">A · ${tx.fontNormal}</button>
        <button type="button" class="btn-sm ${curFont === 'large' ? 'btn-primary' : ''}" onclick="applyFontSize('large')">A+ · ${tx.fontLarge}</button>
      </div>
    </div>
    <div class="settings-block" style="border-bottom:none; padding-bottom:0;">
      <div class="settings-label">${tx.dataTitle}</div>
      <div id="settings-reset-area" style="margin-top:0.4rem;">
        <button type="button" class="btn-sm" onclick="askResetLocalData()">${tx.resetBtn}</button>
      </div>
    </div>`;
}

function askResetLocalData() {
  const lang = document.documentElement.lang || 'fr';
  const tx = SETTINGS_TXT[lang] || SETTINGS_TXT.fr;
  const el = document.getElementById('settings-reset-area');
  if (!el) return;
  el.innerHTML = `<span style="font-size:0.82rem; display:block; margin-bottom:0.45rem;">${tx.resetConfirm}</span><div style="display:flex; gap:0.4rem;"><button type="button" class="btn-sm btn-danger" onclick="doResetLocalData()">${tx.resetYes}</button><button type="button" class="btn-sm" onclick="renderSettingsModal()">${tx.cancel}</button></div>`;
}

function doResetLocalData() {
  localStorage.removeItem('pico_si_done');
  localStorage.removeItem('pico_si_bac_done');
  localStorage.removeItem('pico_si_fav_lessons');
  localStorage.removeItem('pico_si_fav_bacs');
  const lang = document.documentElement.lang || 'fr';
  showToast((SETTINGS_TXT[lang] || SETTINGS_TXT.fr).resetDone);
  setTimeout(() => location.reload(), 500);
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('pico-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2000);
}

window.addEventListener('scroll', () => {
  const btn = document.getElementById('scroll-top-btn');
  if (btn) btn.classList.toggle('hidden', window.scrollY < 340);
}, { passive: true });

applyTheme(localStorage.getItem('pico_si_theme') || 'light');
applyFontSize(localStorage.getItem('pico_si_font') || 'normal');
// END_THEME_JS
