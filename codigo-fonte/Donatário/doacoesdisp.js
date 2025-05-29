function solicitarDoacao (indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));
    let usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    
    let donatoarioLogado = ""; 
    if (usuarioLogado.tipoUser === 'donatario_pf') {
        donatoarioLogado = usuarioLogado.cpfUser;
    } else {
        donatoarioLogado = usuarioLogado.cnpjUser;
    }
    let novoPedido = {
        identificacaoSolicitente: donatoarioLogado,
        dataPedido: new Date().toISOString(),
        situacaoPedido: 'realizado',
        nome: usuarioLogado.nomeUser,
        localidade: usuarioLogado.cidadeUser,
        //reputacao: usuarioLogado.avaliacao
    };
    doacoes[indexDoacao].pedidos = novoPedido;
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
                    <p>${doacao.titulo}</p>
                    <p class="descricao"> Local: ${doacao.cidadeOrigem} - ${doacao.ufOrigem} <br> Tipo:${nomeCategoria} </p>
                    <p class="card-footer"><small>${doacao.validade}</small></p></a>
                </a>

                

                <!-- Modal -->
                <div class="modal fade" id="detalheDoacao_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="detalheDoacao_${indiceDoacao}Label" aria-hidden="true">
                <div class="modal-dialog" role="document">
                    <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="detalheDoacao_${indiceDoacao}Label">Modal title</h5>
                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        ${doacao.titulo}
                    </div>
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