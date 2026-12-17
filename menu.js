const encabezado = document.querySelector(".site-header");
const botonMenu = encabezado?.querySelector(".menu-toggle");
const navegacion = encabezado?.querySelector(".site-nav");

if (!botonMenu || !navegacion) {
  console.error("No se encontró el botón o la navegación para inicializar el menú.");
} else {
  const vistaMovil = window.matchMedia("(max-width: 800px)");

  function establecerMenu(abierto) {
    navegacion.hidden = !abierto;
    botonMenu.setAttribute("aria-expanded", String(abierto));
  }

  botonMenu.addEventListener("click", () => {
    establecerMenu(navegacion.hidden);
  });

  navegacion.addEventListener("click", (evento) => {
    if (evento.target instanceof Element && evento.target.closest('a[href^="#"]') && vistaMovil.matches) {
      establecerMenu(false);
    }
  });

  encabezado.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && vistaMovil.matches && !navegacion.hidden) {
      establecerMenu(false);
      botonMenu.focus();
    }
  });

  vistaMovil.addEventListener("change", (evento) => {
    establecerMenu(!evento.matches);
  });

  establecerMenu(!vistaMovil.matches);
  document.body.classList.add("menu-ready");
}
