// utils/dom.js — Versão otimizada, segura e sem erros de dataset (2025 MV3 compliant)

function $(selector, context = document) {
  return context.querySelector(selector);
}

function $$(selector, context = document) {
  return Array.from(context.querySelectorAll(selector));
}

function createElement(tag, options = {}) {
  const el = document.createElement(tag);

  const { className, id, style, textContent, innerHTML, dataset, ...attrs } = options;

  // Propriedades diretas comuns
  if (className !== undefined) el.className = className;
  if (id !== undefined) el.id = id;
  if (style !== undefined) {
    if (typeof style === 'string') el.style.cssText = style;
    else Object.assign(el.style, style);
  }
  if (textContent !== undefined) el.textContent = textContent;
  if (innerHTML !== undefined) el.innerHTML = innerHTML;

  // Dataset tratado com segurança (evita erro de getter-only)
  if (dataset && typeof dataset === 'object') {
    Object.entries(dataset).forEach(([key, value]) => {
      el.dataset[key] = value;
    });
  }

  // Atributos genéricos restantes (onclick, title, etc.)
  Object.entries(attrs).forEach(([key, value]) => {
    if (value !== undefined) {
      el.setAttribute(key, value);
    }
  });

  // Filhos (suporta string, Node ou array)
  const children = options.children || [];
  if (Array.isArray(children)) {
    children.forEach(child => appendChildSafe(el, child));
  } else if (arguments.length > 2) {
    // Suporte legado para ...children
    for (let i = 2; i < arguments.length; i++) {
      appendChildSafe(el, arguments[i]);
    }
  }

  return el;
}

function appendChildSafe(parent, child) {
  if (child == null) return;
  if (typeof child === 'string' || typeof child === 'number') {
    parent.appendChild(document.createTextNode(child));
  } else if (child instanceof Node) {
    parent.appendChild(child);
  }
}

// Exporta globalmente (mantém compatibilidade total com todos os módulos existentes)
window.EXT = window.EXT || {};
window.EXT.$ = $;
window.EXT.$$ = $$;
window.EXT.createElement = createElement;