// Facebook Conversions API bridge.
// Requer FB_CAPI_ACCESS_TOKEN no env (Vercel → Project → Settings → Environment Variables).
// Opcional: FB_CAPI_TEST_EVENT_CODE pra testar no Events Manager → Test Events.

const crypto = require('crypto');

const PIXEL_ID = process.env.FB_PIXEL_ID || '4769903753256295';
const ACCESS_TOKEN = process.env.FB_CAPI_ACCESS_TOKEN;
const TEST_EVENT_CODE = process.env.FB_CAPI_TEST_EVENT_CODE;
const GRAPH_VERSION = 'v18.0';

function sha256(v) {
  if (v == null) return undefined;
  return crypto.createHash('sha256').update(String(v).trim().toLowerCase()).digest('hex');
}

function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (fwd) return String(fwd).split(',')[0].trim();
  return req.socket && req.socket.remoteAddress;
}

async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  return await new Promise((resolve, reject) => {
    let d = '';
    req.on('data', c => { d += c; if (d.length > 1e6) { req.destroy(); reject(new Error('payload too big')); } });
    req.on('end', () => { try { resolve(d ? JSON.parse(d) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.statusCode = 405; return res.end('Method Not Allowed'); }
  if (!ACCESS_TOKEN) { res.statusCode = 500; return res.end(JSON.stringify({ error: 'FB_CAPI_ACCESS_TOKEN missing' })); }

  let body;
  try { body = await readJson(req); } catch (e) { res.statusCode = 400; return res.end(JSON.stringify({ error: 'bad json' })); }

  const u = body.user_data || {};
  const userData = {
    em: u.email ? [sha256(u.email)] : undefined,
    ph: u.phone ? [sha256(u.phone)] : undefined,
    fn: u.first_name ? [sha256(u.first_name)] : undefined,
    ln: u.last_name ? [sha256(u.last_name)] : undefined,
    external_id: u.external_id ? [sha256(u.external_id)] : undefined,
    fbp: u.fbp,
    fbc: u.fbc,
    client_ip_address: clientIp(req),
    client_user_agent: u.client_user_agent || req.headers['user-agent']
  };
  Object.keys(userData).forEach(k => userData[k] === undefined && delete userData[k]);

  const event = {
    event_name: body.event_name || 'PageView',
    event_time: Math.floor(Date.now() / 1000),
    event_id: body.event_id,
    event_source_url: body.event_source_url,
    action_source: 'website',
    user_data: userData,
    custom_data: body.custom_data || {}
  };

  const payload = { data: [event] };
  if (TEST_EVENT_CODE) payload.test_event_code = TEST_EVENT_CODE;

  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(ACCESS_TOKEN)}`;
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const text = await r.text();
    res.statusCode = r.status;
    res.setHeader('Content-Type', 'application/json');
    res.end(text);
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ error: 'upstream', message: e.message }));
  }
};
