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
    const confirmacion = formularioCitas.querySelector("#confirmacion-cita");
    const camposObligatorios = formularioCitas.querySelectorAll("[required]");

    formularioCitas.addEventListener("submit", (evento) => {
        evento.preventDefault();
        mostrarMensaje(confirmacion, "");
        let primerCampoInvalido = null;

        for (const campo of camposObligatorios) {
            const aviso = document.getElementById("error-" + campo.id);
            const estaVacio = campo.validity.valueMissing || !campoTieneValor(campo.value);
            let error = "";

            if (estaVacio) {
                error = "Completa este campo.";
            } else if (campo.id === "correo" && campo.validity.typeMismatch) {
                error = "Escribe un correo válido, como ana@example.com.";
            }

            mostrarMensaje(aviso, error, "error");
            if (error) {
                campo.setAttribute("aria-invalid", "true");
                primerCampoInvalido ??= campo;
            } else {
                campo.removeAttribute("aria-invalid");
            }
        }

        if (primerCampoInvalido) {
            primerCampoInvalido.focus();
            return;
        }

        mostrarMensaje(
            confirmacion,
            "Simulación completada. No se envió ninguna solicitud de cita.",
            "exito"
        );
    });

    formularioCitas.addEventListener("input", () => {
        mostrarMensaje(confirmacion, "");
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
            const textoResultados = resultados === 1
        ? "Se encontró 1 especialidad."
        : `Se encontraron ${resultados} especialidades.`;
    mostrarMensaje(mensajeBusqueda, textoResultados);
        }
    });
}

