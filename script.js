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
