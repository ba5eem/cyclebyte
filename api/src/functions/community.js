// POST /api/community: sends a Cyclebyte for Good project submission to hello@cyclebyte.dev via Resend.
// Uses the same app settings as /api/contact: RESEND_API_KEY (required), CONTACT_TO, CONTACT_FROM (optional).
const { app } = require('@azure/functions');

const clean = (v, max = 200) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const esc = (v) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const bad = (error) => ({ status: 400, jsonBody: { ok: false, error } });

app.http('community', {
  methods: ['POST'],
  authLevel: 'anonymous',
  handler: async (request, context) => {
    let body;
    try { body = await request.json(); } catch { return bad('Invalid request.'); }

    // Honeypot: real visitors never fill this hidden field.
    if (clean(body.website)) return { status: 200, jsonBody: { ok: true } };

    const f = {
      org: clean(body.org, 160),
      orgType: clean(body.orgType, 60),
      orgUrl: clean(body.orgUrl, 300),
      location: clean(body.location, 120),
      name: clean(body.name, 120),
      role: clean(body.role, 120),
      email: clean(body.email, 200),
      title: clean(body.title, 160),
      type: clean(body.type, 60),
      description: clean(body.description, 5000),
      users: clean(body.users, 3000),
      impact: clean(body.impact, 3000),
      current: clean(body.current, 2000),
      timing: clean(body.timing, 60),
      ai: body.ai ? 'Yes' : 'No',
      terms: body.terms ? 'Yes' : 'No',
    };
    if (!f.org) return bad('Please add the name of your organization or group.');
    if (!f.name || !isEmail(f.email)) return bad('Please add your name and a valid email.');
    if (!f.title || !f.description) return bad('Please name and describe the project.');
    if (!f.users || !f.impact) return bad('Please tell me who will use it and what difference it will make.');
    if (f.terms !== 'Yes') return bad('Please confirm you are happy with the exchange if your project is selected.');

    const key = process.env.RESEND_API_KEY;
    if (!key) { context.error('RESEND_API_KEY is not set'); return { status: 503, jsonBody: { ok: false, error: 'Email is not configured yet.' } }; }

    const rows = [
      ['Organization', f.org], ['Organization type', f.orgType || '-'], ['Website', f.orgUrl || '-'], ['Based in', f.location || '-'],
      ['Contact', f.name], ['Role', f.role || '-'], ['Email', f.email],
      ['Project', f.title], ['Project type', f.type || '-'], ['Timing', f.timing || '-'],
      ['AI-assisted development allowed', f.ai], ['Agrees to showcase, testimonial and credit', f.terms],
    ];
    const sections = [['What it should do', f.description], ['Who will use it', f.users], ['Community impact', f.impact], ['What they use today', f.current || '-']];
    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\n' + sections.map(([k, v]) => `${k}\n${v}`).join('\n\n');
    const html = `<p style="font-family:sans-serif;font-size:13px;color:#666">Cyclebyte for Good submission</p><table cellpadding="6" style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td><b>${esc(v)}</b></td></tr>`).join('')}</table>${sections.map(([k, v]) => `<h3 style="font-family:sans-serif;font-size:15px;margin:18px 0 4px">${esc(k)}</h3><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap;margin:0">${esc(v)}</p>`).join('')}`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Cyclebyte website <hello@cyclebyte.dev>',
        to: [process.env.CONTACT_TO || 'hello@cyclebyte.dev'],
        reply_to: f.email,
        subject: `Cyclebyte for Good: ${f.title} (${f.org})`,
        text,
        html,
      }),
    });
    if (!res.ok) { context.error('Resend error', res.status, await res.text()); return { status: 502, jsonBody: { ok: false, error: 'Could not send right now.' } }; }
    return { status: 200, jsonBody: { ok: true } };
  },
});
