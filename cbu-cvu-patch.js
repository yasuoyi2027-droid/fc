(function () {
  "use strict";

  const LOGO_URL = "/img/cbu-cvu.png";
  const STORAGE_KEY = "retiro-method";

  const METHODS = {
    mp: {
      key: "mp",
      name: "Mercado Pago",
      desc: "Pago Inmediato",
      icon: "/img/mp-mercadopago.png",
      fieldLabel: "CVU o Alias de Mercado Pago",
      fieldPlaceholder: "0000000000000000000000 o alias.mp",
      hint: "💡 Ingresá tu CVU de Mercado Pago (22 dígitos) o tu alias de Mercado Pago.",
      maxLength: 50,
    },
    cbu: {
      key: "cbu",
      name: "CBU",
      desc: "Transferencia bancaria",
      icon: "/img/mp-cbu.png",
      fieldLabel: "CBU o Alias bancario",
      fieldPlaceholder: "0000000000000000000000 o alias.banco",
      hint: "💡 Ingresá tu CBU (22 dígitos) o tu alias bancario para recibir la transferencia.",
      maxLength: 50,
    },
    cvu: {
      key: "cvu",
      name: "CVU",
      desc: "Billetera virtual",
      icon: "/img/mp-cvu.png",
      fieldLabel: "CVU o Alias de tu billetera",
      fieldPlaceholder: "0000000000000000000000 o alias.billetera",
      hint: "💡 Ingresá el CVU (22 dígitos) o el alias de tu billetera virtual (Ualá, Naranja X, Brubank, etc.).",
      maxLength: 50,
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

  function patchFields() {
    const phoneInput = document.getElementById("telemovel-mbway");
    if (!phoneInput) return;
    const method = getMethod();
    if (phoneInput.dataset.cbuPatched === method) return;
    const m = METHODS[method] || METHODS.cbu;

    const field = phoneInput.closest(".form-grupo") || phoneInput.parentElement;
    if (!field) return;

    const label = field.querySelector('label[for="telemovel-mbway"]');
    if (label) label.textContent = m.fieldLabel;

    phoneInput.type = "text";
    phoneInput.inputMode = "text";
    phoneInput.setAttribute("inputmode", "text");
    phoneInput.autocomplete = "off";
    phoneInput.placeholder = m.fieldPlaceholder;
    phoneInput.maxLength = m.maxLength;

    const hint = field.querySelector(".form-ajuda");
    if (hint) hint.innerHTML = m.hint;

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
      injectStyle();
      buildMethodSelector();
      patchBadge();
      patchFields();
      sweepText(document.body);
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
    observer.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
