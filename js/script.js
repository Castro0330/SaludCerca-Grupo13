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
