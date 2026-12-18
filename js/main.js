// codigo que usan todas las paginas

// ----- menu del movil -----
let botonMenu = document.getElementById("boton-menu");
let menu = document.getElementById("menu");

botonMenu.addEventListener("click", function () {
    menu.classList.toggle("abierto");
});


// ----- modo oscuro -----
let botonOscuro = document.getElementById("boton-oscuro");

// si ya estaba activado lo pongo al cargar la pagina
if (localStorage.getItem("oscuro") == "si") {
    document.body.classList.add("oscuro");
    botonOscuro.textContent = "☀";
}

botonOscuro.addEventListener("click", function () {
    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {
        localStorage.setItem("oscuro", "si");
        botonOscuro.textContent = "☀";
    } else {
        localStorage.setItem("oscuro", "no");
        botonOscuro.textContent = "☾";
    }
});


// ----- idioma -----
document.getElementById("boton-idioma").addEventListener("click", function () {
    if (idioma == "es") {
        idioma = "en";
    } else {
        idioma = "es";
    }
    localStorage.setItem("idioma", idioma);
    traducir();

    // vuelvo a pintar lo que se crea con javascript
    if (typeof mostrarProductos == "function") {
        mostrarProductos();
    }
    if (typeof mostrarCarrito == "function") {
        mostrarCarrito();
    }
});


// ----- carrito -----
// el carrito se guarda en localStorage como una lista de {id, cantidad}
function leerCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito"));
    if (carrito == null) {
        carrito = [];
    }
    return carrito;
}

function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
}

// numero que sale encima del icono del carrito
function actualizarContador() {
    let carrito = leerCarrito();
    let total = 0;
    for (let i = 0; i < carrito.length; i++) {
        total = total + carrito[i].cantidad;
    }
    document.getElementById("contador").textContent = total;
}

traducir();
actualizarContador();
