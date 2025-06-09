document.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    const donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
        ? usuarioLogado.cpfUser
        : usuarioLogado.cnpjUser;

    const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    const main = document.querySelector('main');
    let encontrouSolicitacoes = false;

    doacoes.forEach(doacao => {
        if (!doacao.pedidos) return;

        const pedidosArray = Array.isArray(doacao.pedidos)
            ? doacao.pedidos
            : [doacao.pedidos];

        pedidosArray.forEach(pedido => {
            if (pedido.identificacaoSolicitante !== donatarioLogado) return;
            if (pedido.situacaoPedido === 'recusado') return;

            encontrouSolicitacoes = true;

            const statusMap = {
                realizado : 'Aguardando aprovação pelo doador.',
                aceito    : 'Aguardando retirada ou entrega.',
                retirada  : 'Aguardando retirada ou entrega.',
                finalizada: 'Doação finalizada com sucesso.'
            };

            const statusTexto = statusMap[pedido.situacaoPedido] || 'Status indefinido';
            const ultimaAtualizacao = new Date(pedido.dataPedido).toLocaleDateString('pt-BR');

            const card = document.createElement('div');
            card.className = 'card mb-3';
            card.innerHTML = `
                <div class="row g-0">
                    <div class="col-md-4">
                        <img src="${doacao.imagem}" class="imagemCard img-fluid" alt="${doacao.titulo}">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h5 class="card-title">${doacao.titulo}</h5>
                            <p class="card-text">Status: ${statusTexto}</p>
                            <p class="card-text1">
                                <small class="text-body-secondary">
                                    Última atualização: ${ultimaAtualizacao}
                                </small>
                            </p>
                            <div class="button-grid">
                                ${gerarBotoesPorStatus(pedido.situacaoPedido, doacao.titulo)}
                            </div>
                        </div>
                    </div>
                </div>`;
            main.appendChild(card);
        });
    });

    if (!encontrouSolicitacoes) {
        const msg = document.createElement('p');
        msg.className = 'text-center mt-5';
        msg.textContent = 'Nenhuma solicitação encontrada.';
        main.appendChild(msg);
    }
});

// Função para geração de botões conforme o status do pedido
function gerarBotoesPorStatus(situacao, tituloDoacao) {
    switch (situacao) {
        case 'realizado':
            return `<button type="button" class="btn btn-primary btn-sm" onclick="cancelarSolicitacao('${tituloDoacao}')">Cancelar solicitação</button>`;
        case 'aceito':
        case 'retirada':
            return `
                <button type="button" class="btn btn-primary btn-sm">Instruções de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm">Solicitar voluntário</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="confirmarRecebimento('${tituloDoacao}')">Confirmar recebimento</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="cancelarSolicitacao('${tituloDoacao}')">Cancelar solicitação</button>`;
        case 'finalizada':
            return `
                <button type="button" class="btn btn-primary btn-sm">Comprovante de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm">Relatar um problema</button>
                <button type="button" class="btn btn-secondary btn-sm">Avaliar</button>`;
        default:
            return '';
    }
}

// Corrige a função de confirmação para atualizar também o localStorage corretamente
function confirmarRecebimento(tituloDoacao) {
    if (!confirm('Você confirma que recebeu essa doação?')) return;

    const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    const donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
        ? usuarioLogado.cpfUser
        : usuarioLogado.cnpjUser;

    const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    const doacao = doacoes.find(d => d.titulo === tituloDoacao);
    if (!doacao || !doacao.pedidos) return;

    const pedidosArray = Array.isArray(doacao.pedidos) ? doacao.pedidos : [doacao.pedidos];
    const pedido = pedidosArray.find(p => p.identificacaoSolicitante === donatarioLogado);
    if (!pedido) return;

    pedido.situacaoPedido = 'finalizada';
    doacao.confirmacaoDonatario = true;

    // Verifica se a doação pode ser marcada como finalizada para o doador
    if (doacao.confirmacaoDoador || doacao.voluntario === false) {
        doacao.status = 'Doação finalizada';
        doacao.situacao = 'concluída';
    }

    localStorage.setItem('doacoes', JSON.stringify(doacoes));
    alert('Recebimento confirmado! O doador agora poderá concluir a doação.');
    location.reload();
}
