// pagina del carrito

function mostrarCarrito() {
    let carrito = leerCarrito();
    let html = "";
    let total = 0;
    let unidades = 0;

    for (let i = 0; i < carrito.length; i++) {
        let p = buscarProducto(carrito[i].id);
        let cantidad = carrito[i].cantidad;
        total = total + p.precio * cantidad;
        unidades = unidades + cantidad;

        html += `
            <div class="linea-carrito">
                <img src="${p.imagen}" alt="${p.nombre[idioma]}" width="500" height="500">
                <div>
                    <h3>${p.nombre[idioma]}</h3>
                    <p>${precioBonito(p.precio)}</p>
                </div>
                <div class="cantidad">
                    <button type="button" class="boton-icono" onclick="cambiarCantidad(${p.id}, -1)">-</button>
                    <span>${cantidad}</span>
                    <button type="button" class="boton-icono" onclick="cambiarCantidad(${p.id}, 1)">+</button>
                </div>
                <button type="button" class="eliminar" onclick="eliminar(${p.id})">${textos[idioma].eliminar}</button>
            </div>`;
    }

    if (carrito.length == 0) {
        html = `<p class="sin-resultados">${textos[idioma].carritoVacio}</p>`;
    }

    document.getElementById("lista-carrito").innerHTML = html;
    document.getElementById("unidades").textContent = unidades;
    document.getElementById("total").textContent = precioBonito(total);

    // si no hay nada no se puede comprar
    document.getElementById("boton-comprar").disabled = carrito.length == 0;
    document.getElementById("boton-vaciar").disabled = carrito.length == 0;
}

function cambiarCantidad(id, cambio) {
    let carrito = leerCarrito();
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].id == id) {
            carrito[i].cantidad = carrito[i].cantidad + cambio;
            // si llega a 0 lo quito
            if (carrito[i].cantidad == 0) {
                carrito.splice(i, 1);
            }
            break;
        }
    }
    guardarCarrito(carrito);
    mostrarCarrito();
}

function eliminar(id) {
    let carrito = leerCarrito();
    let nuevo = [];
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].id != id) {
            nuevo.push(carrito[i]);
        }
    }
    guardarCarrito(nuevo);
    mostrarCarrito();
}

document.getElementById("boton-vaciar").addEventListener("click", function () {
    guardarCarrito([]);
    mostrarCarrito();
});

// la compra es simulada, solo vacia el carrito y saca un mensaje
document.getElementById("boton-comprar").addEventListener("click", function () {
    let total = document.getElementById("total").textContent;
    guardarCarrito([]);
    mostrarCarrito();
    document.getElementById("mensaje-compra").textContent = textos[idioma].gracias + " " + total;
});

mostrarCarrito();
