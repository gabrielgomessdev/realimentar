
function solicitarDoacao(indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    let usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    let solicitacoes = JSON.parse(localStorage.getItem('solicitacoes')) || [];

    let donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
        ? usuarioLogado.cpfUser
        : usuarioLogado.cnpjUser;

    // Verifica se já há 3 solicitações ativas para o mesmo usuário
    const solicitacoesAtivas = solicitacoes.filter(s =>
        s.identificacaoSolicitante === donatarioLogado &&
        (s.situacaoPedido === 'realizado' || s.situacaoPedido === 'retirada')
    );

    if (solicitacoesAtivas.length >= 3) {
        alert('Você já possui 3 solicitações ativas. Aguarde a finalização de uma para solicitar outra.');
        return;
    }

    let doacaoSelecionada = doacoes[indexDoacao];

    // Verifica se o usuário já solicitou esta doação
    if (doacaoSelecionada.pedidos && doacaoSelecionada.pedidos.some(p => p.identificacaoSolicitante === donatarioLogado)) {
        alert('Você já solicitou esta doação.');
        return;
    }

    // Cria o novo pedido - USANDO 'realizado' PARA COMPATIBILIDADE
    let novoPedido = {
        identificacaoSolicitante: donatarioLogado,
        dataPedido: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
        situacaoPedido: 'realizado', // Alterado para 'realizado' para compatibilidade
        nome: usuarioLogado.nomeUser || usuarioLogado.nomefantasiaUser,
        localidade: usuarioLogado.cidadeUser,
        
    };

    if (!doacaoSelecionada.pedidos) {
        doacaoSelecionada.pedidos = [];
    }
    doacaoSelecionada.pedidos.push(novoPedido);

    doacoes[indexDoacao] = doacaoSelecionada;
    localStorage.setItem('doacoes', JSON.stringify(doacoes));

    // Adiciona também na lista geral de solicitações (para donatário)
    // Mantém 'aguardando_aprovacao' apenas para o donatário
    solicitacoes.push({
        identificacaoSolicitante: donatarioLogado,
        dataPedido: novoPedido.dataPedido,
        situacaoPedido: 'aguardando_aprovacao', // Mantido para o donatário
        nome: usuarioLogado.nomeUser,
        localidade: usuarioLogado.cidadeUser,
        doacoes: {
            titulo: doacaoSelecionada.titulo,
            imagem: doacaoSelecionada.imagem,
            validade: doacaoSelecionada.validade,
            categoria: doacaoSelecionada.categoria
        }
    });
    localStorage.setItem('solicitacoes', JSON.stringify(solicitacoes));

    alert('Doação solicitada com sucesso! Aguarde a aprovação do doador.');
    location.reload();
}

let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
let espacoDoacao = document.getElementById('grid');

// Exibe doações que estão ativas e com status "Disponível para solicitações"
let doacoesDisponiveis = doacoes.filter(doacao =>
    doacao.situacao === 'ativa' &&
    doacao.status === 'Disponível para solicitações'
);

if (doacoesDisponiveis.length === 0) {
    let espacoMensagem = document.createElement('div');
    espacoMensagem.classList.add('mensagem');
    espacoMensagem.innerHTML = `<p> Nenhuma doação disponível no momento.</p>`;
    espacoDoacao.appendChild(espacoMensagem);
} else {
    doacoesDisponiveis.forEach(doacao => {
        let nomeCategoria = '';
        if (doacao.categoria == "cereaisGraos") nomeCategoria = 'Cereais e Grãos';
        else if (doacao.categoria == "hortifruti") nomeCategoria = "Hortifruti";
        else if (doacao.categoria == "laticinios") nomeCategoria = "Laticínios";
        else if (doacao.categoria == "proteinas") nomeCategoria = "Proteínas";
        else if (doacao.categoria == "frios") nomeCategoria = "Frios";
        else if (doacao.categoria == "refeicoesProntas") nomeCategoria = "Refeições Prontas";
        else if (doacao.categoria == "outros") nomeCategoria = "Outros";

        let card = document.createElement('div');
        card.classList.add('card');
        let indiceDoacao = doacoes.indexOf(doacao);

        card.innerHTML = `
            <a href="#detalheDoacao_${indiceDoacao}" data-toggle="modal" data-target="#detalheDoacao_${indiceDoacao}">
                    <img src="${doacao.imagem}" alt="" />
                    <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                    <p class="descricao">
                    <span class="exibicaoCategoriaDoacao">${nomeCategoria}</span> <br>
                    <span class="exibicaoCidadeOrigem">${doacao.cidadeOrigem}</span> - ${doacao.ufOrigem}<br>
                    </p>
                    <p class="card-footer">
                        <small class="exibicaoValidadeDoacao">Validade: ${doacao.validadeExibicao}</small>
                    </p>
                </a>

                

                <!-- Modal -->
                <div class="modal fade" id="detalheDoacao_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="detalheDoacao_${indiceDoacao}Label" aria-hidden="true">
                <div class="modal-dialog" role="document">
                    <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="detalheDoacao_${indiceDoacao}Label">Doação disponível</h5>
                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        <p>
                                    

                                

                                <div class="doacao-a-excluir">
                                    <h6>Conteúdo da doação</h6>
                                    <div class="item-visualizacao-exclusao">
                                        <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao"> 
                                    </div>
                                    
                                    <div class="item-visualizacao-exclusao">
                                    
                                        <p class="rotulo">Título:</p>
                                        <p class="conteudo">${doacao.titulo}</p>
                                    </div>

                                    <div class="item-visualizacao-exclusao">
                                        <p class="rotulo">Categoria:</p>
                                        <p class="conteudo">${nomeCategoria}</p>
                                    </div>

                                    <div class="item-visualizacao-exclusao">
                                        <p class="rotulo">Validade:</p>
                                        <p class="conteudo">${doacao.validadeExibicao}</p>
                                    </div>

                                    <div class="item-visualizacao-exclusao">
                                        <p class="rotulo">Peso:</p>
                                        <p class="conteudo">${doacao.peso} Kg</p>
                                    </div>

                                    <div class="item-visualizacao-exclusao">
                                        <p class="rotulo">Descrição:</p>
                                        <p class="conteudo">${doacao.descricao}</p>
                                    </div>

                                </div>
                                
                    </div>
                                    <p>Ao clicar em solicitar doação você confirma que deseja a doação.</p>

                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                        <button type="button" class="btn btn-primary" onclick="solicitarDoacao(${indiceDoacao})">Solicitar Doação</button>
                    </div>
                    </div>
                </div>
                </div>`
            grid.appendChild(card);


        }

    );
}


