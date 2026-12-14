document.addEventListener("DOMContentLoaded", () => {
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

  if (year) year.textContent = new Date().getFullYear();

  const phone = "5581991366329";
  const defaultMessage =
    "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
    "Gostaria de solicitar atendimento e informações sobre os serviços e produtos disponíveis.";

  function openWhatsApp(product = "") {
    const message = product
      ? "Olá! Vim pelo site oficial da Imagic Repair.\n\n" +
        "Tenho interesse em " + product +
        ". Gostaria de confirmar a disponibilidade e receber mais informações."
      : defaultMessage;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "whatsapp_click",
      product: product || "contato_geral",
      page_location: window.location.href
    });
  }

  document.addEventListener("click", (event) => {
    const element = event.target.closest(
      '[data-product], [data-track], a[href*="wa.me"], a[href*="whatsapp.com"]'
    );
    if (!element) return;
    event.preventDefault();
    openWhatsApp(element.dataset.product || "");
  });
});
