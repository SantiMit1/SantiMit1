import type { APIRoute } from 'astro';
import { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } from 'astro:env/server';

export const prerender = false;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

const readString = (value: FormDataEntryValue | null): string =>
  typeof value === 'string' ? value.trim() : '';

function ok(request: Request): Response {
  const accept = request.headers.get('accept') ?? '';
  if (!accept.includes('application/json')) {
    return new Response(null, {
      status: 303,
      headers: { location: '/#contact' },
    });
  }
  return json({ ok: true });
}

export const POST: APIRoute = async ({ request }) => {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.error('[contact] missing Telegram env vars');
    return json({ ok: false, error: 'server_error' }, 500);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return json({ ok: false, error: 'invalid' }, 400);
  }

  const name = readString(formData.get('name'));
  const email = readString(formData.get('email'));
  const message = readString(formData.get('message'));
  const website = readString(formData.get('website'));

  if (website) {
    return ok(request);
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    name.length < 1 ||
    name.length > 80 ||
    email.length < 3 ||
    email.length > 200 ||
    !emailValid ||
    message.length < 1 ||
    message.length > 2000
  ) {
    return json({ ok: false, error: 'invalid' }, 400);
  }

  const text = `📬 Nuevo mensaje del portfolio

Nombre: ${name}
Email: ${email}

${message}`;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text,
          disable_web_page_preview: true,
        }),
      },
    );

    if (!response.ok) {
      const body = await response.text();
      console.error('[contact] telegram error', response.status, body.slice(0, 300));
      return json({ ok: false, error: 'telegram_error' }, 502);
    }
  } catch {
    console.error('[contact] telegram error', 'request failed');
    return json({ ok: false, error: 'telegram_error' }, 502);
  }

  return ok(request);
};
