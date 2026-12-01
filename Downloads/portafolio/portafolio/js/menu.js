/* Menú desplegable para celular
   - Agrega la clase "js" al <html> para activar los estilos del menú plegable.
   - Si el navegador no tiene JavaScript, el menú queda siempre visible. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var boton = document.querySelector(".menu-boton");
  var menu = document.getElementById("menu-principal");

  if (!boton || !menu) {
    return;
  }

  function cerrarMenu() {
    menu.classList.remove("abierto");
    boton.setAttribute("aria-expanded", "false");
  }

  boton.addEventListener("click", function () {
    var abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", String(abierto));
  });

  // Se cierra al elegir un enlace o al presionar Escape
  menu.addEventListener("click", function (evento) {
    if (evento.target.tagName === "A") {
      cerrarMenu();
    }
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      cerrarMenu();
      boton.focus();
    }
  });
})();
