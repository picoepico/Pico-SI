export const prerender = false;

import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const GET: APIRoute = async () => {
  const cfEnv = env as unknown as Record<string, any>;
  return Response.json({
    turnstileSiteKey: cfEnv.TURNSTILE_SITE_KEY || '',
  });
};
