// consulta el indice UV con la API de Open-Meteo
// https://api.open-meteo.com/v1/forecast

let resultadoUv = document.getElementById("resultado-uv");

async function consultarUv() {
    let coordenadas = document.getElementById("ciudad").value.split(",");
    let url = "https://api.open-meteo.com/v1/forecast?latitude=" + coordenadas[0] +
        "&longitude=" + coordenadas[1] +
        "&current=temperature_2m&daily=uv_index_max&timezone=Europe%2FMadrid&forecast_days=1";

    // mensaje mientras carga
    resultadoUv.className = "";
    resultadoUv.textContent = textos[idioma].cargando;

    try {
        let respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error("Error " + respuesta.status);
        }
        let datos = await respuesta.json();

        let uv = Math.round(datos.daily.uv_index_max[0]);
        let temperatura = Math.round(datos.current.temperature_2m);

        // consejo segun el indice UV
        let consejo;
        if (uv < 3) {
            consejo = textos[idioma].uvBajo;
        } else if (uv < 6) {
            consejo = textos[idioma].uvMedio;
        } else if (uv < 8) {
            consejo = textos[idioma].uvAlto;
        } else {
            consejo = textos[idioma].uvMuyAlto;
        }

        resultadoUv.innerHTML = `
            <p class="dato-uv">${textos[idioma].uvMaximo}: ${uv} · ${temperatura} °C</p>
            <p>${consejo}</p>`;
    } catch (error) {
        console.log(error);
        resultadoUv.className = "error";
        resultadoUv.textContent = textos[idioma].errorApi;
    }
}

document.getElementById("form-uv").addEventListener("submit", function (e) {
    e.preventDefault();
    consultarUv();
});

consultarUv();
