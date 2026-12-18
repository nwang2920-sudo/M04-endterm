# Luméa Cosmetics

Proyecto End-Term de M04 (Lenguajes de marcas). Es la web de una tienda de dermocosmética hecha con HTML, CSS y JavaScript sin librerías.

- Web en Vercel: https://m04endterm.vercel.app/
- Repositorio: https://github.com/nwang2920-sudo/M04-endterm

![Inicio](./img/capturas/inicio.png)

## Planificación

| Requisito | Respuesta |
|---|---|
| **Temática** | Página web de negocio de una tienda online de dermocosmética y cuidado de la piel. |
| **Objetivo** | Que el usuario pueda ver el catálogo de productos, buscar y filtrar por tipo de piel, tipo de producto y precio, añadir productos al carrito y simular la compra. También puede consultar el índice UV de su ciudad y enviar una consulta con el formulario. |
| **Target** | Personas interesadas en el cuidado de la piel, sobre todo mujeres de 18 a 60 años. |
| **Alcance** | Nacional (España). |
| **Nombre del sitio** | Luméa Cosmetics |
| **Logo** | `img/logotipo.png` |
| **Paleta de colores** | Primario: lavanda pastel `#F1EDFC` · Secundario: lavanda suave `#B5AFD6` · Botones: morado `#5E4F9A` |
| **API externa** | Open-Meteo - `https://api.open-meteo.com/v1/forecast` (índice UV y temperatura) |
| **Tipografía principal** | Playfair Display. H1: 40px, H2: 32px, H3: 24px |
| **Tipografía secundaria** | Montserrat, 16px |
| **Repositorio GitHub** | https://github.com/nwang2920-sudo/M04-endterm |
| **Despliegue Vercel** | https://m04endterm.vercel.app/ |

<img class="logo-img" src="img/logotipo.png" alt="Luméa Cosmetics">

## Bocetos

Mapa del sitio:

![Mapa del sitio](./img/bocetos/mapa-del-sitio.png)

Esquema semántico de la página de inicio:

![Esquema semántico](./img/bocetos/esquema-semantico.png)

Boceto móvil:

![Boceto móvil](./img/bocetos/boceto-mobile.png)

Boceto escritorio:

![Boceto escritorio](./img/bocetos/boceto-desktop.png)

Diseño de la página de inicio:

![Diseño inicio](./img/bocetos/boceto-desktop-inicio.png)

## Estructura de carpetas

```
/
├── index.html
├── sobre_nosotros.html
├── contacto.html
├── carrito.html
├── README.md
├── css/
│   ├── reset.css
│   └── styles.css
├── js/
│   ├── idioma.js      (textos en español e inglés)
│   ├── productos.js   (lista de productos)
│   ├── main.js        (menú, modo oscuro, idioma y contador del carrito)
│   ├── catalogo.js    (buscador, filtros y paginación)
│   ├── api.js         (índice UV con Open-Meteo)
│   ├── carrito.js
│   └── contacto.js    (validación del formulario)
└── img/
    ├── logo.svg
    ├── bocetos/
    └── capturas/
```

## Cómo funciona

**Cabecera.** Tiene el logo, el menú (la página en la que estás sale marcada), el botón de idioma ES/EN, el botón de modo oscuro y el carrito con el número de productos. En el móvil el menú se abre con el botón ☰. El idioma y el modo oscuro se guardan en localStorage para que no se pierdan al cambiar de página.

| Inglés y modo oscuro | Móvil con el menú abierto |
|---|---|
| ![Inglés y modo oscuro](./img/capturas/ingles-oscuro.png) | ![Móvil](./img/capturas/movil.png) |

**Inicio.** Los productos se cargan con JavaScript. Se pueden buscar por nombre y filtrar por tipo de piel, tipo de producto y precio máximo, y la lista cambia sin recargar la página. Salen 4 productos por página y se cambia de página con los puntos de abajo. El panel de filtros se puede ocultar y mostrar con un botón (en el móvil empieza oculto). Al pulsar "Añadir al carrito" el botón se pone verde y sube el contador.

![Filtros](./img/capturas/filtros.png)

Más abajo hay una tabla con una rutina de mañana y noche y una sección que consulta el índice UV de la ciudad que elijas con la API de Open-Meteo. Uso `fetch` con `async/await` y `try...catch`. Mientras carga sale "Cargando datos..." y si falla sale un mensaje de error.

![API](./img/capturas/api.png)

**Sobre nosotros.** Quiénes somos, misión, visión y valores.

**Contacto.** Datos de contacto y un formulario con nombre, correo, un select con el motivo, el mensaje y la casilla de privacidad. Mientras escribes se comprueba cada campo: si está mal se pone el borde rojo y sale el error, y si está bien se pone verde. El botón de enviar está desactivado hasta que todo está bien.

![Formulario](./img/capturas/formulario.png)

**Carrito.** Muestra los productos añadidos. Se pueden sumar o restar unidades, eliminar productos y vaciar el carrito. Calcula el total y el botón de finalizar compra simula la compra.

![Carrito](./img/capturas/carrito.png)

## Validación y navegadores

He validado el HTML y el CSS con el validador del W3C y no da errores. He probado la web en Chrome, Firefox y Edge:

| Chrome | Firefox | Edge |
|---|---|---|
| ![Chrome](./img/capturas/navegador-chrome.png) | ![Firefox](./img/capturas/navegador-firefox.png) | ![Edge](./img/capturas/navegador-edge.png) |

## Despliegue

El repositorio está conectado con Vercel, así que cuando hago push a `main` la web se actualiza sola.

## Declaración de uso de IA

- **ChatGPT:** para generar las imágenes de los productos, el logotipo y los iconos, y para ideas del diseño.
- **Claude:** me ha ayudado a escribir parte del código JavaScript y del CSS responsive, a hacer los bocetos y a corregir errores de validación.
