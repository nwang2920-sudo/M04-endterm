// catalogo de la pagina de inicio: filtros, buscador y paginacion

let paginaActual = 1;
let productosPorPagina = 4;

let formFiltros = document.getElementById("form-filtros");
let botonFiltros = document.getElementById("boton-filtros");
let precio = document.getElementById("precio");

// devuelve los valores de los checkbox marcados
function checkMarcados(nombre) {
    let marcados = [];
    let checks = document.querySelectorAll("input[name='" + nombre + "']");
    for (let i = 0; i < checks.length; i++) {
        if (checks[i].checked) {
            marcados.push(checks[i].value);
        }
    }
    return marcados;
}

// aplica el buscador y los filtros
function filtrar() {
    let texto = document.getElementById("buscador").value.toLowerCase();
    let pieles = checkMarcados("piel");
    let categorias = checkMarcados("categoria");
    let resultado = [];

    for (let i = 0; i < productos.length; i++) {
        let p = productos[i];
        let nombre = p.nombre[idioma].toLowerCase();

        if (!nombre.includes(texto)) {
            continue;
        }
        if (pieles.length > 0 && !pieles.includes(p.piel)) {
            continue;
        }
        if (categorias.length > 0 && !categorias.includes(p.categoria)) {
            continue;
        }
        if (p.precio > precio.value) {
            continue;
        }
        resultado.push(p);
    }
    return resultado;
}

function mostrarProductos() {
    let lista = filtrar();
    let totalPaginas = Math.ceil(lista.length / productosPorPagina);
    if (paginaActual > totalPaginas) {
        paginaActual = 1;
    }

    // solo pinto los productos de la pagina actual
    let inicio = (paginaActual - 1) * productosPorPagina;
    let fin = inicio + productosPorPagina;
    let html = "";

    for (let i = inicio; i < fin && i < lista.length; i++) {
        let p = lista[i];
        html += `
            <article class="producto">
                <img src="${p.imagen}" alt="${p.nombre[idioma]}" width="500" height="500">
                <div>
                    <p class="etiqueta">${textos[idioma][p.categoria]} · ${textos[idioma][p.piel]}</p>
                    <h3>${p.nombre[idioma]}</h3>
                    <p class="precio">${precioBonito(p.precio)}</p>
                    <button type="button" class="boton" onclick="anadir(${p.id}, this)">${textos[idioma].anadir}</button>
                </div>
            </article>`;
    }

    if (lista.length == 0) {
        html = `<p class="sin-resultados">${textos[idioma].sinResultados}</p>`;
    }

    document.getElementById("lista-productos").innerHTML = html;
    document.getElementById("num-resultados").textContent = lista.length + " " + textos[idioma].encontrados;

    // botones de la paginacion
    let puntos = "";
    for (let i = 1; i <= totalPaginas; i++) {
        let clase = "punto";
        if (i == paginaActual) {
            clase = "punto activo";
        }
        puntos += `<button type="button" class="${clase}" onclick="cambiarPagina(${i})" aria-label="Página ${i}"></button>`;
    }
    document.getElementById("paginacion").innerHTML = puntos;
}

function cambiarPagina(numero) {
    paginaActual = numero;
    mostrarProductos();
}

// añade un producto al carrito
function anadir(id, boton) {
    let carrito = leerCarrito();
    let encontrado = false;

    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].id == id) {
            carrito[i].cantidad++;
            encontrado = true;
        }
    }
    if (!encontrado) {
        carrito.push({ id: id, cantidad: 1 });
    }
    guardarCarrito(carrito);

    // el boton se pone verde un segundo
    boton.textContent = textos[idioma].anadido;
    boton.classList.add("anadido");
    setTimeout(function () {
        boton.textContent = textos[idioma].anadir;
        boton.classList.remove("anadido");
    }, 1000);
}

// cada vez que cambia algo del formulario se vuelve a filtrar
formFiltros.addEventListener("input", function () {
    document.getElementById("valor-precio").textContent = precio.value;
    paginaActual = 1;
    mostrarProductos();
});

document.getElementById("boton-limpiar").addEventListener("click", function () {
    formFiltros.reset();
    document.getElementById("valor-precio").textContent = precio.value;
    mostrarProductos();
});

// boton para mostrar u ocultar los filtros
botonFiltros.addEventListener("click", function () {
    formFiltros.classList.toggle("oculto");
    if (formFiltros.classList.contains("oculto")) {
        botonFiltros.dataset.i18n = "mostrar";
    } else {
        botonFiltros.dataset.i18n = "ocultar";
    }
    botonFiltros.textContent = textos[idioma][botonFiltros.dataset.i18n];
});

// en el movil los filtros empiezan cerrados
if (window.innerWidth < 1024) {
    botonFiltros.click();
}

mostrarProductos();
