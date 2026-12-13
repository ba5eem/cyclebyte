// POST /api/contact: sends the contact form to hello@cyclebyte.dev via Resend.
// App settings (Azure portal → Static Web App → Environment variables):
//   RESEND_API_KEY  required
//   CONTACT_TO      optional, default hello@cyclebyte.dev
//   CONTACT_FROM    optional, default "Cyclebyte website <hello@cyclebyte.dev>" (domain must be verified in Resend)
const { app } = require('@azure/functions');

const clean = (v, max = 200) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const esc = (v) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

app.http('contact', {
  methods: ['POST'],
  authLevel: 'anonymous',
  handler: async (request, context) => {
    let body;
    try { body = await request.json(); } catch { return { status: 400, jsonBody: { ok: false, error: 'Invalid request.' } }; }

    // Honeypot: real visitors never fill this hidden field.
    if (clean(body.website)) return { status: 200, jsonBody: { ok: true } };

    const f = {
      name: clean(body.name, 120),
      email: clean(body.email, 200),
      for: clean(body.for, 60),
      org: clean(body.org, 160),
      needs: (Array.isArray(body.needs) ? body.needs : []).map((n) => clean(n, 60)).filter(Boolean).slice(0, 12),
      design: clean(body.design, 300),
      budget: clean(body.budget, 40),
      timeline: clean(body.timeline, 40),
      ai: body.ai ? 'Yes' : 'No',
      about: clean(body.about, 5000),
    };
    if (!f.name || !isEmail(f.email)) return { status: 400, jsonBody: { ok: false, error: 'Please add your name and a valid email.' } };
    if (!f.about) return { status: 400, jsonBody: { ok: false, error: 'Please add a few words about the project.' } };

    const key = process.env.RESEND_API_KEY;
    if (!key) { context.error('RESEND_API_KEY is not set'); return { status: 503, jsonBody: { ok: false, error: 'Email is not configured yet.' } }; }

    const rows = [['Name', f.name], ['Email', f.email], ['This is for', f.for], ['Company / institution', f.org || '-'], ['Needs', f.needs.join(', ') || '-'], ['Design they like', f.design || '-'], ['Budget', f.budget], ['Timeline', f.timeline], ['AI-assisted development allowed', f.ai]];
    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${f.about || '(no description)'}`;
    const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td><b>${esc(v)}</b></td></tr>`).join('')}</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${esc(f.about || '(no description)')}</p>`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Cyclebyte website <hello@cyclebyte.dev>',
        to: [process.env.CONTACT_TO || 'hello@cyclebyte.dev'],
        reply_to: f.email,
        subject: `New project: ${f.name}${f.org ? ` (${f.org})` : ''}`,
        text,
        html,
      }),
    });
    if (!res.ok) { context.error('Resend error', res.status, await res.text()); return { status: 502, jsonBody: { ok: false, error: 'Could not send right now.' } }; }
    return { status: 200, jsonBody: { ok: true } };
  },
});
