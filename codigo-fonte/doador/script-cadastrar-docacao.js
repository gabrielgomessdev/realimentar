function cadastrarDoacao(){

    /* ATRIBUI ID ÀS DOAÇÕES CADASTRADAS */
    let ultimoId = parseInt(localStorage.getItem("ultimoIdDoacao")) || 0;
    let novoId = ultimoId + 1;
    localStorage.setItem("ultimoIdDoacao", novoId);

    /* PARA CONFERIR DATA DE VALIDADE INSERIDA */
    let dataAtual = new Date();
    let dataInserida = dataValidade.value;
    let dataLimite = new Date(dataInserida);

    console.log(`Data atual: ${dataAtual}`);
    console.log(`Data inserida pelo usuário: ${dataInserida}`);
    console.log(`Data considerada limite: ${dataLimite}`);

    /* CONFERÊNCIA DO PREENCHIMENTO */
    if (tituloDoacao.value == "" || tituloDoacao.value.length < 2) {
        tituloDoacao.focus();
        alert('Escolha um título válido para a doação.');
    } else if (categoriaDoacao.value == "") {
        categoriaDoacao.focus();
        alert('Selecione uma categoria para a doação.');
    } else if (dataValidade.value == "") {
        dataValidade.focus();
        alert('Informe a data de validade da doação.');
    } else if (dataAtual.getTime() > dataLimite.getTime()){
        dataValidade.focus();
        alert('Você não pode inserir uma doação com data de validade expirada.');
    } else if (pesoDoacao.value == "") {
        pesoDoacao.focus();
        alert('Informe o peso da doação.');
    } else if (cidadeOrigem.value == "") {
        cidadeOrigem.focus();
        alert('Informe a cidade de retirada da doação.');
    } else if (ufOrigem.value == "") {
        ufOrigem.focus();
        alert('Informe o estado de retirada da doação.');
    } else {
        /* SE TUDO CERTO, LÊ INFOS INSERIDAS NO HTML E FORMA O OBJETO A INTEGRAR A LISTA */
        let novaDoacao = {
            titulo: document.getElementById('tituloDoacao').value,
            categoria: document.getElementById('categoriaDoacao').value,
            validade: document.getElementById('dataValidade').value,
            peso: document.getElementById('pesoDoacao').value,
            descricao: document.getElementById('detalheDoacao').value,
            cidade: document.getElementById('cidadeOrigem').value,
            uf: document.getElementById('ufOrigem').value,
            imagem: document.getElementById('imagemDoacao').value,
            id: novoId,
            situacao: 'ativa',
            status: 'Aguardando verificação da ReAlimentar',
            /* doador: puxar email p/ vincular a conta */
            /* donatario: deixar vazio até atribuir a um email */
            /* voluntario: deixar vazio até atribuir a um email */
        };

        /* ACRESCENTA NA LISTA E SALVA NO LOCAL STORAGE */
        doacoes.push(novaDoacao);
        localStorage.setItem('doacoes', JSON.stringify(doacoes));

        /* PARA CONTROLE - REMOVER DEPOIS */
        console.log('Doação cadastrada: ', novaDoacao);
        console.log('Todas as doações: ', doacoes)

        alert('Sua doação foi cadastrada com sucesso! Agradecemos pela parceria.')

    }
    
};

/* INICIA A LISTA QUE IRÁ ARMAZENAR AS DOAÇÕES */
let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];


/* EXIBIÇÃO DOS ITENS NA TELA */
const containerExibirDoacoes = document.getElementById('container-doacaoes');

if (doacoes.length === 0) {
    const div = document.createElement('div');
    div.classList.add('doacao');
    div.innerHTML = `
        <p class="msg-sem-doacao">
            <span class="sem-doacao">Você ainda não cadastrou nenhuma doação.</span><br><br>
            Para inserir uma doação na ReAlimentar, acesse o gerenciamento de conta no menu 'Doador' da barra de navegação e, em seguida, acesse a opção 'Cadastrar Doação'.<br><br>
            Sua doação será submetida a uma avaliação da nossa equipe e depois disso ficará disponível para os donatários.<br><br>
            Sua ajuda faz a diferença na vida de outras pessoas!
        </p>
    `;
    containerExibirDoacoes.appendChild(div);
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


        var indiceDoacao = doacoes.indexOf(doacao);
        numeroDoacaoExibida = indiceDoacao + 1;
        classeBotaoAcao = 'acaoDoacao' + numeroDoacaoExibida;
        classeDivDoacao = 'doacao' + numeroDoacaoExibida; /* Forma de numerar cada div para controlar exibição - Necessário? */


        const div = document.createElement('div');
        div.classList.add('doacao');



        /* Tratar info da categoria para exibição */

        if (doacao.status == "Aguardando verificação da ReAlimentar") {
            div.innerHTML = `
                <img src="https://www.bangkok-ecoleducasse-studio.com/wp-content/uploads/2024/11/IMG_20250131_161712-scaled.jpg" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                <p class="exibicaoStatusDoacao"><span class="info-negrito">Satus:</span> ${doacao.status}</p>
                <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validade}</p>
                <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
                
                <button onclick="" data-toggle="modal" data-target="#editar" id="botaoEditarDoacao">Editar</button>
                <button onclick="" id="botaoExcluir" data-toggle="modal" data-target="#exclusao1">Excluir doação</button>



                <!-- Modal 'excluir' doação -->
                <div class="modal fade" id="exclusao1" tabindex="-1" role="dialog" aria-labelledby="exclusao" aria-hidden="true">
                <div class="modal-dialog" role="document">
                  <div class="modal-content rounded-3">
                    <div class="modal-header">
                      <h5 class="modal-title" id="exclusao">Excluir doação</h5>
                      <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                        <span aria-hidden="true">&times;</span>
                      </button>
                    </div>
                    <div class="modal-body">
                      <p>Deseja proseguir com a exclusão da doação? Ela não ficará mais disponível para os usuários da plataforma.</p>
                    </div>
                    <div class="modal-footer">
                      <button id="fechar-exclusao" type="button" class="btn btn-primary" data-dismiss="modal">Fechar</button>
                      <button onclick="excluirDoacao('doacao1')" type="submit" class="btn btn-danger" id="confirmaExclusao">Excluir</button>
                    </div>
                  </div>
                </div>
            `;

            /* EXCLUIR DOAÇÃO: */
            /* Conferir situação do data-target do elemento button */
            /* Fazer não exibir apenas aquela doação + Mudar o status */

            /* EDITAR DOAçÂO: */
            /* Inserir modal de editar a doação puxando os dados inseridos naquela doação em específico - Não permitir modificar a validade */
            /* Simular atualização do status como se fosse ok da plataforma? */

            containerExibirDoacoes.appendChild(div);

        } else if (doacao.status == "Disponível para solicitações") {
            div.innerHTML = `
                <img src="https://www.bangkok-ecoleducasse-studio.com/wp-content/uploads/2024/11/IMG_20250131_161712-scaled.jpg" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                <p class="exibicaoStatusDoacao"><span class="info-negrito">Satus:</span> ${doacao.status}</p>
                <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validade}</p>
                <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
                
                <button onclick="" data-toggle="modal" data-target="#solicitacoes" id="botaoVerSolicitacoes">Solicitações</button>
                <button onclick="" id="botaoExcluir" data-toggle="modal" data-target="#exclusao1">Excluir doação</button>



                <!-- Modal 'excluir' doação -->
                <div class="modal fade" id="exclusao1" tabindex="-1" role="dialog" aria-labelledby="exclusao" aria-hidden="true">
                <div class="modal-dialog" role="document">
                  <div class="modal-content rounded-3">
                    <div class="modal-header">
                      <h5 class="modal-title" id="exclusao">Excluir doação</h5>
                      <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                        <span aria-hidden="true">&times;</span>
                      </button>
                    </div>
                    <div class="modal-body">
                      <p>Deseja proseguir com a exclusão da doação? Ela não ficará mais disponível para os usuários da plataforma.</p>
                    </div>
                    <div class="modal-footer">
                      <button id="fechar-exclusao" type="button" class="btn btn-primary" data-dismiss="modal">Fechar</button>
                      <button onclick="excluirDoacao('doacao1')" type="submit" class="btn btn-danger" id="confirmaExclusao">Excluir</button>
                    </div>
                  </div>
                </div>

                <!-- Modal Visualizar Solcitações -->
                <div class="modal fade" id="solicitacoes" tabindex="-1" role="dialog" aria-labelledby="solicitacoes"
                aria-hidden="true">
                <div class="modal-dialog" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="solicitacoes">Solicitações em aberto</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div class="modal-body">
                            <h5 style="text-align: center;">Últimas solicitações:</h5>
                            <div class="depoimentos">
                                <div class="depoimentos-container">
                                    <div class="depoimento">
                                        <div class="img-depoimento">
                                            <img src="/codigo-fonte/img/profile.png" width="100px" height="100px" class="img">
                                            <div class="info">
                                                <strong>Nome</strong><br>

                                            </div>
                                        </div>
                                        <p>Doação solicitada! <br><span>Cidade: Belo Horizonte-MG</span></p>
                                    </div>
                                </div>
                                <div>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;"
                                        class="btn" onclick="aceitarSolicitacao('status2')">Aceitar</button>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;"
                                        class="btn">Recusar</button><br>
                                    <span><br>Após o aceite, você terá mais informações do donatário.</span>
                                </div>
                            </div>
                            <hr>
                            <!--outra solicitacao -->
                            <div class="depoimentos">
                                <div class="depoimentos-container">
                                    <div class="depoimento">
                                        <div class="img-depoimento">
                                            <img src="/codigo-fonte/img/profile.png" width="100px" height="100px" class="img">
                                            <div class="info">
                                                <strong>Nome</strong><br>

                                            </div>
                                        </div>
                                        <p>Doação solicitada! <br><span>Cidade: Sabará-MG</span></p>
                                    </div>
                                </div>
                                <div>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;"
                                        class="btn" onclick="aceitarSolicitacao('status2')">Aceitar</button>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;"
                                        class="btn">Recusar</button><br>
                                    <span><br>Após o aceite, você terá mais informações do donatário.</span>
                                </div>
                            </div>
                            <hr>
                            <!--outra solicitacao-->
                            <div class="depoimentos">
                                <div class="depoimentos-container">
                                    <div class="depoimento">
                                        <div class="img-depoimento">
                                            <img src="/codigo-fonte/img/profile.png" width="100px" height="100px" class="img">
                                            <div class="info">
                                                <strong>Nome</strong><br>

                                            </div>
                                        </div>
                                        <p>Doação solicitada! <br><span>Cidade: Governador Valadares-MG</span></p>
                                    </div>
                                </div>
                                <div>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;"
                                        class="btn" onclick="aceitarSolicitacao('status2')">Aceitar</button>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;"
                                        class="btn">Recusar</button><br>
                                    <span><br>Após o aceite, você terá mais informações do donatário.</span>
                                </div>
                            </div>
                            <hr>
                        </div>
                    </div>
                </div>
            </div>
            `;

            /* EXCLUIR DOAÇÃO: */
            /* Conferir situação do data-target do elemento button */
            /* Fazer não exibir apenas aquela doação + Mudar o status */

            containerExibirDoacoes.appendChild(div);

        } else if (doacao.status == "Aguardando entrega ou retirada") {
             div.innerHTML = `
                <img src="https://www.bangkok-ecoleducasse-studio.com/wp-content/uploads/2024/11/IMG_20250131_161712-scaled.jpg" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                <p class="exibicaoStatusDoacao"><span class="info-negrito">Satus:</span> ${doacao.status}</p>
                <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validade}</p>
                <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
                
                <button onclick="" data-toggle="modal" data-target="#emandamento" id="botaoMaisOps">Mais opções</button>
                <button onclick="" id="botaoExcluir" data-toggle="modal" data-target="#exclusao1">Excluir doação</button>


                <!-- Modal 'excluir' doação -->
                <div class="modal fade" id="exclusao1" tabindex="-1" role="dialog" aria-labelledby="exclusao" aria-hidden="true">
                <div class="modal-dialog" role="document">
                  <div class="modal-content rounded-3">
                    <div class="modal-header">
                      <h5 class="modal-title" id="exclusao">Excluir doação</h5>
                      <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                        <span aria-hidden="true">&times;</span>
                      </button>
                    </div>
                    <div class="modal-body">
                      <p>Deseja proseguir com a exclusão da doação? Ela não ficará mais disponível para os usuários da plataforma.</p>
                    </div>
                    <div class="modal-footer">
                      <button id="fechar-exclusao" type="button" class="btn btn-primary" data-dismiss="modal">Fechar</button>
                      <button onclick="excluirDoacao('doacao1')" type="submit" class="btn btn-danger" id="confirmaExclusao">Excluir</button>
                    </div>
                  </div>
                </div>


                <!-- Modal Solicitações em andamento -->
                <div class="modal fade" id="emandamento" tabindex="-1" role="dialog" aria-labelledby="emandamento"
                aria-hidden="true">
                <div class="modal-dialog" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="emandamento">Solicitações em andamento</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div class="modal-body">
                            <h5 style="text-align: center;">Últimas atualizações:</h5>
                            <div class="depoimentos">
                                <div class="depoimentos-container">
                                    <div class="depoimento">
                                        <div class="img-depoimento">
                                            <img src="/codigo-fonte/img/profile.png" width="100px" height="100px" class="img">
                                            <div class="info">
                                                <strong>Nome</strong><br>

                                            </div>
                                        </div>
                                        <p>Doação aceita! <br><span>Cidade: Belo Horizonte-MG</span></p>
                                    </div>
                                </div>
                                <div>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;" class="btn" data-toggle="modal"
                                    data-target="#info">Instruções de entrega</button> 
                                    <div class="modal fade" id="info" tabindex="-1" role="dialog" aria-labelledby="info" aria-hidden="true">
                                        <div class="modal-dialog" role="document">
                                          <div class="modal-content">
                                            <div class="modal-header">
                                              <h5 class="modal-title" id="info">Instruções de entrega</h5>
                                              <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                                                <span aria-hidden="true">&times;</span>
                                              </button>
                                            </div>
                                            <div class="modal-body">
                                                <div style="text-align: left;">
                                                <h5>Dados do donatário:</h5> <br>
                                                <p>Nome completo: </p><br>
                                                <p>Telefone: </p> <br>
                                                <p>E-mail: </p> <br>
                                                <p>Endereço: </p> <br>
                                                <link rel="stylesheet" href="https://cdn.positus.global/production/resources/robbu/whatsapp-button/whatsapp-button.css">
                                                    <a id="robbu-whatsapp-button" target="_blank" href="https://api.whatsapp.com/send?phone=55111234567890">
                                                    <img src="https://cdn.positus.global/production/resources/robbu/whatsapp-button/whatsapp-icon.svg">
                                                    </a>
                                                </div>
                                            </div>                                          
                                        </div>
                                        </div>
                                      </div>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;" class="btn" onclick="confirmarEntrega('status3');ocultarBotoes('botoes3')">Confirmar entrega</button> 
                                </div>
                                <div> <br>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;" class="btn">Solicitar voluntário</button>
                                    <button type="submit" style="background-color: #ccc9c9; color: #000;" class="btn">Cancelar doação</button>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            /* EXCLUIR DOAÇÃO: */
            /* Conferir situação do data-target do elemento button */
            /* Fazer não exibir apenas aquela doação + Mudar o status */

            containerExibirDoacoes.appendChild(div);

        } else if (doacao.status == "Doação finalizada") {
            div.innerHTML = `
                <img src="https://www.bangkok-ecoleducasse-studio.com/wp-content/uploads/2024/11/IMG_20250131_161712-scaled.jpg" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                <p class="exibicaoStatusDoacao"><span class="info-negrito">Satus:</span> ${doacao.status}</p>
                <p class="exibicaoDonatario"><span class="info-negrito">Donatário:</span> ${doacao.donatario}</p>
                <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
            `;

            containerExibirDoacoes.appendChild(div);
        }
    });


}
/* MODAL DE EXCLUIR DOAÇÃO PRECISA DE JUSTIFICATIVA */