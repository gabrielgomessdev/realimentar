function toggleFiltros() {
    const filtrosDiv = document.getElementById("filtros");
    filtrosDiv.style.display = filtrosDiv.style.display === "none" ? "block" : "none";
}

function aplicarFiltros() {
    const cidadeFiltro = document.getElementById("pesquisaInput").value.toLowerCase();
    const entregaFiltro = document.getElementById("pesquisaInputEntrega").value.toLowerCase();
    const validadeFiltro = document.getElementById("validadeSelect").value;

    const container = document.getElementById("doacao-container");
    const cards = container.children;

    for (let card of cards) {
        const cidade = card.querySelector(".exibicaoCidadeDoacao")?.innerText.toLowerCase() || "";
        const cidadeEntrega = card.querySelector(".exibicaoCidadeEntrega")?.innerText.toLowerCase() || "";
        const validadeTexto = card.querySelector(".exibicaoValidadeDoacao")?.innerText || "";

        const correspondeCidade = cidade.includes(cidadeFiltro);
        const correspondeCidadeEntrega = cidadeEntrega.includes(entregaFiltro);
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
                case "27":
                    correspondeValidade = diasRestantes <= 27;
                    break;
                case "28":
                    correspondeValidade = diasRestantes > 28;
                    break;
            }
        }

        if (correspondeCidade && correspondeCidadeEntrega && correspondeValidade) {
            card.style.display = "grid";
        } else {
            card.style.display = "none";
        }
    }
}

function limparFiltros() {
    document.getElementById("pesquisaInput").value = "";
    document.getElementById("pesquisaInputEntrega").value = "";
    document.getElementById("validadeSelect").value = "";
    
    aplicarFiltros();

    document.getElementById("aviso-sem-doacoes").style.display = "none";
}

window.addEventListener("DOMContentLoaded", () => {
    const pesquisaInput = document.getElementById("pesquisaInput");
    pesquisaInput.addEventListener("input", aplicarFiltros);
    const pesquisaInputEntrega = document.getElementById("pesquisaInputEntrega");
    pesquisaInputEntrega.addEventListener("input", aplicarFiltros);
});
