const articulos = [
  {
    titulo: "Cómo hacer una página web para tu negocio",
    url: "/blog/pagina-web-negocio/",
    contenido: "página web, negocio, desarrollo web, diseño web"
  },
  {
    titulo: "Qué es el SEO y por qué importa",
    url: "/blog/seo-para-negocios/",
    contenido: "seo, google, posicionamiento, negocios"
  }
];

(() => {
  const index = document.querySelector(".sidebar-index");
  const indexDetails = index?.querySelector("details");
  const indexNavigation = index?.querySelector("nav");

  if (!indexDetails || !indexNavigation) return;

  const mobileViewport = window.matchMedia("(max-width: 1023px)");

  indexNavigation.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');

    if (link && mobileViewport.matches) {
      indexDetails.open = false;
    }
  });
})();
