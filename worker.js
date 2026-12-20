export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (url.pathname !== "/api/key" || request.method !== "POST")
      return json({ error: "Not found" }, 404, cors);

    try {
      const { token } = await request.json();
      if (!token) return json({ error: "CAPTCHA token tidak ditemukan." }, 400, cors);

      const form = new FormData();
      form.append("secret", env.TURNSTILE_SECRET);
      form.append("response", token);
      const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST", body: form
      });
      const result = await verify.json();
      if (!result.success) return json({ error: "CAPTCHA tidak valid. Coba lagi." }, 403, cors);

      const key = "SHD-" + crypto.randomUUID().replaceAll("-", "").toUpperCase();
      const expiresInHours = 24;
      const record = { createdAt: Date.now(), expiresAt: Date.now() + expiresInHours * 3600000 };
      await env.SHADOW_KEYS.put(key, JSON.stringify(record), { expirationTtl: expiresInHours * 3600 });
      return json({ key, expiresInHours }, 200, cors);
    } catch (e) {
      return json({ error: "Server sedang bermasalah." }, 500, cors);
    }
  }
};

function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...headers }
  });
}