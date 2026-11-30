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
            let error = "";

            if (!campoTieneValor(campo.value)) {
                error = "Este campo es obligatorio.";
            } else if (campo.id === "correo" && campo.validity.typeMismatch) {
                error = "Escribe un correo válido, como ana@example.com.";
            }

            const mensaje = document.getElementById(`error-${campo.id}`);
            mostrarMensaje(mensaje, error, "error");

            if (!error) {
                campo.setAttribute("aria-invalid", "false");
            } else {
                campo.setAttribute("aria-invalid", "true");
                if (!primerCampoInvalido) {
                    primerCampoInvalido = campo;
                }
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
