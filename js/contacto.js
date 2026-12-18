// validacion del formulario de contacto mientras se escribe

let formulario = document.getElementById("formulario");
let nombre = document.getElementById("nombre");
let email = document.getElementById("email");
let motivo = document.getElementById("motivo");
let mensaje = document.getElementById("mensaje");
let privacidad = document.getElementById("privacidad");
let botonEnviar = document.getElementById("boton-enviar");

function nombreBien() {
    return nombre.value.trim().length >= 3;
}

function emailBien() {
    let patron = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    return patron.test(email.value);
}

function motivoBien() {
    return motivo.value != "";
}

function mensajeBien() {
    return mensaje.value.trim().length >= 10;
}

// pone el borde verde o rojo y el texto del error
function marcar(campo, correcto, idError, textoError) {
    let error = document.getElementById(idError);
    if (correcto) {
        campo.classList.add("correcto");
        campo.classList.remove("incorrecto");
        error.textContent = "";
    } else {
        campo.classList.add("incorrecto");
        campo.classList.remove("correcto");
        error.textContent = textos[idioma][textoError];
    }
}

// el boton de enviar solo se activa si todo esta bien
function comprobarBoton() {
    if (nombreBien() && emailBien() && motivoBien() && mensajeBien() && privacidad.checked) {
        botonEnviar.disabled = false;
    } else {
        botonEnviar.disabled = true;
    }
}

nombre.addEventListener("input", function () {
    marcar(nombre, nombreBien(), "error-nombre", "errorNombre");
    comprobarBoton();
});

email.addEventListener("input", function () {
    marcar(email, emailBien(), "error-email", "errorEmail");
    comprobarBoton();
});

motivo.addEventListener("change", function () {
    marcar(motivo, motivoBien(), "error-motivo", "errorMotivo");
    comprobarBoton();
});

mensaje.addEventListener("input", function () {
    marcar(mensaje, mensajeBien(), "error-mensaje", "errorMensaje");
    comprobarBoton();
});

privacidad.addEventListener("change", comprobarBoton);

// no hay servidor, asi que solo enseño un mensaje
formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("mensaje-ok").textContent = textos[idioma].enviado;
    formulario.reset();
    nombre.classList.remove("correcto");
    email.classList.remove("correcto");
    motivo.classList.remove("correcto");
    mensaje.classList.remove("correcto");
    comprobarBoton();
});
