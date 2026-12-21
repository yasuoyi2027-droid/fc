// POST /api/webhook — Zenith signed webhook receiver.
// Validates HMAC-SHA256 using ZENITH_WEBHOOK_SECRET. Rejects stale timestamps.
// Returns 200 quickly; no business side-effects here yet (the SPA polls status).

import crypto from "node:crypto";

const MAX_SKEW_SECONDS = 300;

async function readRawBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return Buffer.concat(chunks).toString("utf8");
}

function timingSafeEqualHex(a, b) {
  const ab = Buffer.from(a, "hex");
  const bb = Buffer.from(b, "hex");
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).end();
    return;
  }
  const secret = process.env.ZENITH_WEBHOOK_SECRET;
  if (!secret) {
    res.status(500).json({ error: "ZENITH_WEBHOOK_SECRET not set" });
    return;
  }
  const signature = req.headers["x-zenith-signature"];
  const timestamp = req.headers["x-zenith-timestamp"];
  const eventId = req.headers["x-zenith-event-id"];
  if (!signature || !timestamp) {
    res.status(401).json({ error: "missing_signature" });
    return;
  }
  const skew = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!Number.isFinite(skew) || skew > MAX_SKEW_SECONDS) {
    res.status(401).json({ error: "stale_timestamp" });
    return;
  }
  const raw = await readRawBody(req);
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.${raw}`)
    .digest("hex");
  if (!timingSafeEqualHex(expected, String(signature))) {
    res.status(401).json({ error: "bad_signature" });
    return;
  }
  // At this point the event is authentic.
  // TODO: persist eventId + status change if/when the project adds storage.
  console.log("[zenith-webhook]", {
    eventId,
    type: req.headers["x-zenith-event-type"],
  });
  res.status(200).json({ ok: true });
}
