const DEFAULT_CONTENT = null; // client falls back to built-in defaults

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

function getCookie(request, name) {
  const c = request.headers.get('Cookie') || '';
  const m = c.match(new RegExp('(?:^|; )' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[1]) : null;
}

async function handleAuth(request, env) {
  const url = new URL(request.url);
  if (url.pathname === '/api/auth/login' && request.method === 'POST') {
    let body;
    try { body = await request.json(); } catch { body = {}; }
    const username = (body && body.username) || '';
    const pw = (body && body.password) || '';
    if (!env.ADMIN_PASSWORD || pw !== env.ADMIN_PASSWORD) {
      return json({ ok: false, error: 'invalid credentials' }, 401);
    }
    if (env.ADMIN_USERNAME && username !== env.ADMIN_USERNAME) {
      return json({ ok: false, error: 'invalid credentials' }, 401);
    }
    const token = env.ADMIN_PASSWORD;
    return json({ ok: true }, 200, {
      'Set-Cookie': `admin=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`,
    });
  }
  if (url.pathname === '/api/auth/logout' && request.method === 'POST') {
    return json({ ok: true }, 200, {
      'Set-Cookie': 'admin=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0',
    });
  }
  if (url.pathname === '/api/auth/status') {
    const ok = !!env.ADMIN_PASSWORD && getCookie(request, 'admin') === env.ADMIN_PASSWORD;
    return json({ ok, kv: !!env.CONTENT });
  }
  return null;
}

function isAdmin(request, env) {
  return !!env.ADMIN_PASSWORD && getCookie(request, 'admin') === env.ADMIN_PASSWORD;
}

async function handleContent(request, env) {
  const url = new URL(request.url);
  if (url.pathname !== '/api/content') return null;

  if (request.method === 'GET') {
    if (env.CONTENT) {
      const v = await env.CONTENT.get('content');
      if (v) {
        try { return json({ content: JSON.parse(v) }); } catch {}
      }
    }
    return json({ ok: true, content: null });
  }

  if (request.method === 'PUT') {
    if (!isAdmin(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
    if (!env.CONTENT) return json({ ok: false, error: 'KV not configured' }, 501);
    let body;
    try { body = await request.json(); } catch { return json({ ok: false, error: 'bad json' }, 400); }
    await env.CONTENT.put('content', JSON.stringify(body));
    return json({ ok: true });
  }

  return json({ ok: false, error: 'method not allowed' }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API routes
    const authRes = await handleAuth(request, env);
    if (authRes) return authRes;

    const contentRes = await handleContent(request, env);
    if (contentRes) return contentRes;

    // Static assets
    return env.ASSETS.fetch(request);
  },
};
