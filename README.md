# Meta Rewards AR — Zenith integration

Frontend estático (React build) + backend serverless em Node (Vercel) que fala direto com a API REST da Zenith World (seller integrations) pra Argentina. Sem widget Elements — chamadas são server-to-server.

## Rotas

- `POST /api/pix-criar.php` → cria um checkout na Zenith (`POST /integrations/checkouts`) e devolve `{ txid, qrCode, pago, status, url, instrucoes }`. Reescrito pra `api/pix-criar.js` via [vercel.json](vercel.json).
- `GET /api/pix-status.php?txid=...` → consulta `GET /integrations/checkouts/:id` e retorna o mesmo formato.
- `POST /api/zenith-webhook` → recebe webhooks da Zenith com validação HMAC-SHA256.

Os sufixos `.php` são mantidos só pra não quebrar o bundle do frontend.

## Variáveis de ambiente (Vercel)

| Variável | Valor |
|---|---|
| `ZENITH_ENV` | `sandbox` ou `production` |
| `ZENITH_API_KEY` | `zp_pub_...` (header `X-API-Key`) |
| `ZENITH_API_SECRET` | `zp_sec_...` (header `X-API-Secret`) |
| `ZENITH_WEBHOOK_SECRET` | segredo do endpoint de webhook (opcional) |

Configure em **Project Settings → Environment Variables** antes do deploy.

## Métodos de pagamento (AR)

O frontend manda `metodo` no body de `pix-criar` com um destes valores:

| `metodo` do cliente | Zenith `paymentMethod` |
|---|---|
| `mp` | `mercado-pago` |
| `cbu` | `bank-transfer` |
| `cvu` | `qr-interoperable` |
| `debin` | `debin` |

Qualquer outro valor cai no default `mercado-pago`. A lista oficial de métodos disponíveis pra sua conta é `GET /integrations/payment-methods?country=AR&currency=ARS`.

## Deploy no Vercel

1. Importe o repo no Vercel (Framework preset: **Other**).
2. Root Directory: `/` (o repositório já está na raiz).
3. Build Command: deixe vazio — é site estático + serverless functions em `api/`.
4. Output Directory: deixe vazio.
5. Adicione as env vars acima.
6. Deploy.

## Dev local

```bash
python3 serve.py 8080
```

`serve.py` só serve os estáticos e mocka as rotas `/api/*` — a Zenith real só é chamada em produção (Vercel). Pra testar a Zenith localmente, use `vercel dev` ou faça o preview no Vercel.
