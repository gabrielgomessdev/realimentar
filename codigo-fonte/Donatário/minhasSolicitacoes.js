document.addEventListener("DOMContentLoaded", function () {
    const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    const donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
        ? usuarioLogado.cpfUser
        : usuarioLogado.cnpjUser;

    let solicitacoes = (JSON.parse(localStorage.getItem('solicitacoes')) || [])

        .filter(s => s.identificacaoSolicitante === donatarioLogado);
        console.log(solicitacoes);

    const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];

    // Sincroniza status com doacoes
    solicitacoes.forEach(solicitacao => {
        const doacaoRelacionada = doacoes.find(d => d.titulo === solicitacao.doacoes.titulo);

        if (doacaoRelacionada && Array.isArray(doacaoRelacionada.pedidos)) {
            const pedidoAtual = doacaoRelacionada.pedidos.find(p =>
                p.identificacaoSolicitante === solicitacao.identificacaoSolicitante
            );

            if (pedidoAtual && pedidoAtual.situacaoPedido) {
                if (pedidoAtual.situacaoPedido === 'aceito') {
                    solicitacao.situacaoPedido = 'retirada';
                } else if (pedidoAtual.situacaoPedido === 'finalizada') {
                    solicitacao.situacaoPedido = 'finalizada';
                } else if (pedidoAtual.situacaoPedido === 'recusado') {
                    solicitacao.situacaoPedido = 'recusado';
                }
            }
        }
    });

    // Atualiza e filtra recusadas
    localStorage.setItem('solicitacoes', JSON.stringify(solicitacoes));

    solicitacoes = solicitacoes.filter(s => s.situacaoPedido !== 'recusado');

    const main = document.querySelector('main');

    if (solicitacoes.length === 0) {
        const mensagem = document.createElement('p');
        mensagem.className = 'text-center mt-5';
        mensagem.textContent = 'Nenhuma solicitação encontrada.';
        main.appendChild(mensagem);
        return;
    }

    solicitacoes.forEach((item, index) => {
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
                            ${gerarBotoesPorStatus(status, index)}
                        </div>
                    </div>
                </div>
            </div>`;
        main.appendChild(card);
    });

    function gerarBotoesPorStatus(status, index) {

        if (status === 'Aguardando aprovação pelo doador.') {
            return `<button type="button" class="btn btn-primary btn-sm" onclick="cancelarSolicitacao(${index})">Cancelar solicitação</button>`;
        } else if (status === 'Aguardando retirada ou entrega.') {
            return `
                <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#instrucoesModal">Instruções de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm">Solicitar voluntário</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="confirmarRecebimento(${index})">Confirmar recebimento</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="cancelarSolicitacao(${index})">Cancelar solicitação</button>
            `;
        } else if (status === 'Doação finalizada com sucesso.') {
            return `
                <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#comprovanteModal">Comprovante de entrega</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#problemModal">Relatar um problema</button>

                <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#ratingModal" onclick='abrirModalAvaliacao'>Avaliar</button>


                        <div class="modal fade" id="ratingModal" tabindex="-1" role="dialog" aria-labelledby="ratingModal" aria-hidden="true">
                            <div class="modal-dialog modal-lg" role="document">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title">Avaliar doação</h5>
                                        <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                                        <span aria-hidden="true">&times;</span>
                                        </button>

                                    </div>
                                    <div class="modal-body">
                                        <div id="avaliacoes-container">
                                    
                                        </div>
                                    </div>
                                    <div class="modal-footer">
                                        <button class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                                        <button class="btn btn-success" id="submitRating">Enviar avaliação</button>
                                    </div>
                                </div>
                            </div>
                        </div>
            `;
        }
        return '';
    }
});

function cancelarSolicitacao(indexSolicitacao) {
    if (!confirm("Tem certeza que deseja cancelar esta solicitação?")) return;

    let solicitacoes = JSON.parse(localStorage.getItem('solicitacoes')) || [];
    let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];

    const tituloCancelado = solicitacoes[indexSolicitacao].doacoes.titulo;

    solicitacoes.splice(indexSolicitacao, 1);
    localStorage.setItem('solicitacoes', JSON.stringify(solicitacoes));

    const doacaoOriginal = doacoes.find(d => d.titulo === tituloCancelado);
    if (doacaoOriginal) {
        // NÃO alteramos doacaoOriginal.situacao nem status!
        if (doacaoOriginal.pedidos) {
            const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
            const id = usuarioLogado.tipoUser === 'donatario_pf' ? usuarioLogado.cpfUser : usuarioLogado.cnpjUser;
            doacaoOriginal.pedidos = doacaoOriginal.pedidos.filter(p => p.identificacaoSolicitante !== id);
        }
        localStorage.setItem('doacoes', JSON.stringify(doacoes));
    }

    alert('Solicitação cancelada com sucesso.');
    location.reload();
}

function confirmarRecebimento(indexSolicitacao) {
    if (!confirm("Você confirma que recebeu essa doação?")) return;

    const solicitacoes = JSON.parse(localStorage.getItem('solicitacoes')) || [];
    const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];

    const solicitacao = solicitacoes[indexSolicitacao];
    const doacaoRelacionada = doacoes.find(d => d.titulo === solicitacao.doacoes.titulo);
    if (!doacaoRelacionada) return;

    if (doacaoRelacionada.pedidos) {
        const pedido = doacaoRelacionada.pedidos.find(p =>
            p.identificacaoSolicitante === solicitacao.identificacaoSolicitante
        );

        if (pedido) {
            let verificacao = false;
            pedido.situacaoPedido = "finalizada";
            console.log(pedido);
            if (doacaoRelacionada.length > 1 ) {
                doacaoRelacionada.pedidos.forEach(pedido => {
                    if (pedido.situacaoPedido !== "finalizada") {
                        verificacao = true;
                    }
                });
                if (!verificacao) {
                    doacaoRelacionada.situacao = "finalizada";
                }

            }

        }
    }

    solicitacao.situacaoPedido = "finalizada";
    
    console.log(solicitacao);
    console.log(doacoes);

    localStorage.setItem('doacoes', JSON.stringify(doacoes));
    localStorage.setItem('solicitacoes', JSON.stringify(solicitacoes));

    alert("Recebimento confirmado! O doador agora poderá concluir a doação.");
    location.reload();
}
