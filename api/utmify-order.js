// UTMify Orders API bridge.
// Requer UTMIFY_API_TOKEN no env (Vercel → Project → Settings → Environment Variables).
// Docs: https://docs.utmify.com.br/orders

const UTMIFY_API_TOKEN = process.env.UTMIFY_API_TOKEN;
const UTMIFY_URL = 'https://api.utmify.com.br/api-credentials/orders';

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

function fmtDate(d) {
  // UTMify expects "YYYY-MM-DD HH:mm:ss" in UTC
  const pad = n => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.statusCode = 405; return res.end('Method Not Allowed'); }
  if (!UTMIFY_API_TOKEN) { res.statusCode = 500; return res.end(JSON.stringify({ error: 'UTMIFY_API_TOKEN missing' })); }

  let body;
  try { body = await readJson(req); } catch (e) { res.statusCode = 400; return res.end(JSON.stringify({ error: 'bad json' })); }

  const now = new Date();
  const status = body.status || 'paid';
  const amountCents = Number(body.amountCents || 0);
  const trk = body.trackingParameters || {};

  const payload = {
    orderId: String(body.orderId || ('ORD-' + Date.now())),
    platform: body.platform || 'funnel-pix',
    paymentMethod: body.paymentMethod || 'pix',
    status: status, // waiting_payment | paid | refused | refunded | chargedback
    createdAt: body.createdAt ? body.createdAt : fmtDate(now),
    approvedDate: status === 'paid' ? (body.approvedDate || fmtDate(now)) : null,
    refundedAt: status === 'refunded' ? (body.refundedAt || fmtDate(now)) : null,
    customer: {
      name: body.customer && body.customer.name || 'Lead',
      email: body.customer && body.customer.email || 'lead@example.com',
      phone: body.customer && body.customer.phone || null,
      document: body.customer && body.customer.document || null,
      country: (body.customer && body.customer.country) || 'BR',
      ip: (body.customer && body.customer.ip) || clientIp(req)
    },
    products: Array.isArray(body.products) && body.products.length ? body.products : [{
      id: body.productId || 'funnel-reward',
      name: body.productName || 'Recompensa',
      planId: null,
      planName: null,
      quantity: 1,
      priceInCents: amountCents
    }],
    trackingParameters: {
      src: trk.src || null,
      sck: trk.sck || null,
      utm_source: trk.utm_source || null,
      utm_campaign: trk.utm_campaign || null,
      utm_medium: trk.utm_medium || null,
      utm_content: trk.utm_content || null,
      utm_term: trk.utm_term || null
    },
    commission: {
      totalPriceInCents: amountCents,
      gatewayFeeInCents: Number(body.gatewayFeeInCents || 0),
      userCommissionInCents: amountCents - Number(body.gatewayFeeInCents || 0)
    },
    isTest: !!body.isTest
  };

  try {
    const r = await fetch(UTMIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-token': UTMIFY_API_TOKEN
      },
      body: JSON.stringify(payload)
    });
    const text = await r.text();
    res.statusCode = r.status;
    res.setHeader('Content-Type', 'application/json');
    res.end(text || JSON.stringify({ ok: r.ok }));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ error: 'upstream', message: e.message }));
  }
};
