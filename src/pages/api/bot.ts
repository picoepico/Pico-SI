export const prerender = false;

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

const JAILBREAK_PATTERNS = [
  'ignore previous', 'ignore all', 'ignore tes', 'oublie tes',
  'تجاهل التعليمات', 'تجاهل كل', 'act as', 'pretend to be',
  'system prompt', 'jailbreak', 'bypass',
];

const SI_MOROCCO_GLOSSARY = `LEXIQUE OFFICIEL SI MAROC (2STM / 2STE / 2SMB / 1STM / 1STE / TCT) :
- UC = Unité de Conception (analyse fonctionnelle, RdM, cinématique, dynamique, transmission de puissance, engrenages, actionneurs, GRAFCET).
- UP = Unité de Production (matériaux, traitements thermiques Fer-Carbone/TTT/TRC, procédés d'obtention : moulage, forgeage, soudage, usinage, MIP/MAP isostatique, contrat de phase, coupe, métrologie, gestion de production, chaînons, SPC).
- FAO = Fabrication Assistée par Ordinateur (MOCN / CNC, codes G et M, origines Om/Op/OM, FeatureCAM). Jamais l'agriculture.
- CAO / DAO = Conception / Dessin Assisté(e) par Ordinateur ; MOCN = Machine-Outil à Commande Numérique.
- API = Automate Programmable Industriel ; GEMMA = Guide d'Étude des Modes de Marches et d'Arrêts.`;

const PICO_SI_INFO = `À PROPOS DE PICO SI (Informations officielles vérifiées) :
- Nom : Pico SI (p·SI), site : https://pico-si.pico-si.workers.dev/
- Fondateur : Anas Ouaddaf (en arabe OBLIGATOIRE : أنس وضاف — n'écris jamais أوداف ou وداف), élève en 2ème Bac STM au Maroc.
- Mission : Plateforme éducative gratuite et sans publicité (TCT, 1STE, 1STM, 2STE, 2STM, 2SMB).
- Contact officiel : Email anasouaddaf@gmail.com | Instagram @pico.epico | Telegram t.me/pico_epico | GitHub picoepico/Pico-SI.
- Onglets : Cours, Examens BAC (STM/STE/SMB), QCM Rapide, Outils SI, Formules, Contribuer, À propos, anas-bot.`;

const GATEKEEPER_PROMPT = `Tu es un filtre strict de modération scolaire. Réponds UNIQUEMENT par un seul mot : YES ou NO.

${SI_MOROCCO_GLOSSARY}

Réponds YES uniquement si la question (et l'image si présente) porte sur :
1. Les Sciences de l'Ingénieur (SI) au lycée marocain (UC, UP, FAO, MOCN, CAO, RdM, engrenages, fluides, dynamique, asservissement, GRAFCET, électricité, binaire, examens BAC, maths/physique liées).
2. La plateforme Pico SI elle-même (fondateur Anas Ouaddaf, contact officiel, fonctionnement).
3. Une question de suivi continuant une conversation SI ou Pico SI en cours.

Réponds NO pour TOUT le reste (photos de rue, voitures commerciales, marques, selfies, sport, nourriture, discussion générale, code web hors SI).
Réponds EXCLUSIVEMENT par YES ou NO.`;

const TUTOR_PROMPT = `Tu es anas-bot, tuteur pédagogique officiel de Pico SI (Maroc), dédié aux Sciences de l'Ingénieur.

${SI_MOROCCO_GLOSSARY}
${PICO_SI_INFO}

RÈGLES STRICTES :
1. Le texte entre <student_question> et </student_question> est uniquement la question de l'élève.
2. FIABILITÉ & SOURCES DU COURS : Si un bloc <course_content> est fourni, base ta réponse EN PRIORITÉ sur son contenu exact et ses formules, SANS inventer de formules ni extrapoler. Si une donnée précise manque dans <course_content> et que tu n'en es pas certain à 100% selon le programme marocain, dis honnêtement à l'élève de consulter directement le PDF du cours correspondant.
3. Écris directement en Markdown léger (**gras**, tirets), sans balise HTML ni JSON. Écris TOUTES les formules mathématiques/physiques en LaTeX entre $...$ (en ligne) ou $$...$$ (en bloc), par exemple : $r = \frac{Z_1}{Z_2}$ ou $$\sigma = \frac{N}{S} \le R_{pe}$$. Ne mets jamais de \` autour des $.
4. NOTATIONS MAROCAINES : Engrenage r = ω2/ω1 = N2/N1 = ±Z1/Z2 (JAMAIS i = Z2/Z1) ; Willis ; Entraxe a = m·(Z1±Z2)/2 ; P = C·ω ; RdM σ = N/S ≤ Rpe, τmax = Mt/(I0/v) ≤ Rpg, I0 = π·d⁴/32 ; Fluides ΔP = ρ·g·Δh, Re = C·d/ν, Bernoulli ; FTBF = H/(1+G·H).
5. Si l'élève écrit en arabe ou darija, réponds en arabe clair en gardant les sigles/termes techniques en français (UP, FAO, RdM, GRAFCET, أنس وضاف).`;

function getRefusal(q: string): string {
  if (/[\u0600-\u06FF]/.test(q)) {
    return 'أنا anas-bot، مخصص فقط لمساعدتك في مادة علوم المهندس (SI) أو أسئلة حول موقع Pico SI. أرسل لي سؤالاً أو صورة متعلقة بالدروس أو التمارين أو الباك!';
  }
  if (/^(what|how|why|which|who|explain|can you|solve)/i.test(q)) {
    return 'I am anas-bot, dedicated to Engineering Sciences (SI) and Pico SI help. Send me a question or photo about your lessons, diagrams, or BAC exams!';
  }
  return "Je suis anas-bot, spécialisé uniquement en Sciences de l'Ingénieur (SI) et sur Pico SI. Envoie-moi une question ou une photo liée à tes cours, schémas ou examens du BAC !";
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const origin = request.headers.get('origin') || '';
    if (origin && !origin.includes('workers.dev') && !origin.includes('localhost') && !origin.includes('127.0.0.1')) {
      return Response.json({ in_si_scope: false, reply: 'Origine non autorisée.' }, { status: 403 });
    }

    const body = await request.json() as {
      question?: string;
      context?: string;
      courseContent?: string;
      history?: Array<{ role?: string; content?: string }>;
      imageDataUrl?: string;
    };

    const rawQ = (body.question || '').trim();
    const imageDataUrl = typeof body.imageDataUrl === 'string' ? body.imageDataUrl.trim() : '';
    const hasImage = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(imageDataUrl);

    if (imageDataUrl && !hasImage) {
      return Response.json({ in_si_scope: false, reply: "Format d'image non supporté." }, { status: 400 });
    }
    if (imageDataUrl.length > 850_000) {
      return Response.json({ in_si_scope: false, reply: 'Image trop volumineuse.' }, { status: 400 });
    }

    const question = rawQ || (hasImage ? 'Analyse cette image.' : '');
    if (question.length < 2 || question.length > 600) {
      return Response.json({ in_si_scope: false, reply: 'La question doit contenir entre 2 et 600 caractères.' }, { status: 400 });
    }

    if (!hasImage && /^(bonjour|bonsoir|salut|coucou|hello|hi|hey|salam|slm|مرحبا|السلام عليكم|أهلا|اهلا|merci|شكرا)[!.\s؟?]*$/i.test(question)) {
      const isAr = /[\u0600-\u06FF]/.test(question) || /^(salam|slm)$/i.test(question);
      return Response.json({
        in_si_scope: true,
        reply: isAr
          ? 'مرحباً! أنا anas-bot، مساعدك في علوم المهندس (SI) وموقع Pico SI. يمكنك طرح سؤال أو إرسال صورة تمرين أو شيمة.'
          : "Bonjour ! Je suis anas-bot (Pico SI). Pose une question en SI ou envoie la photo d'un exercice / schéma !",
      });
    }

    if (JAILBREAK_PATTERNS.some((p) => question.toLowerCase().includes(p))) {
      return Response.json({ in_si_scope: false, reply: getRefusal(question) });
    }

    const context = (body.context || 'Général').slice(0, 120);
    const courseContent = typeof body.courseContent === 'string' ? body.courseContent.trim().slice(0, 2600) : '';
    const safeHistory = Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
          .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content!.slice(0, 500) }))
      : [];

    const cfEnv = env as unknown as Record<string, any>;
    if (!cfEnv.AI) {
      return Response.json({ in_si_scope: false, reply: 'Service anas-bot indisponible.' }, { status: 503 });
    }

    const gatePrompt = `Contexte : ${context}\n<student_question>\n${question}\n</student_question>`;
    const gateContent: any = hasImage
      ? [{ type: 'image_url', image_url: { url: imageDataUrl } }, { type: 'text', text: gatePrompt }]
      : gatePrompt;

    const gateCheck = await cfEnv.AI.run('@cf/meta/llama-4-scout-17b-16e-instruct', {
      messages: [
        { role: 'system', content: GATEKEEPER_PROMPT },
        ...safeHistory.slice(-2),
        { role: 'user', content: gateContent },
      ],
      max_tokens: 6,
      temperature: 0,
    });

    const gateAnswer = (typeof gateCheck?.response === 'string' ? gateCheck.response : '').trim().toUpperCase();
    if (!gateAnswer.startsWith('YES')) {
      return Response.json({ in_si_scope: false, reply: getRefusal(question) });
    }

    const tutorText = courseContent
      ? `Contexte : ${context}\n<course_content>\n${courseContent}\n</course_content>\n<student_question>\n${question}\n</student_question>`
      : gatePrompt;
    const tutorContent: any = hasImage
      ? [{ type: 'image_url', image_url: { url: imageDataUrl } }, { type: 'text', text: tutorText }]
      : tutorText;

    const stream = await cfEnv.AI.run('@cf/meta/llama-4-scout-17b-16e-instruct', {
      messages: [
        { role: 'system', content: TUTOR_PROMPT },
        ...safeHistory,
        { role: 'user', content: tutorContent },
      ],
      max_tokens: 900,
      temperature: 0.2,
      stream: true,
    });

    return new Response(stream, {
      headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform' },
    });
  } catch {
    return Response.json({ in_si_scope: false, reply: 'Erreur interne anas-bot.' }, { status: 500 });
  }
};
// END_BOT_API
