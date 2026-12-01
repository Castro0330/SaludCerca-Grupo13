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
                const camposObligatorios = formularioCitas.querySelectorAll("[required]");
        let primerCampoVacio = null;

        for (const campo of camposObligatorios) {
            const aviso = document.getElementById(`error-${campo.id}`);
            const estaVacio = campo.validity.valueMissing || !campoTieneValor(campo.value);

            if (estaVacio) {
                mostrarMensaje(aviso, "Completa este campo.", "error");
                campo.setAttribute("aria-invalid", "true");

                if (primerCampoVacio === null) {
                    primerCampoVacio = campo;
                }
            } else {
                mostrarMensaje(aviso, "");
                campo.removeAttribute("aria-invalid");
            }
        }

        if (primerCampoVacio) {
            primerCampoVacio.focus();
            return;
        }
    });
}
