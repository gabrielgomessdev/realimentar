function toggleFiltros() {
    const filtrosDiv = document.getElementById("filtros");
    filtrosDiv.style.display = filtrosDiv.style.display === "none" ? "block" : "none";
}

function aplicarFiltros() {
    const nomeFiltro = document.getElementById("pesquisaInput").value.toLowerCase();
    const tipoFiltro = document.getElementById("tipoSelect").value;
    const localFiltro = document.getElementById("localSelect").value;
    const validadeFiltro = document.getElementById("validadeSelect").value;

    const container = document.getElementById("container-doacoes");
    const cards = container.children;

    for (let card of cards) {
        const titulo = card.querySelector(".exibicaoTituloDoacao")?.innerText.toLowerCase() || "";
        const categoria = card.querySelector(".exibicaoCategoriaDoacao")?.innerText.toLowerCase() || "";
        const cidade = card.querySelector(".exibicaoCidadeOrigem")?.innerText.toLowerCase() || "";
        const validadeTexto = card.querySelector(".exibicaoValidadeDoacao")?.innerText || "";

        const correspondeNome = titulo.includes(nomeFiltro);
        const correspondeTipo = !tipoFiltro || categoria.includes(tipoFiltro);
        const correspondeLocal = !localFiltro || cidade.includes(localFiltro.toLowerCase());
        let correspondeValidade = true;

        if (validadeFiltro && validadeTexto.includes("/")) {
            const dataValidade = validadeTexto.split(":")[1].trim();
            const partes = dataValidade.split("/");
            const data = new Date(`${partes[2]}-${partes[1]}-${partes[0]}`);
            const hoje = new Date();
            const diasRestantes = Math.floor((data - hoje) / (1000 * 60 * 60 * 24));

            switch (validadeFiltro) {
                case "7":
                    correspondeValidade = diasRestantes <= 7;
                    break;
                case "14":
                    correspondeValidade = diasRestantes <= 14;
                    break;
                case "21":
                    correspondeValidade = diasRestantes <= 21;
                    break;
                case "28":
                    correspondeValidade = diasRestantes > 28;
                    break;
            }
        }

        if (correspondeNome && correspondeTipo && correspondeLocal && correspondeValidade) {
            card.style.display = "grid";
        } else {
            card.style.display = "none";
        }
    }
}

function limparFiltros() {
    document.getElementById("pesquisaInput").value = "";
    document.getElementById("tipoSelect").value = "";
    document.getElementById("localSelect").value = "";
    document.getElementById("validadeSelect").value = "";
    aplicarFiltros();
}

// Popula automaticamente as localidades no select (sem fixar valores)
window.addEventListener("DOMContentLoaded", () => {
    const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
    const selectLocal = document.getElementById("localSelect");
    const localidadesUnicas = [...new Set(doacoes.map(d => d.cidadeOrigem?.toLowerCase()))].filter(Boolean);

    localidadesUnicas.forEach(local => {
        const opt = document.createElement("option");
        opt.value = local;
        opt.textContent = local[0].toUpperCase() + local.slice(1);
        selectLocal.appendChild(opt);
    });

    const pesquisaInput = document.getElementById("pesquisaInput");
    pesquisaInput.addEventListener("input", aplicarFiltros);
});
