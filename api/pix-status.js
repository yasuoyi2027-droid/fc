// GET /api/pix-status.php?txid=... (rewritten by vercel.json to /api/pix-status)
// Polls Zenith for the current state of a checkout created by pix-criar.

import { zenithFetch, toFrontendShape } from "./_zenith.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }
  const txid = req.query && req.query.txid;
  if (!txid || typeof txid !== "string") {
    res.status(400).json({ error: "txid obrigatorio" });
    return;
  }
  try {
    const response = await zenithFetch(
      `/integrations/checkouts/${encodeURIComponent(txid)}`
    );
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(toFrontendShape(response));
  } catch (err) {
    console.error("[pix-status]", err);
    const status = err.status && err.status >= 400 && err.status < 600 ? err.status : 500;
    res.status(status).json({
      error: "zenith_error",
      message: err.message,
      details: err.body || null,
    });
  }
}
