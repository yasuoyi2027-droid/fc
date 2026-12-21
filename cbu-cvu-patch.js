(function () {
  "use strict";

  const LOGO_URL = "/img/cbu-cvu.png";
  const STORAGE_KEY = "retiro-method";
  const AR_PLACEHOLDER_PHONE = "912345678"; // passes the bundled PT-phone kv() check
  const DRAFT_KEY = "ar-cliente-draft"; // saves name/cuit/cbu across route changes
  // USD → ARS rate. Adjust if needed (~ late-2026 reference).
  const USD_TO_ARS = 1200;
  const AR_SUFFIX = " ARS";

  // --- Bypass the bundled "MB WAY" validator ----------------------------------
  // The React bundle calls window.alert("Introduz um número MB WAY válido ...")
  // when the input isn't a 9-digit PT phone. We intercept that alert, swap the
  // input value for a placeholder that passes the check, and re-click the
  // submit button so the flow continues to /pagamento.
  function installAlertBypass() {
    if (window.__cbuAlertBypassInstalled) return;
    window.__cbuAlertBypassInstalled = true;
    const origAlert = window.alert.bind(window);
    window.alert = function (msg) {
      try {
        const text = String(msg || "");
        if (/MB\s*WAY|9\s*d[ií]gitos|começa por 9|comienza con 9/i.test(text)) {
          const cbuInput = document.getElementById("telemovel-mbway");
          if (cbuInput) {
            const realValue = (cbuInput.value || "").trim();
            if (realValue.length >= 6) {
              saveDraft();
              const setter = Object.getOwnPropertyDescriptor(
                window.HTMLInputElement.prototype,
                "value"
              ).set;
              setter.call(cbuInput, AR_PLACEHOLDER_PHONE);
              cbuInput.dispatchEvent(new Event("input", { bubbles: true }));
              const btn = Array.from(document.querySelectorAll("button")).find(
                (b) => /POTWIERD|CONFIRMAR|DESBLOQUEAR|LIBERTAR/i.test(
                  b.textContent || ""
                )
              );
              if (btn) setTimeout(() => btn.click(), 20);
              return;
            }
          }
        }
      } catch (e) {
        /* fall through to real alert */
      }
      return origAlert(msg);
    };
  }

  function saveDraft() {
    try {
      const name = document.getElementById("nome-completo")?.value || "";
      const cuit = document.getElementById("cuit-input")?.value || "";
      const cbu = document.getElementById("telemovel-mbway")?.value || "";
      const method = getMethod();
      sessionStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ name, cuit, cbu, method })
      );
    } catch (e) {}
  }

  function readDraft() {
    try {
      return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  // --- Route the real CBU/CUIT/method to the backend --------------------------
  // The bundle posts { amount, description, customer: { name, phone }, item }
  // to /api/pix-criar.php. We piggyback the real buyer data on that request so
  // the Zenith adapter can forward it in the Argentine checkout payload.
  function installFetchInterceptor() {
    if (window.__cbuFetchInstalled) return;
    window.__cbuFetchInstalled = true;
    const origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        const url = typeof input === "string" ? input : input?.url || "";
        if (/\/api\/pix-criar/.test(url) && init && init.body) {
          const draft = readDraft();
          let body;
          try {
            body = JSON.parse(init.body);
          } catch {
            body = null;
          }
          if (body && typeof body === "object") {
            body.customer = body.customer || {};
            if (draft.name && !body.customer.name)
              body.customer.name = draft.name;
            body.customer.cbu = draft.cbu || body.customer.cbu || "";
            body.customer.cuit = draft.cuit || body.customer.cuit || "";
            body.metodo = draft.method || getMethod();
            body.documento = draft.cuit || "";
            init = { ...init, body: JSON.stringify(body) };
          }
        }
      } catch (e) {
        /* leave request untouched */
      }
      return origFetch(input, init);
    };
  }

  const METHODS = {
    mp: {
      key: "mp",
      name: "Mercado Pago",
      desc: "Pago Inmediato",
      icon: "/img/mp-mercadopago.png",
      fieldLabel: "CVU o Alias de Mercado Pago",
      fieldPlaceholder: "0000000000000000000000 o alias.mp",
      hint: "💡 Ingresá tu CVU de Mercado Pago (22 dígitos) o tu alias de Mercado Pago.",
      maxLength: 22,
    },
    cbu: {
      key: "cbu",
      name: "CBU",
      desc: "Transferencia bancaria",
      icon: "/img/mp-cbu.png",
      fieldLabel: "CBU o Alias bancario",
      fieldPlaceholder: "0000000000000000000000 o alias.banco",
      hint: "💡 Ingresá tu CBU (22 dígitos) o tu alias bancario para recibir la transferencia.",
      maxLength: 22,
    },
    cvu: {
      key: "cvu",
      name: "CVU",
      desc: "Billetera virtual",
      icon: "/img/mp-cvu.png",
      fieldLabel: "CVU o Alias de tu billetera",
      fieldPlaceholder: "0000000000000000000000 o alias.billetera",
      hint: "💡 Ingresá el CVU (22 dígitos) o el alias de tu billetera virtual (Ualá, Naranja X, Brubank, etc.).",
      maxLength: 22,
    },
  };

  function getMethod() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "cbu";
    } catch (e) {
      return "cbu";
    }
  }

  function setMethod(k) {
    try {
      localStorage.setItem(STORAGE_KEY, k);
    } catch (e) {}
  }

  function swapLogoSvg(svg, height) {
    const m = METHODS[getMethod()] || METHODS.cbu;
    const img = document.createElement("img");
    img.src = m.icon;
    img.alt = m.name;
    img.style.cssText =
      "display:block;height:" + height + "px;width:auto;object-fit:contain";
    svg.replaceWith(img);
  }

  function patchBadge() {
    const method = getMethod();
    const m = METHODS[method] || METHODS.cbu;
    document.querySelectorAll('svg[aria-label="MB WAY"]').forEach((svg) => {
      const h = parseInt(svg.getAttribute("height") || "", 10) || 24;
      swapLogoSvg(svg, Math.max(h, 20));
    });
    document.querySelectorAll(".card-pix__metodo").forEach((badge) => {
      if (badge.dataset.cbuPatched === method) return;
      const img = badge.querySelector("img");
      if (img) {
        img.src = m.icon;
        img.alt = m.name;
      }
      const title = badge.querySelector("strong");
      if (title) title.textContent = m.name;
      const subtitle = badge.querySelector("span");
      if (subtitle) subtitle.textContent = m.desc;
      badge.dataset.cbuPatched = method;
    });
  }

  function buildMethodSelector() {
    const card = document.querySelector(".card-retirar");
    if (!card) return;
    if (card.querySelector(".mp-method-selector")) return;
    const pill = card.querySelector(".metodo-pill");
    if (!pill) return;

    const container = document.createElement("div");
    container.className = "mp-method-selector";
    container.innerHTML =
      '<div class="mp-method-selector__titulo">Elegí tu método de retiro</div>' +
      '<div class="mp-method-selector__grid">' +
      Object.values(METHODS)
        .map(
          (m) =>
            '<button type="button" class="mp-method-opt" data-mp="' +
            m.key +
            '">' +
            '<img src="' +
            m.icon +
            '" alt="' +
            m.name +
            '" />' +
            '<span class="mp-method-opt__nome">' +
            m.name +
            "</span>" +
            '<span class="mp-method-opt__desc">' +
            m.desc +
            "</span>" +
            "</button>"
        )
        .join("") +
      "</div>";
    pill.replaceWith(container);

    const applySelection = () => {
      const current = getMethod();
      container.querySelectorAll(".mp-method-opt").forEach((btn) => {
        btn.classList.toggle("is-ativo", btn.dataset.mp === current);
      });
    };
    container.querySelectorAll(".mp-method-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMethod(btn.dataset.mp);
        applySelection();
      });
    });
    applySelection();
  }

  function constrainInput(input, { maxLength, regex, format }) {
    if (!input || input.dataset.cbuConstrained === "1") {
      if (input && maxLength) input.maxLength = maxLength;
      return;
    }
    input.maxLength = maxLength;
    input.setAttribute("maxlength", String(maxLength));
    const setter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    ).set;
    input.addEventListener("input", (ev) => {
      let v = input.value || "";
      if (regex) v = v.replace(regex, "");
      if (format) v = format(v);
      if (v.length > maxLength) v = v.slice(0, maxLength);
      if (v !== input.value) {
        setter.call(input, v);
        // don't redispatch — avoid loop
      }
    });
    input.dataset.cbuConstrained = "1";
  }

  function formatCuit(v) {
    const digits = v.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 10) return digits.slice(0, 2) + "-" + digits.slice(2);
    return digits.slice(0, 2) + "-" + digits.slice(2, 10) + "-" + digits.slice(10);
  }

  function patchFields() {
    const phoneInput = document.getElementById("telemovel-mbway");
    if (!phoneInput) return;
    const method = getMethod();
    const m = METHODS[method] || METHODS.cbu;

    // Ensure CUIT/CUIL field right after the name field
    const nameInput = document.getElementById("nome-completo");
    if (nameInput && !document.getElementById("cuit-field")) {
      const nameField =
        nameInput.closest(".form-grupo") || nameInput.parentElement;
      if (nameField) {
        const cuitField = document.createElement("div");
        cuitField.className = nameField.className || "form-grupo";
        cuitField.id = "cuit-field";
        cuitField.innerHTML =
          '<label for="cuit-input" class="form-label">CUIT / CUIL</label>' +
          '<input id="cuit-input" type="text" class="form-input" placeholder="20-00000000-0" inputmode="numeric" autocomplete="off" maxlength="13" value="" />' +
          '<small class="form-ajuda">💡 CUIT o CUIL del titular de la cuenta.</small>';
        nameField.insertAdjacentElement("afterend", cuitField);
      }
    }

    // Constrain name: letters (incl. accents), spaces, apostrophes, hyphens, max 60
    if (nameInput) {
      constrainInput(nameInput, {
        maxLength: 60,
        regex: /[^A-Za-zÀ-ÿ'\- ]/g,
      });
    }

    // Constrain CUIT/CUIL: auto-format XX-XXXXXXXX-X (11 digits → 13 chars)
    const cuitInput = document.getElementById("cuit-input");
    if (cuitInput) {
      constrainInput(cuitInput, {
        maxLength: 13,
        format: formatCuit,
      });
    }

    if (phoneInput.dataset.cbuPatched === method) return;

    const field = phoneInput.closest(".form-grupo") || phoneInput.parentElement;
    if (!field) return;

    const label = field.querySelector('label[for="telemovel-mbway"]');
    if (label) label.textContent = m.fieldLabel;

    phoneInput.type = "text";
    phoneInput.inputMode = "text";
    phoneInput.setAttribute("inputmode", "text");
    phoneInput.autocomplete = "off";
    phoneInput.placeholder = m.fieldPlaceholder;

    const hint = field.querySelector(".form-ajuda");
    if (hint) hint.innerHTML = m.hint;

    // Constrain CBU/CVU/alias: digits + letters + dot + hyphen, max 22
    constrainInput(phoneInput, {
      maxLength: m.maxLength,
      regex: /[^A-Za-z0-9.\-]/g,
    });

    // Remove the old secondary CVU field we added earlier — now the single input handles alias/CBU/CVU
    const oldCvu = document.getElementById("cvu-cbu-field");
    if (oldCvu) oldCvu.remove();

    phoneInput.dataset.cbuPatched = method;
  }

  function sweepText(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return /MB\s*WAY/i.test(node.nodeValue)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      },
    });
    let node;
    while ((node = walker.nextNode())) {
      node.nodeValue = node.nodeValue.replace(/MB\s*WAY/gi, "CBU/CVU");
    }
  }

  // Convert any "N,NN $" / "N.NN $" / "N €" token that still shows the
  // dollar-ish symbol into the ARS equivalent, appending " ARS" so the
  // currency is unambiguous. Idempotent: once the suffix is " ARS", the
  // regex no longer matches.
  function formatArs(n) {
    // thousands separator = ".", decimal separator = ","
    const parts = n.toFixed(2).split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return parts.join(",");
  }
  // Match either "123,45 $" / "1.234 €" (suffix) or "$ 1.841,43" / "$10" (prefix).
  const NUMBER_SRC =
    "\\d{1,3}(?:[.\\u00A0 ]\\d{3})*(?:,\\d{1,2})?|\\d+(?:\\.\\d{1,2})?";
  const CURRENCY_RE_SRC =
    "(?:[€$]\\s*(" + NUMBER_SRC + ")|(" + NUMBER_SRC + ")\\s*[€$])";
  function sweepCurrency(root) {
    const testRe = new RegExp(CURRENCY_RE_SRC);
    const replaceRe = new RegExp(CURRENCY_RE_SRC, "g");
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue) return NodeFilter.FILTER_REJECT;
        if (/\bARS\b/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        return testRe.test(node.nodeValue)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      },
    });
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (const node of nodes) {
      node.nodeValue = node.nodeValue.replace(
        replaceRe,
        (match, prefixNum, suffixNum) => {
          const num = prefixNum || suffixNum;
          const normalised = num.replace(/[\s\u00A0.]/g, "").replace(",", ".");
          const asNumber = parseFloat(normalised);
          if (!isFinite(asNumber)) return match;
          return formatArs(asNumber * USD_TO_ARS) + AR_SUFFIX;
        }
      );
    }
  }

  function injectStyle() {
    if (document.getElementById("mp-method-style")) return;
    const style = document.createElement("style");
    style.id = "mp-method-style";
    style.textContent = `
      .mp-method-selector { margin: 12px 0 16px; }
      .mp-method-selector__titulo {
        font-size: 13px; font-weight: 600; color: #65676b;
        margin-bottom: 8px; letter-spacing: .2px;
      }
      .mp-method-selector__grid {
        display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px;
      }
      .mp-method-opt {
        display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
        gap: 6px; padding: 12px 6px 10px; border-radius: 12px;
        background: #fff; border: 2px solid #e4e6eb; cursor: pointer;
        font-family: inherit; transition: all .15s ease; text-align: center;
      }
      .mp-method-opt:hover { border-color: #0d5fe8; }
      .mp-method-opt.is-ativo {
        border-color: #0d5fe8;
        background: #e8f0ff;
        box-shadow: 0 2px 8px #0d5fe826;
      }
      .mp-method-opt img {
        width: 42px; height: 42px; object-fit: contain; display: block;
      }
      .mp-method-opt__nome {
        font-size: 13px; font-weight: 700; color: #1c1e21;
      }
      .mp-method-opt__desc {
        font-size: 11px; color: #65676b; line-height: 1.2;
      }
    `;
    document.head.appendChild(style);
  }

  function patchAll() {
    try {
      installAlertBypass();
      installFetchInterceptor();
      injectStyle();
      buildMethodSelector();
      patchBadge();
      patchFields();
      sweepText(document.body);
      sweepCurrency(document.body);
    } catch (err) {
      console.warn("[cbu-cvu-patch]", err);
    }
  }

  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    (window.requestAnimationFrame || ((cb) => setTimeout(cb, 16)))(() => {
      scheduled = false;
      patchAll();
    });
  }
  const observer = new MutationObserver(schedule);
  function start() {
    patchAll();
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    // Belt-and-suspenders — some React trees commit the ticket value after
    // the initial rAF sweep but without a childList mutation we can observe.
    // A couple of late-fire sweeps catch those stragglers.
    setTimeout(schedule, 300);
    setTimeout(schedule, 1200);
    setTimeout(schedule, 3000);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
