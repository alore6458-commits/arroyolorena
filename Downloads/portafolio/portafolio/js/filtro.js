/* Filtro dinámico de propuestas didácticas
   Muestra u oculta cada <article class="propuesta"> según su atributo data-tipo. */
(function () {
  "use strict";

  var botones = document.querySelectorAll(".filtro");
  var propuestas = document.querySelectorAll(".propuesta");
  var conteo = document.getElementById("conteo");

  if (botones.length === 0 || propuestas.length === 0) {
    return;
  }

  function aplicarFiltro(tipo) {
    var visibles = 0;

    propuestas.forEach(function (propuesta) {
      var tipos = propuesta.getAttribute("data-tipo").split(" ");
      var mostrar = tipo === "todos" || tipos.indexOf(tipo) !== -1;
      propuesta.hidden = !mostrar;
      if (mostrar) {
        visibles++;
      }
    });

    botones.forEach(function (boton) {
      var activo = boton.getAttribute("data-filtro") === tipo;
      boton.setAttribute("aria-pressed", String(activo));
    });

    conteo.textContent =
      visibles === 1 ? "Mostrando 1 propuesta." : "Mostrando " + visibles + " propuestas.";
  }

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      aplicarFiltro(boton.getAttribute("data-filtro"));
    });
  });
})();
