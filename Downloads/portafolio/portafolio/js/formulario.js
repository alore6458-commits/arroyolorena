/* Validador del formulario de contacto
   - Valida cada campo al salir de él y todos al enviar.
   - Muestra mensajes de error junto a cada campo.
   - Cuenta los caracteres del mensaje en tiempo real.
   - Como el sitio no tiene servidor, el envío se simula con un mensaje de éxito. */
(function () {
  "use strict";

  var formulario = document.getElementById("form-contacto");

  if (!formulario) {
    return;
  }

  var reglas = {
    nombre: {
      valido: function (valor) {
        return valor.trim().length >= 3;
      },
      mensaje: "Escribí tu nombre y apellido (mínimo 3 letras)."
    },
    email: {
      valido: function (valor) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim());
      },
      mensaje: "Ingresá un correo válido, por ejemplo nombre@correo.com."
    },
    asunto: {
      valido: function (valor) {
        return valor !== "";
      },
      mensaje: "Elegí el motivo de tu consulta."
    },
    mensaje: {
      valido: function (valor) {
        var largo = valor.trim().length;
        return largo >= 20 && largo <= 500;
      },
      mensaje: "El mensaje debe tener entre 20 y 500 caracteres."
    }
  };

  var campoMensaje = document.getElementById("mensaje");
  var contador = document.getElementById("contador");
  var exito = document.getElementById("exito");

  function validarCampo(id) {
    var campo = document.getElementById(id);
    var error = document.getElementById("error-" + id);
    var esValido = reglas[id].valido(campo.value);

    error.textContent = esValido ? "" : reglas[id].mensaje;
    campo.setAttribute("aria-invalid", esValido ? "false" : "true");
    return esValido;
  }

  function actualizarContador() {
    contador.textContent = campoMensaje.value.length + " / 500 caracteres";
  }

  // Validación al salir de cada campo
  Object.keys(reglas).forEach(function (id) {
    document.getElementById(id).addEventListener("blur", function () {
      validarCampo(id);
    });
  });

  campoMensaje.addEventListener("input", actualizarContador);

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    exito.hidden = true;

    var primerError = null;

    Object.keys(reglas).forEach(function (id) {
      if (!validarCampo(id) && primerError === null) {
        primerError = document.getElementById(id);
      }
    });

    if (primerError) {
      primerError.focus();
      return;
    }

    var nombre = document.getElementById("nombre").value.trim();
    exito.textContent =
      "¡Gracias, " + nombre + "! Tu mensaje pasó la validación. " +
      "(En este sitio de práctica el mensaje no se envía a ningún servidor.)";
    exito.hidden = false;

    formulario.reset();
    actualizarContador();
  });
})();
