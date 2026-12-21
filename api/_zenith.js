// Shared Zenith REST helper. No Elements; server-to-server only.
// Credentials are read from env vars on each call so a redeploy pulls new values.

const BASE_URL = "https://api.zenithworld.com.br";

function requireEnv(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var ${name}`);
  return v;
}

export function getEnvironment() {
  return process.env.ZENITH_ENV === "production" ? "production" : "sandbox";
}

export async function zenithFetch(path, { method = "GET", body, idempotencyKey } = {}) {
  const headers = {
    "X-API-Key": requireEnv("ZENITH_API_KEY"),
    "X-API-Secret": requireEnv("ZENITH_API_SECRET"),
    Accept: "application/json",
  };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }

  if (!res.ok) {
    const msg =
      (data && (data.error || data.message)) || text || `HTTP ${res.status}`;
    const err = new Error(`Zenith ${path} ${res.status}: ${msg}`);
    err.status = res.status;
    err.body = data;
    throw err;
  }
  return data;
}

// Normalize Zenith checkout -> frontend-friendly shape used across the SPA
// (txid, status, pago, qrCode, copiaCola, pixCopiaECola, mensagem, instrucoes, url)
export function toFrontendShape(checkoutResponse) {
  const co = checkoutResponse?.checkout || {};
  const pay = checkoutResponse?.payment || {};
  const next = checkoutResponse?.nextAction || {};
  const method = checkoutResponse?.method || {};

  const status = (pay.status || co.status || "pending").toLowerCase();
  const pago = ["succeeded", "paid", "authorized", "captured"].includes(status);

  // Pull a copy/paste string out of nextAction, whatever shape it has
  const qrCode =
    next.code ||
    next.qrCode ||
    next.payload ||
    next.transferKey ||
    next.cvu ||
    next.alias ||
    "";

  return {
    txid: co.id || "",
    status: pago ? "PAID" : status.toUpperCase(),
    pago,
    qrCode,
    copiaCola: qrCode,
    pixCopiaECola: qrCode,
    url: next.url || checkoutResponse?.paymentPageUrl || null,
    instrucoes: next.details || next.instructions || null,
    metodo: method.code || null,
    metodoNome: method.displayName || null,
    mensagem: pago
      ? "Pago confirmado"
      : "Aguardando pagamento — paga via " + (method.displayName || "Zenith"),
    raw: checkoutResponse,
  };
}
