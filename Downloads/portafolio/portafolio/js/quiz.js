/* Quiz interactivo de gramática en inglés
   Arma las preguntas desde un arreglo, corrige las respuestas, muestra
   una explicación por pregunta y calcula el puntaje. */
(function () {
  "use strict";

  var preguntas = [
    {
      texto: "Look! The students ___ a game on the board.",
      opciones: ["are playing", "play", "had played"],
      correcta: 0,
      explicacion: "“Look!” indica que la acción ocurre ahora: Present Continuous."
    },
    {
      texto: "She ___ her homework yet.",
      opciones: ["isn’t finish", "hasn’t finished", "didn’t finished"],
      correcta: 1,
      explicacion: "“Yet” se usa con Present Perfect: has / hasn’t + participio."
    },
    {
      texto: "When I arrived, the class ___ already started.",
      opciones: ["has", "was", "had"],
      correcta: 2,
      explicacion: "Una acción pasada anterior a otra pasada usa Past Perfect: had + participio."
    },
    {
      texto: "At this moment, I ___ to music.",
      opciones: ["listen", "am listening", "have listened"],
      correcta: 1,
      explicacion: "“At this moment” pide Present Continuous: am / is / are + -ing."
    },
    {
      texto: "They ___ the activity before the bell rang.",
      opciones: ["had finished", "are finishing", "have finished"],
      correcta: 0,
      explicacion: "“Before the bell rang” marca un pasado anterior: Past Perfect."
    }
  ];

  var contenedor = document.getElementById("quiz");
  var botonRevisar = document.getElementById("btn-revisar");
  var botonReiniciar = document.getElementById("btn-reiniciar");
  var aviso = document.getElementById("aviso-quiz");
  var resultado = document.getElementById("resultado");

  if (!contenedor || !botonRevisar || !botonReiniciar) {
    return;
  }

  function crearQuiz() {
    contenedor.innerHTML = "";
    aviso.textContent = "";
    resultado.textContent = "";

    preguntas.forEach(function (pregunta, indice) {
      var grupo = document.createElement("fieldset");
      grupo.className = "pregunta";

      var leyenda = document.createElement("legend");
      leyenda.lang = "en";
      leyenda.textContent = indice + 1 + ". " + pregunta.texto;
      grupo.appendChild(leyenda);

      pregunta.opciones.forEach(function (opcion, numero) {
        var etiqueta = document.createElement("label");
        etiqueta.className = "opcion";
        etiqueta.lang = "en";

        var radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "pregunta" + indice;
        radio.value = String(numero);

        etiqueta.appendChild(radio);
        etiqueta.appendChild(document.createTextNode(opcion));
        grupo.appendChild(etiqueta);
      });

      var retro = document.createElement("p");
      retro.className = "retro";
      retro.id = "retro" + indice;
      grupo.appendChild(retro);

      contenedor.appendChild(grupo);
    });
  }

  function revisar() {
    var puntaje = 0;
    var sinResponder = 0;

    // Primero se controla que todas las preguntas tengan respuesta
    preguntas.forEach(function (pregunta, indice) {
      if (!document.querySelector('input[name="pregunta' + indice + '"]:checked')) {
        sinResponder++;
      }
    });

    if (sinResponder > 0) {
      aviso.textContent =
        sinResponder === 1
          ? "Falta responder 1 pregunta."
          : "Faltan responder " + sinResponder + " preguntas.";
      return;
    }

    aviso.textContent = "";

    preguntas.forEach(function (pregunta, indice) {
      var elegida = document.querySelector('input[name="pregunta' + indice + '"]:checked');
      var retro = document.getElementById("retro" + indice);
      var acierto = Number(elegida.value) === pregunta.correcta;

      if (acierto) {
        puntaje++;
        retro.className = "retro correcta";
        retro.textContent = "Correcto. " + pregunta.explicacion;
      } else {
        retro.className = "retro incorrecta";
        retro.textContent =
          "Incorrecto. La respuesta es “" + pregunta.opciones[pregunta.correcta] + "”. " + pregunta.explicacion;
      }
    });

    var mensaje = puntaje === preguntas.length ? "¡Excelente!" : puntaje >= 3 ? "¡Muy bien!" : "Seguí practicando.";
    resultado.textContent = "Tu puntaje: " + puntaje + " de " + preguntas.length + ". " + mensaje;
  }

  botonRevisar.addEventListener("click", revisar);
  botonReiniciar.addEventListener("click", crearQuiz);

  crearQuiz();
})();
