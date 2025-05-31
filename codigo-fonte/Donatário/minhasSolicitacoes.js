document.addEventListener("DOMContentLoaded", function () {
    const solicitacoes = JSON.parse(localStorage.getItem('solicitacoes')) || [];
    const main = document.querySelector('main');

    if (solicitacoes.length === 0) {
        const mensagem = document.createElement('p');
        mensagem.className = 'text-center mt-5';
        mensagem.textContent = 'Nenhuma solicitação encontrada.';
        main.appendChild(mensagem);
        return;
    }

    solicitacoes.forEach((item) => {
        let status = '';
        if (item.situacaoPedido === 'aguardando_aprovacao') {
            status = 'Aguardando aprovação pelo doador.';
        } else if (item.situacaoPedido === 'retirada') {
            status = 'Aguardando retirada ou entrega.';
        } else if (item.situacaoPedido === 'finalizada') {
            status = 'Doação finalizada com sucesso.';
        }

        const ultimaAtualizacao = new Date(item.dataPedido).toLocaleDateString();

        const card = document.createElement('div');
        card.className = 'card mb-3';
        card.innerHTML = `
        <div class="row g-0">
            <div class="col-md-4">
                <img src="${item.doacoes.imagem}" class="imagemCard img-fluid" alt="${item.doacoes.titulo}">
            </div>
            <div class="col-md-8">
                <div class="card-body">
                    <h5 class="card-title">${item.doacoes.titulo}</h5>
                    <p class="card-text">Status: ${status}</p>
                    <p class="card-text1"><small class="text-body-secondary">Última atualização: ${ultimaAtualizacao}</small></p>
                    <div class="button-grid">
                        ${gerarBotoesPorStatus(status)}
                    </div>
                </div>
            </div>
        </div>
        `;
        main.appendChild(card);
    });

    function gerarBotoesPorStatus(status) {
        if (status === 'Aguardando aprovação pelo doador.') {
            return `<button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#cancelModal">Cancelar solicitação</button>`;
        } else if (status === 'Aguardando retirada ou entrega.') {
            return `
                <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#instrucoesModal">Instruções de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm">Solicitar voluntário</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#confirmModal">Confirmar recebimento</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#cancelModal">Cancelar solicitação</button>
            `;
        } else if (status === 'Doação finalizada com sucesso.') {
            return `
                <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#comprovanteModal">Comprovante de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#problemModal">Relatar um problema</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#ratingModal">Avaliar</button>
            `;
        }
        return '';
    }
});
