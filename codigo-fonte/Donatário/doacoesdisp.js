function solicitarDoacao(indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));
    let usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    let solicitacoes = JSON.parse(localStorage.getItem('solicitacoes')) || [];

    let donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
        ? usuarioLogado.cpfUser
        : usuarioLogado.cnpjUser;

    let doacaoSelecionada = doacoes[indexDoacao];

    // Adiciona nova solicitação
    let novoPedido = {
        identificacaoSolicitante: donatarioLogado,
        dataPedido: new Date().toISOString(),
        situacaoPedido: 'aguardando_aprovacao',
        nome: usuarioLogado.nomeUser,
        localidade: usuarioLogado.cidadeUser,
        doacoes: {
            titulo: doacaoSelecionada.titulo,
            imagem: doacaoSelecionada.imagem,
            validade: doacaoSelecionada.validade,
            categoria: doacaoSelecionada.categoria
        }
    };

    solicitacoes.push(novoPedido);
    localStorage.setItem('solicitacoes', JSON.stringify(solicitacoes));

    // Atualiza status da doação para sumir da página de doações
    doacoes[indexDoacao].situacao = 'solicitada';
    localStorage.setItem('doacoes', JSON.stringify(doacoes));

    alert('Doação solicitada com sucesso!');
    location.reload();
}
let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
let espacoDoacao = document.getElementById('grid');
let existeDoacao = doacoes.some(doacao => doacao.situacao === 'ativa');

if (!existeDoacao) {
    let espacoMensagem = document.createElement('div');
    espacoMensagem.classList.add('mensagem');
    espacoMensagem.innerHTML = `<p> Nenhuma doação disponível no momento.</p>`;
    espacoDoacao.appendChild(espacoMensagem);

} else {
    doacoes.forEach(doacao => {
        let nomeCategoria = '';


        if (doacao.categoria == "cereaisGraos") {
            nomeCategoria = 'Cereais e Grãos';
        } else if (doacao.categoria == "hortifruti") {
            nomeCategoria = "Hortifruti";
        } else if (doacao.categoria == "laticinios") {
            nomeCategoria = "Laticínios";
        } else if (doacao.categoria == "proteinas") {
            nomeCategoria = "Proteínas";
        } else if (doacao.categoria == "refeicoesProntas") {
            nomeCategoria = "Refeições Prontas";
        } else if (doacao.categoria == "outros") {
            nomeCategoria = "Outros";
        }
        let card = document.createElement('div');
        card.classList.add('card');
        let indiceDoacao = doacoes.indexOf(doacao);
        if (doacao.situacao === 'ativa') {
            card.innerHTML = `
                <a href="#detalheDoacao_${indiceDoacao}" data-toggle="modal" data-target="#detalheDoacao_${indiceDoacao}">
                    <img src="${doacao.imagem}" alt="" />
                    <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                    <p class="descricao">
                        Local: <span class="exibicaoCidadeOrigem">${doacao.cidadeOrigem}</span> - ${doacao.ufOrigem}<br>
                        Categoria: <span class="exibicaoCategoriaDoacao">${nomeCategoria}</span>
                    </p>
                    <p class="card-footer">
                        <small class="exibicaoValidadeDoacao">Validade: ${doacao.validade}</small>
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
                                        <p class="conteudo">${doacao.validade}</p>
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
                                                        <p class="info-destaque">Ao clicar em solicitar doação você confirma que deseja a doação.</p>

                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
                        <button type="button" class="btn btn-primary" onclick="solicitarDoacao(${indiceDoacao})">Solicitar Doação</button>
                    </div>
                    </div>
                </div>
                </div>`
            grid.appendChild(card);


        }

    })


}