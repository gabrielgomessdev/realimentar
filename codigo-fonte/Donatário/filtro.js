function toggleFiltros() {
    const filtrosDiv = document.getElementById("filtros");
    filtrosDiv.style.display = filtrosDiv.style.display === "none" ? "block" : "none";
}

function aplicarFiltros() {
    const nomeFiltro = document.getElementById("pesquisaInput").value.toLowerCase();
    const tipoFiltro = document.getElementById("tipoSelect").value;
    const localFiltro = document.getElementById("localSelect").value;

    const kits = Array.from(document.querySelectorAll(".card"));

    kits.forEach(kit => {
        const nome = kit.getAttribute("data-nome").toLowerCase();
        const tipo = kit.getAttribute("data-tipo");
        const local = kit.getAttribute("data-local");

        const correspondeNome = nome.includes(nomeFiltro);
        const correspondeTipo = !tipoFiltro || tipo === tipoFiltro;
        const correspondeLocal = !localFiltro || local === localFiltro;

        if (correspondeNome && correspondeTipo && correspondeLocal) {
            kit.style.display = "block";
        } else {
            kit.style.display = "none";
        }
    });

    
}
function limparFiltros() {
    document.getElementById("pesquisaInput").value = "";
    document.getElementById("tipoSelect").value = "";
    document.getElementById("localSelect").value = "";

    aplicarFiltros();
}

