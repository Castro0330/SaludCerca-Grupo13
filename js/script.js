// SaludCerca - Fase 2: interactividad con JavaScript.

function normalizarTexto(texto) {
    return texto
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{M}/gu, "");
}

function campoTieneValor(valor) {
    return valor.trim().length > 0;
}

function mostrarMensaje(elemento, mensaje, tipo = "info") {
    if (!elemento) {
        return;
    }

    elemento.textContent = mensaje;

    if (mensaje === "") {
        elemento.removeAttribute("data-tipo");
        return;
    }

    elemento.dataset.tipo = tipo;
}
const formularioCitas = document.querySelector("#formulario-citas");

if (formularioCitas) {
    formularioCitas.addEventListener("submit", (evento) => {
        evento.preventDefault();
    });
}
// Buscador de especialidades - Gregorio Ruiz
const buscadorEspecialidad = document.querySelector("#buscar-especialidad");
const mensajeBusqueda = document.querySelector("#mensaje-busqueda");
const listaEspecialidades = document.querySelector("#especialidades ul");

if (buscadorEspecialidad && mensajeBusqueda && listaEspecialidades) {
    const especialidades = listaEspecialidades.querySelectorAll("li");

    buscadorEspecialidad.addEventListener("input", () => {
        const busqueda = normalizarTexto(buscadorEspecialidad.value);
        let resultados = 0;

        especialidades.forEach((especialidad) => {
            const nombre = normalizarTexto(especialidad.textContent);
            const coincide = nombre.includes(busqueda);

            especialidad.hidden = !coincide;

            if (coincide) {
                resultados++;
            }
        });

        if (busqueda === "") {
            mostrarMensaje(mensajeBusqueda, "");
        } else if (resultados === 0) {
            mostrarMensaje(
                mensajeBusqueda,
                "No se encontraron especialidades.",
                "error"
            );
        } else {
            mostrarMensaje(
                mensajeBusqueda,
                `Se encontraron ${resultados} especialidad(es).`
            );
        }
    });
}

