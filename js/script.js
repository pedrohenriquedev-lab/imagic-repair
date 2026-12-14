
document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // MENU MOBILE
  // =========================================

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const year = document.getElementById("year");
  const toggleProducts = document.getElementById("toggleProducts");
  const extraProducts = document.getElementById("extraProducts");

  menuToggle?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  toggleProducts?.addEventListener("click", () => {
    const expanded = toggleProducts.getAttribute("aria-expanded") === "true";
    toggleProducts.setAttribute("aria-expanded", String(!expanded));
    extraProducts.hidden = expanded;
    toggleProducts.innerHTML = expanded
      ? 'Ver mais acessórios <span aria-hidden="true">＋</span>'
      : 'Ver menos <span aria-hidden="true">−</span>';
  });

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // =========================================
  // CONFIGURAÇÃO DO WHATSAPP
  // =========================================

  const phone = "5581991366329";

  // Mensagem padrão para serviços e contato geral
  const defaultMessage =
    "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
    "Gostaria de solicitar atendimento e informações sobre os serviços e produtos disponíveis.";

  // Mensagens específicas dos acessórios
  const productMessages = {
    fonte35:
      "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
      "Tenho interesse na Fonte USB-C de 35W. Gostaria de confirmar a disponibilidade e receber mais informações sobre o produto.",

    fonte20:
      "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
      "Tenho interesse na Fonte USB-C de 20W. Gostaria de confirmar a disponibilidade e receber mais informações sobre o produto.",

    foneANC:
      "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
      "Tenho interesse no Fone Bluetooth com ANC. Gostaria de confirmar a disponibilidade e receber mais informações sobre o produto.",

    foneKaidi:
      "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
      "Tenho interesse no Fone Bluetooth Kaidi KNC5603. Gostaria de confirmar a disponibilidade e receber mais informações sobre o produto."
  };

  // Identifica qual mensagem deve ser enviada
  function getMessage(product) {
    if (!product) {
      return "Olá! Vim pelo site oficial da Imagic Repair.\\n\\n" +
      "Tenho interesse em " + product + ". Gostaria de confirmar a disponibilidade e receber mais informações.";
    }

    const name = product
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    if (name.includes("35w")) {
      return productMessages.fonte35;
    }

    if (name.includes("20w")) {
      return productMessages.fonte20;
    }

    if (name.includes("anc")) {
      return productMessages.foneANC;
    }

    if (name.includes("kaidi") || name.includes("knc5603")) {
      return productMessages.foneKaidi;
    }

    return defaultMessage;
  }

  // Abre o WhatsApp com a mensagem correspondente
  function openWhatsApp(product = "") {
    const message = getMessage(product);

    const url =
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");

    // Registro do clique para futuras análises
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "whatsapp_click",
      product: product || "contato_geral",
      page_location: window.location.href
    });
  }

  // =========================================
  // CLIQUES NOS BOTÕES DE WHATSAPP
  // =========================================

  document.addEventListener("click", (event) => {

    const element = event.target.closest(
      '[data-product], [data-track], a[href*="wa.me"], a[href*="whatsapp.com"]'
    );

    if (!element) return;

    event.preventDefault();

    // Somente os botões de acessórios precisam
    // informar o nome do produto.
    const product = element.dataset.product || "";

    openWhatsApp(product);

  });

});
