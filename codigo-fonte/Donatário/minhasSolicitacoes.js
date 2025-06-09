document.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    const donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
        ? usuarioLogado.cpfUser
        : usuarioLogado.cnpjUser;

    const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    const main = document.querySelector('main');
    let encontrouSolicitacoes = false;

    doacoes.forEach((doacao, index) => {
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
                                ${gerarBotoesPorStatus(pedido.situacaoPedido, doacao.titulo, index)}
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

function gerarBotoesPorStatus(situacao, tituloDoacao, indexDoacao) {
    switch (situacao) {
        case 'realizado':
            return `<button type="button" class="btn btn-primary btn-sm" onclick="cancelarSolicitacao('${tituloDoacao}')">Cancelar solicitação</button>`;
        case 'aceito':
        case 'retirada':
            return `
                <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#modalEntrega_${indexDoacao}">Instruções de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="solicitarVoluntario(${indexDoacao})">Solicitar voluntário</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="confirmarRecebimento('${tituloDoacao}')">Confirmar recebimento</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="cancelarSolicitacao('${tituloDoacao}')">Cancelar solicitação</button>
                ${gerarModalEntrega(indexDoacao)}
            `;
        case 'finalizada':
            return `
                <button type="button" class="btn btn-primary btn-sm">Comprovante de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm">Relatar um problema</button>
                <button type="button" class="btn btn-secondary btn-sm">Avaliar</button>`;
        default:
            return '';
    }
}

function gerarModalEntrega(indexDoacao) {
    const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    const usuarios = JSON.parse(localStorage.getItem('listaUsuario')) || [];

    const doacao = doacoes[indexDoacao];
    if (!doacao) return '';

    const doador = usuarios.find(user =>
        user.cpfUser === doacao.doador || user.cnpjUser === doacao.doador
    );

    if (!doador) return '';

    return `
    <div class="modal fade" id="modalEntrega_${indexDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalEntregaLabel_${indexDoacao}" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="modalEntregaLabel_${indexDoacao}">Instruções de Entrega</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <p><strong>Nome do doador:</strong> ${doador.nomeUser || doador.nomefantasiaUser}</p>
            <p><strong>Endereço de retirada:</strong><br>
              ${doador.logradouroUser}, ${doador.numeroendUser}<br>
              ${doador.bairroUser} - ${doador.cidadeUser}/${doador.ufUser}</p>
            <p><strong>Telefone:</strong> ${doador.telefone1User}</p>
            <p><strong>Instruções:</strong> Levar documento de identidade e chegar no horário combinado.</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
          </div>
        </div>
      </div>
    </div>`;
}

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

    if (doacao.confirmacaoDoador || doacao.voluntario === false) {
        doacao.status = 'Doação finalizada';
        doacao.situacao = 'concluída';
    }

    localStorage.setItem('doacoes', JSON.stringify(doacoes));
    alert('Recebimento confirmado! O doador agora poderá concluir a doação.');
    location.reload();
}