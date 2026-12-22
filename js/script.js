// Inicializa o Google Tag Manager sem script inline, respeitando a CSP do site.
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
const gtmScript = document.createElement("script");
gtmScript.async = true;
gtmScript.src = "https://www.googletagmanager.com/gtm.js?id=GTM-PFF9VVB4";
document.head.appendChild(gtmScript);

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const year = document.getElementById("year");
  const toggleProducts = document.getElementById("toggleProducts");
  const extraProducts = document.getElementById("extraProducts");

  const closeMenu = () => {
    mainNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menu");
  };

  const openMenu = () => {
    mainNav?.classList.add("open");
    menuToggle?.setAttribute("aria-expanded", "true");
    menuToggle?.setAttribute("aria-label", "Fechar menu");
  };

  menuToggle?.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = mainNav?.classList.contains("open");
    if (isOpen) closeMenu();
    else openMenu();
  });

  document.addEventListener("click", (event) => {
    if (!mainNav?.classList.contains("open")) return;
    if (mainNav.contains(event.target) || menuToggle?.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  toggleProducts?.addEventListener("click", () => {
    const expanded = toggleProducts.getAttribute("aria-expanded") === "true";
    toggleProducts.setAttribute("aria-expanded", String(!expanded));
    extraProducts.hidden = expanded;
    toggleProducts.innerHTML = expanded
      ? 'Ver mais acessórios <span aria-hidden="true">＋</span>'
      : 'Ver menos <span aria-hidden="true">−</span>';
  });

  if (year) year.textContent = new Date().getFullYear();

  const phone = "5581991366329";
  const defaultMessage =
    "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
    "Gostaria de solicitar atendimento e informações sobre os serviços e produtos disponíveis.";

  function openWhatsApp(product = "", element = null) {
    const message = product
      ? "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
        "Tenho interesse em " + product +
        ". Gostaria de confirmar a disponibilidade e receber mais informações."
      : defaultMessage;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // O GTM pode identificar a origem do clique e o produto/serviço de interesse.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "whatsapp_click",
      product: product || "contato_geral",
      cta_location: element?.dataset.track || (product ? "product_card" : "whatsapp_link"),
      page_location: window.location.href,
      page_title: document.title,
      link_url: url
    });

    window.open(url, "_blank", "noopener,noreferrer");
  }

  document.addEventListener("click", (event) => {
    const element = event.target.closest(
      '[data-product], [data-track], a[href*="wa.me"], a[href*="whatsapp.com"]'
    );
    if (!element) return;
    event.preventDefault();
    openWhatsApp(element.dataset.product || "", element);
  });
});
