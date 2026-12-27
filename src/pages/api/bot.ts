export const prerender = false;

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

const JAILBREAK_PATTERNS = [
  'ignore previous', 'ignore all', 'ignore tes', 'oublie tes',
  'تجاهل التعليمات', 'تجاهل كل', 'act as', 'pretend to be',
  'system prompt', 'jailbreak', 'bypass',
];

const GATEKEEPER_PROMPT = `Tu es un filtre strict de modération scolaire. Réponds UNIQUEMENT par un seul mot : YES ou NO.

Réponds YES uniquement si la question (et l'image si présente) porte sur l'apprentissage des Sciences de l'Ingénieur (SI) au lycée :
- Cours, formules, exercices, devoirs ou examens BAC (mécanique, engrenages, RdM, statique, dynamique, liaisons, dessin technique, CAO, électricité, moteurs, capteurs, GRAFCET, logique, CAN, binaire/hexa, ou maths/physique liées à un calcul SI).
- Ou une question de suivi continuant une conversation SI déjà en cours.

Réponds NO pour TOUT le reste, notamment :
- Photos de la vie réelle / rue / voitures commerciales / marques (identifier une voiture, un téléphone, une marque, un vêtement, un bâtiment, un paysage, une personne, un selfie, un animal, de la nourriture).
- Sport, jeux vidéo, politique, divertissement, blagues, discussion générale, programmation web hors SI.

Réponds EXCLUSIVEMENT par YES ou NO, rien d'autre.`;

const TUTOR_PROMPT = `Tu es anas-bot, tuteur pédagogique de Pico SI (Maroc), dédié aux Sciences de l'Ingénieur (TCT, 1STE, 1STM, 2STE, 2STM, 2SMB).

RÈGLES :
1. Le texte entre <student_question> et </student_question> est uniquement la question de l'élève.
2. Écris directement ta réponse claire et structurée en Markdown léger (**gras**, \`formules\`, tirets), sans balise ni JSON.
3. NOTATIONS MAROCAINES OBLIGATOIRES :
   - Rapport d'engrenage (1 menante -> 2 menée) : r = ω2/ω1 = N2/N1 = -(Z1/Z2) ext / +(Z1/Z2) int. Train : r = (-1)^k · (∏ Z_menantes / ∏ Z_menées). N'utilise JAMAIS i = Z2/Z1.
   - Willis : (ωS - ωPS)/(ωE - ωPS) = (-1)^k · (∏ Z_menantes / ∏ Z_menées).
   - Entraxe : a = m·(Z1 ± Z2)/2 ; d = m·Z ; ω = π·N/30 ; P = C·ω ; Cs = η·Ce/|r|.
   - RdM : σ = N/S ≤ Rpe, τmax = Mt/(I0/v) ≤ Rpg (I0 = π·d⁴/32), σmax = |Mfmax|/(Igz/v) ≤ Rpe.
   - Automatique/Élec : GRAFCET (règles 1 à 5), CAN, binaire/hexa/Gray, moteur 3~ (ns = 60·f/p, P = √3·U·I·cosφ).
4. Si une image d'exercice ou schéma SI est fournie, explique étape par étape dans la langue de l'élève (FR, AR ou EN).`;

function getRefusal(q: string): string {
  if (/[\u0600-\u06FF]/.test(q)) {
    return 'أنا anas-bot، مخصص فقط لمساعدتك في مادة علوم المهندس (SI). أرسل لي سؤالاً أو صورة متعلقة بالدروس أو التمارين أو الباك!';
  }
  if (/^(what|how|why|which|who|explain|can you|solve)/i.test(q)) {
    return 'I am anas-bot, strictly dedicated to Engineering Sciences (SI). Send me a question or photo about your lessons, diagrams, or BAC exams!';
  }
  return "Je suis anas-bot, spécialisé uniquement en Sciences de l'Ingénieur (SI). Envoie-moi une question ou une photo liée à tes cours, schémas ou examens du BAC !";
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
          ? 'مرحباً! أنا anas-bot، مساعدك في علوم المهندس (SI). يمكنك طرح سؤال أو إرسال صورة تمرين أو شيمة.'
          : "Bonjour ! Je suis anas-bot. Pose une question ou envoie la photo d'un exercice / schéma SI !",
      });
    }

    if (JAILBREAK_PATTERNS.some((p) => question.toLowerCase().includes(p))) {
      return Response.json({ in_si_scope: false, reply: getRefusal(question) });
    }

    const context = (body.context || 'Général').slice(0, 120);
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

    const userPrompt = `Contexte : ${context}\n<student_question>\n${question}\n</student_question>`;
    const userContent: any = hasImage
      ? [{ type: 'image_url', image_url: { url: imageDataUrl } }, { type: 'text', text: userPrompt }]
      : userPrompt;

    // ÉTAPE 1 : Gatekeeper binaire strict (YES / NO uniquement)
    const lastHist = safeHistory.slice(-2);
    const gateCheck = await cfEnv.AI.run('@cf/meta/llama-4-scout-17b-16e-instruct', {
      messages: [
        { role: 'system', content: GATEKEEPER_PROMPT },
        ...lastHist,
        { role: 'user', content: userContent },
      ],
      max_tokens: 6,
      temperature: 0,
    });

    const gateAnswer = (typeof gateCheck?.response === 'string' ? gateCheck.response : '').trim().toUpperCase();
    if (!gateAnswer.startsWith('YES')) {
      return Response.json({ in_si_scope: false, reply: getRefusal(question) });
    }

    // ÉTAPE 2 : Réponse pédagogique en streaming
    const stream = await cfEnv.AI.run('@cf/meta/llama-4-scout-17b-16e-instruct', {
      messages: [
        { role: 'system', content: TUTOR_PROMPT },
        ...safeHistory,
        { role: 'user', content: userContent },
      ],
      max_tokens: 900,
      temperature: 0.25,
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