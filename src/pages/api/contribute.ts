export const prerender = false;

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json() as {
      name?: string;
      filiere?: string;
      type?: string;
      link?: string;
      note?: string;
      turnstileToken?: string;
    };

    const name = (body.name || 'Anonyme / فاعل خير').slice(0, 80);
    const filiere = (body.filiere || '2STM').slice(0, 12);
    const type = (body.type || 'Contribution').slice(0, 50);
    const link = (body.link || '').trim();
    const note = (body.note || '-').slice(0, 1000);
    const token = body.turnstileToken || '';

    if (!/^https?:\/\/.+/i.test(link)) {
      return Response.json({ ok: false, error: 'Lien invalide (http/https requis).' }, { status: 400 });
    }

    // 1. Vérification Cloudflare Turnstile
    const cfEnv = env as unknown as Record<string, any>;
    if (cfEnv.TURNSTILE_SECRET) {
      if (!token) {
        return Response.json({ ok: false, error: 'Vérification anti-spam requise.' }, { status: 400 });
      }
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: cfEnv.TURNSTILE_SECRET,
          response: token,
        }),
      });
      const verifyData = await verifyRes.json() as { success?: boolean };
      if (!verifyData.success) {
        return Response.json({ ok: false, error: 'Échec vérification Turnstile.' }, { status: 403 });
      }
    }

    // 2. Création d'une Issue dans GitHub
    if (!cfEnv.GITHUB_TOKEN || !cfEnv.GITHUB_OWNER) {
      return Response.json({ ok: false, error: 'Configuration GitHub manquante.' }, { status: 500 });
    }

    const repo = cfEnv.GITHUB_REPO || 'pico-si';
    const ghRes = await fetch(`https://api.github.com/repos/${cfEnv.GITHUB_OWNER}/${repo}/issues`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfEnv.GITHUB_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'Pico-SI-Worker',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: `[Contribution][${filiere}] ${type}`,
        labels: ['contribution'],
        body: `### Nouvelle contribution reçue via Pico SI\n\n- **Auteur :** ${name}\n- **Filière :** ${filiere}\n- **Type :** ${type}\n- **Lien :** ${link}\n\n**Note :**\n${note}`,
      }),
    });

    if (!ghRes.ok) {
      return Response.json({ ok: false, error: 'Erreur lors de l’envoi vers GitHub.' }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: 'Requête invalide.' }, { status: 400 });
  }
};
