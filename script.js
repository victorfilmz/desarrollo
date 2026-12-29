const WHATSAPP_NUMBER = "18293407096";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  const closeMenu = () => {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const quoteForm = document.querySelector("#quote-form");
const step1 = document.querySelector("#step-1");
const step2 = document.querySelector("#step-2");
const indicator1 = document.querySelector("#indicator-1");
const indicator2 = document.querySelector("#indicator-2");
const nextStepBtn = document.querySelector("#next-step");
const editStep1Btn = document.querySelector("#edit-step-1");
const previewDetalle = document.querySelector("#preview-detalle");
const copyButton = document.querySelector("#copy-brief");
const statusEl = document.querySelector("#form-status");

const errorDetalle = document.querySelector("#error-detalle");
const errorNombre = document.querySelector("#error-nombre");

function goToStep(stepNumber) {
  const isStep2 = stepNumber === 2;
  step1.hidden = isStep2;
  step2.hidden = !isStep2;
  indicator1.classList.toggle("is-active", !isStep2);
  indicator2.classList.toggle("is-active", isStep2);
  statusEl.textContent = "";

  if (isStep2) {
    previewDetalle.textContent = quoteForm.detalle.value.trim();
    quoteForm.nombre.focus();
  } else {
    quoteForm.detalle.focus();
  }
}

function validateStep1() {
  errorDetalle.textContent = "";
  const text = quoteForm.detalle.value.trim();
  if (text.length < 10) {
    errorDetalle.textContent =
      "Describe brevemente para qué necesitas el software (al menos 10 caracteres).";
    quoteForm.detalle.focus();
    return false;
  }
  return true;
}

function validateStep2() {
  errorNombre.textContent = "";
  if (!quoteForm.nombre.value.trim()) {
    errorNombre.textContent = "Escribe tu nombre para poder dirigir la cotización.";
    quoteForm.nombre.focus();
    return false;
  }
  return true;
}

function buildMessage() {
  const nombre = quoteForm.nombre.value.trim();
  const negocio = quoteForm.negocio.value.trim();
  const servicio = quoteForm.servicio.value;
  const detalle = quoteForm.detalle.value.trim();

  return [
    `Hola Victor, soy ${nombre}.`,
    negocio ? `Negocio: ${negocio}` : null,
    `Categoría: ${servicio}`,
    `Para qué necesito el software: ${detalle}`,
    "Me gustaría solicitar una cotización."
  ]
    .filter(Boolean)
    .join("\n");
}

if (quoteForm && step1 && step2) {
  document.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      quoteForm.detalle.value = chip.dataset.prompt || "";
      errorDetalle.textContent = "";
      quoteForm.detalle.focus();
    });
  });

  nextStepBtn.addEventListener("click", () => {
    if (validateStep1()) {
      goToStep(2);
    }
  });

  editStep1Btn.addEventListener("click", () => {
    goToStep(1);
  });

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    statusEl.textContent = "";

    if (!validateStep1()) {
      goToStep(1);
      return;
    }

    if (!validateStep2()) {
      return;
    }

    const message = buildMessage();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    statusEl.textContent = "Se abrió WhatsApp con tu solicitud de cotización lista para enviar.";
  });

  copyButton.addEventListener("click", async () => {
    statusEl.textContent = "";

    if (!validateStep1()) {
      goToStep(1);
      return;
    }

    if (!validateStep2()) {
      return;
    }

    try {
      await navigator.clipboard.writeText(buildMessage());
      statusEl.textContent = "Resumen de cotización copiado al portapapeles.";
    } catch {
      statusEl.textContent = "No se pudo copiar automáticamente. Usa el botón de WhatsApp.";
    }
  });
}

// Animación de código en TypeScript (con pausa y pestañas)
const CODE_SNIPPETS = {
  dgii: [
    "// Emisión de comprobante fiscal electrónico (e-CF)",
    "export async function emitirFacturaDGII(venta: Venta) {",
    "  const ecf = generarXML({",
    '    tipo: "E31",',
    "    rncCliente: venta.rnc,",
    "    total: venta.totalNeto,",
    "  });",
    "  const firma = await firmarCertificado(ecf);",
    "  return enviarADGII(firma);",
    "}",
  ].join("\n"),
  pos: [
    "// Registro de venta rápida en punto de venta (POS)",
    "export function cerrarTicket(caja: Caja, items: Item[]) {",
    "  const subtotal = items.reduce((s, i) => s + i.precio, 0);",
    "  const itbis = Number((subtotal * 0.18).toFixed(2));",
    "  descontarInventario(items);",
    '  return { cajaId: caja.id, total: subtotal + itbis, estado: "OK" };',
    "}",
  ].join("\n"),
};

const codeTarget = document.querySelector("#animated-code");
const codeCursor = document.querySelector(".code-cursor");
const pauseBtn = document.querySelector("#code-pause-btn");
const codeTabs = document.querySelectorAll(".code-tab");

function highlightCode(text) {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped
    .replace(/(\/\/[^\n]*)/g, '<span class="tok-com">$1</span>')
    .replace(/("[^"]*")/g, '<span class="tok-str">$1</span>')
    .replace(
      /\b(export|async|function|const|await|return)\b/g,
      '<span class="tok-kw">$1</span>'
    )
    .replace(/\b(Venta|Caja|Item|Number)\b/g, '<span class="tok-type">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
}

if (codeTarget && pauseBtn) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let currentKey = "dgii";
  let charIndex = 0;
  let isPaused = prefersReducedMotion;
  let timerId = null;

  const renderInstant = () => {
    const fullText = CODE_SNIPPETS[currentKey];
    charIndex = fullText.length;
    codeTarget.innerHTML = highlightCode(fullText);
  };

  const stepTyping = () => {
    if (isPaused) return;
    const fullText = CODE_SNIPPETS[currentKey];
    if (charIndex < fullText.length) {
      charIndex += 2;
      codeTarget.innerHTML = highlightCode(fullText.slice(0, charIndex));
      timerId = window.setTimeout(stepTyping, 28);
    } else {
      timerId = window.setTimeout(() => {
        if (isPaused) return;
        charIndex = 0;
        stepTyping();
      }, 3200);
    }
  };

  const setPausedState = (paused) => {
    isPaused = paused;
    pauseBtn.textContent = isPaused ? "Reanudar" : "Pausar";
    pauseBtn.setAttribute("aria-pressed", String(isPaused));
    if (codeCursor) {
      codeCursor.classList.toggle("is-paused", isPaused);
    }
    if (isPaused) {
      window.clearTimeout(timerId);
    } else {
      if (charIndex >= CODE_SNIPPETS[currentKey].length) {
        charIndex = 0;
      }
      stepTyping();
    }
  };

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentKey = tab.dataset.snippet || "dgii";
      codeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      window.clearTimeout(timerId);
      if (isPaused) {
        renderInstant();
      } else {
        charIndex = 0;
        stepTyping();
      }
    });
  });

  pauseBtn.addEventListener("click", () => {
    setPausedState(!isPaused);
  });

  if (prefersReducedMotion) {
    renderInstant();
    setPausedState(true);
  } else {
    stepTyping();
  }
}

// Animación sutil al entrar en pantalla para los proyectos
const revealItems = document.querySelectorAll(".reveal-item");
if (revealItems.length > 0) {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
}
