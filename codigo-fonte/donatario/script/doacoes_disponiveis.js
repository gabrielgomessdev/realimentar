function exibirDoacoesDisponiveis () {

    // CONTROLE DE EXIBIÇÃO 

    // Puxando dados do local storage
    let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    let donatario = JSON.parse(localStorage.getItem('userLogado'));
    let idDonatario = donatario.cpfUser || donatario.cnpjUser;

    // Identificando espaços de preenchimento
    const containerExibicaoDoacoes = document.getElementById('container-doacoes');

    // Verifica se há item a exibir: disponíveis E não pedidas

    const existeDoacaoParaPedir = doacoes.some(doacao => {
        const doacaoDisponivel = doacao.situacao === 'ativa' && doacao.status === 'Disponível para solicitações';
        if (!doacaoDisponivel) return false;

        const doacaoPedida = Array.isArray(doacao.pedidos) &&
            doacao.pedidos.some(pedido =>
                pedido.identificacaoSolicitante === idDonatario &&
                pedido.situacaoPedido === 'realizado'
            );
    
        return !doacaoPedida;
});

    containerExibicaoDoacoes.innerHTML = "";

    if (!existeDoacaoParaPedir) {
        const divMensagem = document.createElement('div');
        divMensagem.classList.add('mensagem-sem-doacao');
        /* Informa o conteúdo contido na div criada */
        divMensagem.innerHTML = `
            <p class="texto-sem-doacao">
            <span class="sem-doacao">Ainda não existem doações disponíveis.</span><br><br>
            Os doadores da ReAlimentar ainda não disponibilizaram nenhuma doação para solicitações. Confira novamente mais tarde.<br>Caso você tenha solicitado todas as doações existentes, elas também não aparecerão mais aqui. Para consultar o andamento de uma doação solicitada ou a receber, consulte a página <b>"Minhas Solicitações"</b> na barra de navegação.
            </p>
        `;

        const ocultar = document.querySelector('.ocultar'); // Seleciona a div que contém o filtro
        if (ocultar) { // Verifica se existe 
            ocultar.style.display = 'none'; // Oculta o botão filtro
        }
        
        containerExibicaoDoacoes.appendChild(divMensagem);

    } else {
        doacoes.forEach((doacao, index) => {

            /* Trata a informação da cateria de cada doação para exibir corretamente */
            let nomeCategoria = '';
            if (doacao.categoria == "cereaisGraos") {
                nomeCategoria = 'Cereais e Grãos';
            } else if (doacao.categoria == "hortifruti") {
                nomeCategoria = "Hortifruti";
            } else if (doacao.categoria == "laticinios") {
                nomeCategoria = "Laticínios";
            } else if (doacao.categoria == "proteinas") {
                nomeCategoria = "Proteínas";
            } else if (doacao.categoria == "frios") {
                nomeCategoria = "Frios";
            } else if (doacao.categoria == "refeicoesProntas") {
                nomeCategoria = "Refeições Prontas";
            } else if (doacao.categoria == "outros") {
                nomeCategoria = "Outros";
            } 

            let exibirDoacao = true;
            if (Array.isArray(doacao.pedidos) && doacao.pedidos.length != 0) {
                doacao.pedidos.forEach(pedido => {
                    if (pedido.identificacaoSolicitante === idDonatario) {
                        exibirDoacao = false;
                    }
                });
            }

            if (exibirDoacao && doacao.status === 'Disponível para solicitações') {
            
                const cardDoacao = document.createElement('div');
                cardDoacao.classList.add('card', 'h-100');
                cardDoacao.innerHTML = `
                    <a class="link-abre-modal" data-toggle="modal" data-target="#verDetalhesDoacao_${index}">
                        <img src="${doacao.imagem}" class="card-img-top" alt="Imagem da doação">
                        <div class="card-body">
                            <h5 class="card-title">${doacao.titulo}</h5>
                            <p class="card-text">Própria para consumo até ${doacao.validadeExibicao}</p>
                        </div>
                        <div class="card-footer">
                            <small class="text-body-secondary">${doacao.cidadeOrigem}/${doacao.ufOrigem}</small>
                        </div>
                    </a>
                    
                    <!-- MODAL PARA DETALHES -->
                    <div class="modal fade" id="verDetalhesDoacao_${index}" tabindex="-1" role="dialog" aria-labelledby="verDetalhesDoacao_${index}Label" aria-hidden="true">
                        <div class="modal-dialog" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title" id="verDetalhesDoacao_${index}Label">${doacao.titulo}</h5>
                                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true">&times;</span></button>
                                </div>
                                <div class="modal-body">
                                    <div class="exibir-detalhes">
                                        <h6>Detalhes da doação</h6>
                                        <div class="item-detalhe-doacao">
                                            <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação" class="exibicaoFotoDoacao" height = "200px">
                                        </div>
                                        <div class="item-detalhe-doacao">
                                            <p class="rotulo">Título:</p>
                                            <p class="conteudo">${doacao.titulo}</p>
                                        </div>
                                        <div class="item-detalhe-doacao">
                                            <p class="rotulo">Peso:</p>
                                            <p class="conteudo">${doacao.peso} Kg</p>
                                        </div>
                                        <div class="item-detalhe-doacao">
                                            <p class="rotulo">Categoria:</p>
                                            <p class="conteudo">${nomeCategoria}</p>
                                        </div>
                                        <div class="item-detalhe-doacao">
                                            <p class="rotulo">Validade:</p>
                                            <p class="conteudo">${doacao.validadeExibicao}</p>
                                        </div>
                                        <div class="item-detalhe-doacao">
                                            <p class="rotulo">Localização</p>
                                            <p class="conteudo">${doacao.cidadeOrigem}/${doacao.ufOrigem}</p>
                                        </div>
                                        <div class="item-detalhe-doacao">
                                            <p class="rotulo">Descrição:</p>
                                            <p class="conteudo">${doacao.descricao || '--'}</p>
                                        </div>
                                        <p class="alerta-pedido">Ao solicitar uma doação, seu pedido aguarda a análise do doador. Caso seja recusado, a doação desaparecerá da página "Minhas Solicitações". Caso seja aceito, o status da doação será atualizado para "Aguardando entrega ou retirada". Fique atento!</p>
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-primary btn-seguro" onclick="solicitarDoacao(${index})">Solicitar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                containerExibicaoDoacoes.appendChild(cardDoacao);

            }
        
        });
    }
}

function solicitarDoacao(indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));
    let doacaoPedida = doacoes[indexDoacao];
    let donatario = JSON.parse(localStorage.getItem('userLogado'));
    let idDonatario = donatario.cpfUser || donatario.cnpjUser;

    /* Confere se donatário já pediu a doação */
    console.log(`Doação Pedida: ${doacaoPedida.titulo}`);
    let jaTevePedido = doacaoPedida.pedidos.length > 0;
    console.log(`Ja teve pedido: ${jaTevePedido}`);
    let donatarioJaPediu = '';
    
    /* Reage de acordo com as possibilidades */
    if (jaTevePedido) {
        doacaoPedida.pedidos.forEach(pedido => {
            if (pedido.identificacaoSolicitante === idDonatario) {
                donatarioJaPediu = true;
                if (pedido.situacaoPedido === "realizado") {
                        alert('PEDIDO JÁ REALIZADO!\nVocê já solicitou essa doação. Por favor, aguarde o retorno do doador.');

                } else if (pedido.situacaoPedido === 'recusado') {
                        alert('PEDIDO RECUSADO!\nVocê já pediu essa doação e sua solicitação foi recusada pelo doador. Não é possível pedir novamente.');
                };
            };
        });
    }

    if (!jaTevePedido || !donatarioJaPediu) {
        let novoPedido = {
            identificacaoSolicitante: idDonatario,
            dataPedido: new Date().toLocaleString('pt-BR'),
            localidade: donatario.cidadeUser,
            nome: donatario.nomeExibicao,
            reputacao: donatario.avaliacao,
            situacaoPedido: 'realizado'
        };
        doacoes[indexDoacao].pedidos.push(novoPedido);
        alert('PEDIDO FEITO!\nO doador verá seu interesse em receber essa doação e poderá aceitar ou recusar sua solicitação. Você poderá acompanhar a situação do pedido na tela "Minhas Solicitações".');
        localStorage.setItem('doacoes', JSON.stringify(doacoes));
    }
    location.reload();
    exibirDoacoesDisponiveis();
}

window.addEventListener('DOMContentLoaded', () => {
    exibirDoacoesDisponiveis();
});
