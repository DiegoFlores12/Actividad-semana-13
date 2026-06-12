const formulario = document.getElementById("formularioContacto");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorMensaje = document.getElementById("errorMensaje");

const mensajeConfirmacion = document.getElementById("mensajeConfirmacion");

function mostrarError(campo, elementoError, texto) {
    campo.classList.remove("campo-correcto");
    campo.classList.add("campo-error");
    elementoError.textContent = texto;
}

function mostrarCorrecto(campo, elementoError) {
    campo.classList.remove("campo-error");
    campo.classList.add("campo-correcto");
    elementoError.textContent = "";
}

function validarCorreo(correoIngresado) {
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresionCorreo.test(correoIngresado);
}

function validarNombre() {
    const valorNombre = nombre.value.trim();

    if (valorNombre === "") {
        mostrarError(nombre, errorNombre, "El nombre es obligatorio.");
        return false;
    }

    mostrarCorrecto(nombre, errorNombre);
    return true;
}

function validarCampoCorreo() {
    const valorCorreo = correo.value.trim();

    if (valorCorreo === "") {
        mostrarError(correo, errorCorreo, "El correo electrónico es obligatorio.");
        return false;
    }

    if (!validarCorreo(valorCorreo)) {
        mostrarError(correo, errorCorreo, "Ingresa un correo válido. Ejemplo: usuario@correo.com");
        return false;
    }

    mostrarCorrecto(correo, errorCorreo);
    return true;
}

function validarMensaje() {
    const valorMensaje = mensaje.value.trim();

    if (valorMensaje === "") {
        mostrarError(mensaje, errorMensaje, "El mensaje es obligatorio.");
        return false;
    }

    mostrarCorrecto(mensaje, errorMensaje);
    return true;
}

function limpiarFormulario() {
    formulario.reset();

    nombre.classList.remove("campo-correcto", "campo-error");
    correo.classList.remove("campo-correcto", "campo-error");
    mensaje.classList.remove("campo-correcto", "campo-error");

    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorMensaje.textContent = "";
}

nombre.addEventListener("input", validarNombre);
correo.addEventListener("input", validarCampoCorreo);
mensaje.addEventListener("input", validarMensaje);

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    mensajeConfirmacion.textContent = "";

    const nombreValido = validarNombre();
    const correoValido = validarCampoCorreo();
    const mensajeValido = validarMensaje();

    if (nombreValido && correoValido && mensajeValido) {
        mensajeConfirmacion.textContent = "¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.";
        limpiarFormulario();
    }
});