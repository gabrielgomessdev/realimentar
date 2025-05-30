document.addEventListener("DOMContentLoaded", function() {
    const solicitacoes = JSON.parse(localStorage.getItem('solicitacoesDonatario')) || [];
    const main = document.querySelector('main');

    if (solicitacoes.length === 0) {
        const mensagem = document.createElement('p');
        mensagem.className = 'text-center mt-5';
        mensagem.textContent = 'Nenhuma solicitação encontrada.';
        main.appendChild(mensagem);
        return;
    }

    solicitacoes.forEach((item, index) => {
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="row g-0">
            <div class="col-md-4">
                <img src="${item.imagem}" class="imagemCard" alt="${item.nome}">
            </div>
            div class="col-md-8">
                <div class="card-body">
                    <h5 class="card-title">${item.nome}</h5>
                    <p class="card-text">Status: ${item.status}</p>
                    <p class="card-text1"><small class="text-body-secondary"> Útima atualização ${item.ultimaAtualizacao}</small></p>
                    <div class="button-grid">
                      ${gerarBotoesPorStatus(item.status)}
                    </div>
                </div>
            </div>
        </div>
        `;
        main.appendChild(card);
    });

    function gerarBotoesPorStatus(status) {
        if (status.includes('aprovação')) {
            return `<button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#cancelModal"> Cancelar solicitação</button>`;

        } else if (status.includes('retirada') || status.includes('entrega')) {
            return `<button type="button" class="btn btn-primary btn-sm">Instruções de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm">Solicitar voluntário</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#confirmModal">Confirmar recebimento</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#cancelModal">Cancelar solicitação</button>
            `;
        } else if (status.includes('finalizada')) {
            return `
                <button type="button" class="btn btn-primary btn-sm">Comprovante de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#problemModal">Relatar um problema</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#ratingModal">Avaliar</button>
            `;
        }
        return '';
    }
});
