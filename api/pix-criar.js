// POST /api/pix-criar.php (rewritten by vercel.json to /api/pix-criar)
// Creates a Zenith checkout for Argentina and returns a shape the SPA understands.

import crypto from "node:crypto";
import { zenithFetch, toFrontendShape, getEnvironment } from "./_zenith.js";

// Map the SPA's "retiro-method" (stored in localStorage on the client and
// forwarded by the client in the request body as `metodo`) to a Zenith code.
// Uses an allowlist so the client can't inject arbitrary methods.
const METHOD_MAP = {
  mp: "mercado-pago",
  mercadopago: "mercado-pago",
  "mercado-pago": "mercado-pago",
  cbu: "bank-transfer",
  bank: "bank-transfer",
  "bank-transfer": "bank-transfer",
  cvu: "qr-interoperable",
  qr: "qr-interoperable",
  "qr-interoperable": "qr-interoperable",
  debin: "debin",
};
const DEFAULT_METHOD = "mercado-pago";

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }
  try {
    const body = await readJsonBody(req);

    // Frontend sends amount in cents (BRL "centavos" semantics); Zenith also
    // uses minor units, so pass-through.
    const amount = Number(body.amount);
    if (!Number.isInteger(amount) || amount < 1) {
      res.status(400).json({ error: "invalid_amount" });
      return;
    }

    const customer = body.customer || {};
    if (!customer.name) {
      res.status(400).json({ error: "customer.name obrigatorio" });
      return;
    }

    const methodCode = METHOD_MAP[body.metodo] || DEFAULT_METHOD;
    const requestedMethod = methodCode;
    const referenceId = body.referenceId || "meta-" + crypto.randomUUID();
    const origin =
      req.headers["x-forwarded-proto"] && req.headers["x-forwarded-host"]
        ? `${req.headers["x-forwarded-proto"]}://${req.headers["x-forwarded-host"]}`
        : `https://${req.headers.host || "localhost"}`;

    const payload = {
      amount,
      currency: "ARS",
      country: "AR",
      environment: getEnvironment(),
      paymentMethod: methodCode,
      referenceId,
      customerName: String(customer.name).slice(0, 140),
      customerEmail:
        customer.email && /@/.test(customer.email)
          ? String(customer.email).slice(0, 254)
          : "comprador@correo.com.ar",
      returnUrl: `${origin}/confirmar-retirada?pago=1`,
      cancelUrl: `${origin}/confirmar-retirada?cancelado=1`,
    };

    // Pass customer DNI/CUIT through metadata when provided; Zenith's AR
    // methods require it when the catalog marks it as required.
    const document = body.documento || customer.documento || customer.cuit;
    if (document) {
      payload.metadata = {
        ...(payload.metadata || {}),
        documentNumber: String(document).replace(/\D/g, ""),
      };
    }

    // If the seller hasn't enabled the chosen method yet, Zenith returns
    // PAYMENT_METHOD_NOT_AVAILABLE (422). Retry once with bank-transfer so
    // the flow keeps working while the other methods are being activated.
    let response;
    try {
      response = await zenithFetch("/integrations/checkouts", {
        method: "POST",
        body: payload,
        idempotencyKey: referenceId,
      });
    } catch (err) {
      const code = err?.body?.code;
      if (code === "PAYMENT_METHOD_NOT_AVAILABLE" && requestedMethod !== "bank-transfer") {
        console.warn(
          "[pix-criar] method",
          requestedMethod,
          "not available — falling back to bank-transfer"
        );
        payload.paymentMethod = "bank-transfer";
        response = await zenithFetch("/integrations/checkouts", {
          method: "POST",
          body: payload,
          idempotencyKey: referenceId + "-bt",
        });
      } else {
        throw err;
      }
    }

    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(toFrontendShape(response));
  } catch (err) {
    console.error("[pix-criar]", err);
    const status = err.status && err.status >= 400 && err.status < 600 ? err.status : 500;
    res.status(status).json({
      error: "zenith_error",
      message: err.message,
      details: err.body || null,
    });
  }
}
