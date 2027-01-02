let botHistory = [];
let pendingImageDataUrl = '';
let activeLessonId = null;

function formatBotHtml(raw) {
  const cleaned = raw.replace(/`(\$\$?[\s\S]*?\$\$?)`/g, '$1');
  const mathTokens = [];
  const withHolders = cleaned.replace(/(\$\$[\s\S]+?\$\$|\$[^\n$]+?\$)/g, (m) => {
    const idx = mathTokens.length;
    mathTokens.push(m);
    return `@@MATH_${idx}@@`;
  });
  const safe = withHolders.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let html = safe
    .replace(/`([^`\n]+)`/g, '<code class="bot-code">$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  return html.replace(/@@MATH_(\d+)@@/g, (_, i) => {
    const m = mathTokens[Number(i)] || '';
    return m.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  });
}

function renderBotMath(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
  } catch {}
}

function buildCourseContext(query) {
  const lessons = typeof LESSONS !== 'undefined' ? LESSONS : [];
  const formulas = typeof FORMULAS !== 'undefined' ? FORMULAS : [];
  const chunks = [];

  if (activeLessonId) {
    const l = lessons.find(x => x.id === activeLessonId);
    if (l) {
      chunks.push(`Cours actif [${l.filiere} · ${l.code}] : ${l.title_fr}\nRésumé : ${l.desc_fr}` + (l.body ? `\nContenu : ${l.body}` : ''));
    }
  }

  const words = (query || '').toLowerCase().split(/[^a-z0-9\u0600-\u06FF]+/).filter(w => w.length >= 3);
  if (words.length) {
    const scored = lessons
      .filter(l => l.id !== activeLessonId)
      .map(l => {
        const hay = `${l.code} ${l.title_fr} ${l.desc_fr} ${(l.tags || []).join(' ')} ${l.body || ''}`.toLowerCase();
        const score = words.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0);
        return { l, score };
      })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    scored.forEach(({ l }) => {
      chunks.push(`Cours [${l.filiere} · ${l.code}] : ${l.title_fr}\nRésumé : ${l.desc_fr}` + (l.body ? `\nContenu : ${l.body}` : ''));
    });

    const fMatches = [];
    formulas.forEach(sec => {
      sec.items.forEach(it => {
        const hay = `${sec.title.fr} ${it.label.fr} ${it.eq} ${it.note}`.toLowerCase();
        if (words.some(w => hay.includes(w))) fMatches.push(`- ${it.label.fr} : ${it.eq}`);
      });
    });
    if (fMatches.length) chunks.push(`Formules du site :\n${fMatches.slice(0, 6).join('\n')}`);
  }
  return chunks.join('\n\n').slice(0, 2500);
}

function toggleBotExpand() {
  const drawer = document.getElementById('bot-drawer');
  const btn = document.getElementById('bot-expand-btn');
  const isExp = drawer.classList.toggle('expanded');
  if (btn) btn.innerHTML = window.picoIcon ? window.picoIcon(isExp ? 'shrink' : 'expand', 14) : (isExp ? '⤡' : '⤢');
}

function toggleBot(forceOpen) {
  const drawer = document.getElementById('bot-drawer');
  if (forceOpen === true) drawer.classList.add('open');
  else drawer.classList.toggle('open');
  if (drawer.classList.contains('open') && document.getElementById('bot-messages').children.length === 0) {
    const lang = document.documentElement.lang || 'fr';
    appendBotBubble('bot', lang === 'ar'
      ? 'مرحباً! أنا anas-bot، مساعدك السريع في علوم المهندس (SI). يمكنك طرح سؤال أو إرسال صورة تمرين .'
      : "Bonjour ! Je suis anas-bot (SI). Pose une question ou envoie la photo d'un exercice .");
  }
}

function clearBotChat() {
  const box = document.getElementById('bot-messages');
  const bar = document.getElementById('bot-confirm');
  if (!bar) return;
  if (!botHistory.length && (!box || box.children.length <= 1)) return;
  const lang = document.documentElement.lang || 'fr';
  const txt = lang === 'ar' ? 'مسح هذه المحادثة؟' : lang === 'en' ? 'Clear this chat?' : 'Effacer cette discussion ?';
  const yes = lang === 'ar' ? 'نعم' : lang === 'en' ? 'Clear' : 'Oui';
  const no = lang === 'ar' ? 'إلغاء' : lang === 'en' ? 'Cancel' : 'Annuler';
  bar.innerHTML = `<span>${txt}</span><div style="display:flex;gap:0.35rem;"><button type="button" class="btn-sm btn-danger" onclick="confirmClearBotChat()">${yes}</button><button type="button" class="btn-sm" onclick="cancelClearBotChat()">${no}</button></div>`;
  bar.classList.remove('hidden');
}

function confirmClearBotChat() {
  botHistory = [];
  activeLessonId = null;
  clearBotImage();
  cancelClearBotChat();
  const box = document.getElementById('bot-messages');
  if (box) box.innerHTML = '';
  toggleBot(true);
}

function cancelClearBotChat() {
  const bar = document.getElementById('bot-confirm');
  if (bar) bar.classList.add('hidden');
}

function askBotForLesson(id) {
  const l = (typeof LESSONS !== 'undefined' ? LESSONS : []).find(x => x.id === id);
  if (!l) return;
  activeLessonId = id;
  document.getElementById('bot-context-label').textContent = `Contexte: ${l.filiere} · ${l.code}`;
  toggleBot(true);
  appendBotBubble('bot', `Chapitre sélectionné : **${l.title_fr}**. Que veux-tu comprendre ?`);
}

function appendBotBubble(type, text, imgUrl) {
  const box = document.getElementById('bot-messages');
  const div = document.createElement('div');
  div.className = 'msg ' + (type === 'user' ? 'msg-user' : type === 'blocked' ? 'msg-blocked' : 'msg-bot');
  if (imgUrl) {
    const img = document.createElement('img');
    img.src = imgUrl;
    img.className = 'bot-msg-img';
    div.appendChild(img);
  }
  const span = document.createElement('div');
  span.setAttribute('dir', 'auto');
  span.innerHTML = formatBotHtml(text);
  div.appendChild(span);
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return { div, span };
}

function handleBotImage(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1024;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      pendingImageDataUrl = canvas.toDataURL('image/jpeg', 0.82);
      const prev = document.getElementById('bot-img-preview');
      const thumb = document.getElementById('bot-img-thumb');
      if (thumb) thumb.src = pendingImageDataUrl;
      if (prev) prev.classList.remove('hidden');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function clearBotImage() {
  pendingImageDataUrl = '';
  const inp = document.getElementById('bot-img-input');
  if (inp) inp.value = '';
  const prev = document.getElementById('bot-img-preview');
  if (prev) prev.classList.add('hidden');
}

function sendQuick(text) {
  document.getElementById('bot-input').value = text;
  sendBotMsg(new Event('submit'));
}

function renderStreamOutput(bubble, rawText) {
  const box = document.getElementById('bot-messages');
  if (rawText.length < 11 && rawText.startsWith('[')) return;
  const isBlocked = /^\[HORS_SI\]/i.test(rawText);
  bubble.div.className = 'msg ' + (isBlocked ? 'msg-blocked' : 'msg-bot');
  const clean = rawText.replace(/^\[(SI|HORS_SI)\]\s*/i, '');
  bubble.span.innerHTML = formatBotHtml(clean || '...');
  box.scrollTop = box.scrollHeight;
  return { isBlocked, clean };
}

async function sendBotMsg(e) {
  e.preventDefault();
  const input = document.getElementById('bot-input');
  const btn = document.getElementById('bot-send-btn');
  const q = input.value.trim();
  const imgToSend = pendingImageDataUrl;
  if (!q && !imgToSend) return;

  input.value = '';
  clearBotImage();
  appendBotBubble('user', q || ' Exercice / Schéma', imgToSend);
  btn.disabled = true;

  const ctxText = document.getElementById('bot-context-label')?.textContent?.replace('Contexte:', '').trim() || 'Général';
  const courseContent = buildCourseContext(q);
  const bubble = appendBotBubble('bot', '...');

  try {
    const res = await fetch('/api/bot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: q,
        context: ctxText,
        courseContent,
        history: botHistory.slice(-6),
        imageDataUrl: imgToSend,
      }),
    });

    const ct = res.headers.get('content-type') || '';
    if (ct.includes('text/event-stream') && res.body) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let sseBuf = '';
      let fullRaw = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        sseBuf += decoder.decode(value, { stream: true });
        const lines = sseBuf.split('\n');
        sseBuf = lines.pop() || '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const payload = trimmed.slice(5).trim();
          if (payload === '[DONE]') continue;
          try {
            const chunk = JSON.parse(payload);
            if (typeof chunk.response === 'string') {
              fullRaw += chunk.response;
              renderStreamOutput(bubble, fullRaw);
            }
          } catch {}
        }
      }
      const finalState = renderStreamOutput(bubble, fullRaw) || { isBlocked: false, clean: fullRaw };
      renderBotMath(bubble.span);
      if (!finalState.isBlocked && finalState.clean) {
        botHistory.push({ role: 'user', content: q || '[Image SI]' });
        botHistory.push({ role: 'assistant', content: finalState.clean });
      }
    } else {
      const data = await res.json();
      bubble.div.className = 'msg ' + (data.in_si_scope === false ? 'msg-blocked' : 'msg-bot');
      bubble.span.innerHTML = formatBotHtml(data.reply || 'Aucune réponse reçue.');
      renderBotMath(bubble.span);
      if (data.in_si_scope !== false && data.reply) {
        botHistory.push({ role: 'user', content: q || '[Image SI]' });
        botHistory.push({ role: 'assistant', content: data.reply });
      }
    }
  } catch {
    bubble.div.className = 'msg msg-blocked';
    bubble.span.textContent = 'Erreur de connexion avec anas-bot.';
  } finally {
    btn.disabled = false;
  }
}
// END_BOT_JS
