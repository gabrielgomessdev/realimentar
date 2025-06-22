function exibirDoacoesSolicitadas () {

    // CONTROLE DE EXIBIÇÃO 

    // Puxando dados do local storage
    let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    let donatarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    let idDonatarioLogado = donatarioLogado.cpfUser || donatarioLogado.cnpjUser;
    const listaUsuarios = JSON.parse(localStorage.getItem('listaUsuario'));

    // Identificando espaços de preenchimento
    const containerExibicaoDoacoes = document.getElementById('container-doacoes');

    // Verifica se há item a exibir
    const existeDoacaoDirecionada = doacoes.some(doacao =>
        (doacao.donatario === idDonatarioLogado));

    const existeDoacaoPedida = doacoes.some(doacao =>
        Array.isArray(doacao.pedidos) &&
        doacao.pedidos.some(pedido => pedido.identificacaoSolicitante === idDonatarioLogado && (pedido.situacaoPedido === 'realizado' || pedido.situacaoPedido === 'aceito'))
    );

    console.log('existeDoacaoDirecionada:', existeDoacaoDirecionada);
    console.log('existeDoacaoPedida:', existeDoacaoPedida);

    containerExibicaoDoacoes.innerHTML = "";


    if (!existeDoacaoDirecionada && !existeDoacaoPedida) {
        const divMensagem = document.createElement('div');
        divMensagem.classList.add('mensagem-sem-doacao');
        /* Informa o conteúdo contido na div criada */
        divMensagem.innerHTML = `
            <p class="texto-sem-doacao">
            <span class="sem-doacao">Ainda não há doações solicitadas.</span><br><br>
            Você não solicitou nenhuma doação até o momento.<br>Faça um pedido através da página <b>"Doações"</b> na barra de navegação e demonstre seu interesse no recebimento de alguma doação disponível.<br>Por aqui você também poderá acompanhar o andamento das suas solicitações!
            </p>
        `;

        console.log('Não tem doação pedida');

        const ocultar = document.querySelector('.ocultar'); // Seleciona a div que contém o filtro
        if (ocultar) { // Verifica se existe 
            ocultar.style.display = 'none'; // Oculta o botão filtro
        }
        
        containerExibicaoDoacoes.appendChild(divMensagem);

    } else {  // Percorre as doações existentes para capturar situações de exibição
        doacoes.forEach((doacao, index) => {

        conferirConfirmacoes(index);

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
        } else if (doacao.categoria == 'frios') {
            nomeCategoria = 'Frios';
        }
        
        /* Cria e dá classe para cada div de exibição das doações mostradas */
        const div = document.createElement('div');
        div.classList.add('doacao');

        // Critério de exibição 01 - Doação já direcionada ao donatário
        if (doacao.donatario === idDonatarioLogado) {
            console.log('O donatário foi escolhido para receber essa doação');

            // Possíveis status - para modificar as interações personalizadas
            if (doacao.status === 'Aguardando entrega ou retirada' && doacao.confirmacaoDonatario === false) {
                let usuarios = JSON.parse(localStorage.getItem('listaUsuario'));
                let idDoador = doacao.doador;
                let infosDoador = usuarios.find(usuario => usuario.cpfUser === idDoador || usuario.cnpjUser === idDoador);

                div.innerHTML = `
                    <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                    <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                    <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                    <p class="exibicaoStatusDoacao"><span class="info-negrito">Status: </span>${doacao.status}</p>
                    <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validadeExibicao}</p>
                    <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
                    <p class="exibicaoCidadeOrigem" style="display: none;">${doacao.cidadeOrigem}</p>

                    <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#doacaoAReceber_${index}">Mais opções</button>
                    <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#reportarProblema_${index}">Reportar um problema</button>

                    <!-- MODAL REPORTAR PROBLEMA -->
                    <div class="modal fade" id="reportarProblema_${index}" tabindex="-1" role="dialog" aria-labelledby="reportarProblema_${index}Label" aria-hidden="true">
                    <div class="modal-dialog" role="document">
                        <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="reportarProblema_${index}Label">Informe um problema</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div class="modal-body corpo-modal-problema">
                            <h5>Comunicar um problema</h5>
                            <p>Caso você esteja enfrentando algum tipo de problema com essa doação, descreva a situação abaixo.</p>
                            <label for="naturezaProblema">Natureza do problema</label>
                            <select id="naturezaProblema">
                                <option value="">Selecione uma opção</option>
                                <option value="contato-doador">Contato com o doador</option>
                                <option value="contato-voluntario">Contato com o voluntário</option>
                                <option value="retirada-doador">Retirada da doação com o doador</option>
                                <option value="entrega-doador">Entrega da doação pelo doador</option>
                                <option value="entrega-voluntario">Entrega da doação pelo voluntário</option>
                                <option value="outra">Outra</option>
                            </select>

                            <label for="descrSituacao">Descrição da situação</label>
                            <textarea id="descrSituacao" placeholder="Detalhe ao máximo possível o problema enfrentado"></textarea>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary btn-atencao" data-dismiss="modal">Fechar</button>
                            <button type="button" class="btn btn-primary btn-seguro" onclick="reportarProblema(${index})">Enviar mensagem</button>
                        </div>
                        </div>
                    </div>
                    </div>

                    <!-- MODAL DOAÇÃO A RECEBER -->
                    <div class="modal fade" id="doacaoAReceber_${index}" tabindex="-1" role="dialog" aria-labelledby="doacaoAReceber_${index}Label" aria-hidden="true">
                        <div class="modal-dialog" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title" id="doacaoAReceber_${index}Label">Mais opções</h5>
                                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div class="modal-body">
                                    <div class="cabecalho-doacao-receber">
                                        <h5>Doação a receber</h5>
                                    </div>
                                <div class="informacao-doacao-receber">
                                    <figure class="exib-img-doacao">
                                        <img src="${doacao.imagem}">
                                    </figure>
                                    <p class="intro-doacao-receber">Você receberá a doação de</p>
                                    <p class="titulo-doacao">${doacao.titulo}</p>

                                    <div class="info-doador">
                                        <p class="rotulo">Doador</p>
                                        <p class="conteudo">${infosDoador.nomeExibicao}</p>
                                    </div>

                                    <div class="info-doador">
                                        <p class="rotulo">Localização</p>
                                        <p class="conteudo">${doacao.cidadeOrigem}</p>
                                    </div>

                                    <div class="info-doador">
                                        <p class="rotulo">Reputação</p>
                                        <p class="conteudo"><i class="bi bi-star"></i> ${infosDoador.avaliacao == ''? 'Sem avaliação' : infosDonatario.avaliacao + '/5'}</p>
                                    </div>

                                    <div class="interacao-solicitacao-aceita">
                                        <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#modalInformacoesEntrega_${index}">Instruções</button>
                                        <button class="interacaoDoacao" onclick="solicitarVoluntario(${index})">Pedir voluntário</button>
                                        <button class="btn btn-primary interacaoDoacao btn-centralizado" data-toggle="modal" data-target="#modalConfirmarDoacao_${index}" onclick="">Confirmar entrega</button>
                                    </div>
                                </div>
                            </div>
                            <div class="modal-footer footer-com-logo">
                                <img src="/codigo-fonte/img/ReAlimentar - Colorido.png" width= "200px">
                            </div>
                        </div>
                    </div>

                    <!-- MODAL INFORMAÇÕES DE ENTREGA -->
                    <div class="modal fade" id="modalInformacoesEntrega_${index}" tabindex="-1" role="dialog" aria-labelledby="modalInformacoesEntrega_${index}Label" aria-hidden="true">
                        <div class="modal-dialog" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title" id="modalInformacoesEntrega_${index}Label">Instruções para a doação de ${doacao.titulo.toLowerCase()}</h5>
                                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div class="modal-body">
                                    <div class="informacoes-doacao">
                                        <h5>Instruções</h5>
                                        <p>Abaixo estão as informações de contato e de entrega necessários para concluir essa doação. Para sua segurança, recomendamos que utilize o código gerado para confirmar a identidade dos demais envolvidos.</p>
                                        <div class="infos-doador">
                                            <h6>Informações do doador</h6>
                                                
                                            <!-- INSERIR AQUI -->
                                            <div class='exibicao-doador'></div>

                                            <div class="item-info-entrega">
                                                <p class="rotulo">Endereço</p>
                                                <p class="conteudo">${infosDoador.logradouroUser}, nº ${infosDoador.numeroendUser}${infosDoador.complementoUser == ''? ', bairro ' + infosDoador.bairroUser + ' - ' + infosDoador.cidadeUser + '/' + infosDoador.ufUser + ' - ' + infosDoador.cepUser : ' - ' + infosDoador.complementoUser + ', bairro ' + infosDoador.bairroUser + ' - ' + infosDoador.cidadeUser + '/' + infosDoador.ufUser + ' - ' + infosDoador.cepUser}</p>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                                <div class="modal-footer footer-com-logo">
                                    <img src="/codigo-fonte/img/ReAlimentar - Colorido.png" width= "200px">
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- MODAL CONFIRMAR ENTREGA -->
                    <div class="modal fade" id="modalConfirmarDoacao_${index}" tabindex="-1" role="dialog" aria-labelledby="modalConfirmarDoacao_${index}Label" aria-hidden="true">
                        <div class="modal-dialog" role="document">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title" id="modalConfirmarDoacao_${index}Label">Confirmar entrega</h5>
                                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div class="modal-body corpo-modal-confirmacao">
                                    <h5>Confirmação</h5>
                                    <p>${donatarioLogado.nomeExibicao}, ao confirmar entrega você declara que a doação de ${doacao.titulo.toLowerCase()} cadastrada na ReAlimentar foi retirada pelo donatário ou pelo voluntário responsável (caso um tenha sido solicitado) ou foi entregue ao donatário sob sua responsabilidade.</p>

                                    <div class="mensagem-destaque">
                                        <p class="info-negrito subtitulo-modal-confirmacao">Esteja ciente das informações abaixo</p>
                                        <p>A doação só ganhará status definitivo de finalizada quando houver a confirmação de todos os envolvidos no processo.</p>
                                        <p>É muito importante para o gerenciamento e para a funcionalidade da plataforma que você realize a avaliação dos demais usuários e do processo de doação na ReAlimentar.</p>
                                    </div>
                                    <p>Nossa equipe agradece a ajuda na transformação da vida de outras pessoas!</p>
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary btn-atencao" data-dismiss="modal">Fechar</button>
                                    <button type="button" class="btn btn-primary btn-seguro" onclick="confirmarRecebimento(${index})" >Confirmar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    


                `;

                containerExibicaoDoacoes.appendChild(div);

                // Controle da exibição das informações do donatário
                const modalEntrega = document.getElementById(`modalInformacoesEntrega_${index}`);
                const espacoInfosDoador = modalEntrega.querySelector('.exibicao-doador');
                let divDadosDoador = document.createElement('div');
                divDadosDoador.classList.add('dados-especificos');

                if (infosDoador.cpfUser) {
                    if (infosDoador.telefone2User === '') {
                        let telefone = infosDoador.telefone1User;
                        let wpp = infosDoador.whatsapp1User;
                        let preenchimentoTel = preencherTelefone(telefone, wpp);

                        divDadosDoador.innerHTML = `
                            <div class="item-info-entrega">
                                <p class="rotulo">Nome</p>
                                <p class="conteudo">${infosDoador.nomeUser}</p>
                            </div>

                            <div class="item-info-entrega">
                                <p class="rotulo">Código</p>
                                <p class="conteudo">${doacao.codigoSeguranca}</p>
                            </div>
                            <div class="item-info-entrega-um-tel">
                                <p class="rotulo">Telefone 01</p>
                                <p class="conteudo">${preenchimentoTel}</p>
                            </div>
                            <div class="item-info-entrega-um-tel">
                                <p class="rotulo">Email</p>
                                <p class="conteudo">${infosDoador.emailUser}</p>
                            </div>
                        `;

                        espacoInfosDoador.appendChild(divDadosDoador);

                    } else {
                        let telefone1 = infosDoador.telefone1User;
                        let wpp1 = infosDoador.whatsapp1User;
                        let preenchimentoTel1 = preencherTelefone(telefone1, wpp1);

                        let telefone2 = infosDoador.telefone2User;
                        let wpp2 = infosDoador.whatsapp1User;
                        let preenchimentoTel2 = preencherTelefone(telefone2, wpp2);
                        divDadosDoador.innerHTML = `
                            <div class="item-info-entrega">
                                <p class="rotulo">Nome</p>
                                <p class="conteudo">${infosDoador.nomeUser}</p>
                            </div>
                            <div class="item-info-entrega">
                                <p class="rotulo">Código</p>
                                <p class="conteudo">${doacao.codigoSeguranca}</p>
                            </div>
                            <div class="item-info-entrega-doisCtt">
                                <p class="rotulo">Telefone 01</p>
                                <p class="conteudo">${preenchimentoTel1}</p>
                            </div>
                            <div class="item-info-entrega-doisCtt">
                                <p class="rotulo">Telefone 02</p>
                                <p class="conteudo">${preenchimentoTel2}</p>
                            </div>
                            <div class="item-info-entrega">
                                <p class="rotulo">Email</p>
                                <p class="conteudo">${infosDoador.emailUser}</p>
                            </div>
                        `;
                        espacoInfosDoador.appendChild(divDadosDoador);
                            
                        
                    };
                } else {
                    let nomeResponsavel = infosDoador.responsavelUser;
                    const primeiroNomeResponsavel = nomeResponsavel.split(" ")[0];     
                    divDadosDonatario.innerHTML = `
                        <div class="item-info-entrega-pj">
                            <p class="rotulo">Nome</p>
                            <p class="conteudo">${infosDoador.nomeExibicao}</p>
                        </div>
                        <div class="item-info-entrega-pj">
                            <p class="rotulo">Atuação</p>
                            <p class="conteudo">${infosDoador.atuacaoUser}</p>
                        </div>
                        <div class="item-info-entrega-pj">
                            <p class="rotulo">Código</p>
                            <p class="conteudo">${doacao.codigoSeguranca}</p>
                        </div>
                        <div class="item-info-entrega-pj">
                            <p class="rotulo">Nome do responsável</p>
                            <p class="conteudo">${primeiroNomeResponsavel}</p>
                        </div>
                        <div class="item-info-entrega-pj">
                            <p class="rotulo">Cargo</p>
                            <p class="conteudo">${infosDoador.cargoUser}</p>
                        </div>
                        <div class="item-info-entrega-pj">
                            <p class="rotulo">Principal</p>
                            <p class="conteudo">${infosDoador.telefone1User}</p>
                        </div>
                        <div class="item-info-entrega-pj">
                            <p class="rotulo">Setor</p>
                            <p class="conteudo">${infosDoador.telefone2User}</p>
                        </div>
                        <div class="item-info-entrega-pj">
                            <p class="rotulo">Responsável</p>
                            <p class="conteudo">${infosDoador.telefone3User}</p>
                        </div>
                        <div class="item-info-entrega">
                            <p class="rotulo">Email</p>
                            <p class="conteudo">${infosDoador.emailUser}</p>
                        </div>
                    `;
                    espacoInfosDoador.appendChild(divDadosDoador);

                };

                /* Controle da exibição das informações de entrega */
                const infosEntrega = modalEntrega.querySelector('.informacoes-doacao');
                const divVoluntario = document.createElement('div');
                divVoluntario.classList.add('infos-voluntario');
                        
                /* Se tiver pedido voluntário */
                if (typeof(doacao.voluntario) === 'boolean') {
                    if (doacao.voluntario === true) {

                        divVoluntario.innerHTML = `
                            <div class="item-info-entrega item-inteiro">
                                <h6>Buscando um voluntário</h6>
                                <p class="conteudo">Ainda não encontramos um voluntário para a sua doação. Assim que alguém manifestar interesse, você verá as informações de contato aqui.</p>
                            </div>
                            <button class="interacaoDoacao btn-cancela-voluntario" onclick="retirarVoluntario(${index})">Retirar pedido de voluntário</button>
                        `
                        infosEntrega.appendChild(divVoluntario);
                    }
                
                } else {
                    const idVoluntario = doacao.voluntario;
                    const infosVoluntario = listaUsuarios.find(usuario => usuario.cpfUser === idVoluntario || usuario.cnpjUser === idVoluntario); // Para pegar os dados sensíveis do voluntario

                    if (infosVoluntario.telefone2User === '') {
                        let telefone = infosVoluntario.telefone1User;
                        let wpp = infosVoluntario.whatsapp1User;
                        let preenchimentoTel = preencherTelefone(telefone, wpp);

                        divVoluntario.innerHTML = `
                            <h6>Voluntário</h6>
                            <div class="dados-voluntario">
                                <div class="item-info-entrega-vol">
                                    <p class="rotulo">Nome</p>
                                    <p class="conteudo">${infosVoluntario.nomeUser}</p>
                                </div>
                                <div class="item-info-entrega-vol">
                                    <p class="rotulo">Telefone 01</p>
                                    <p class="conteudo">${preenchimentoTel}</p>
                                </div>
                                <div class="item-info-entrega-vol">
                                    <p class="rotulo">Email</p>
                                    <p class="conteudo">${infosVoluntario.emailUser}</p>
                                </div>
                            </div>
                        `
                        infosEntrega.appendChild(divVoluntario);

                    } else {

                        let telefone1 = infosVoluntario.telefone1User;
                        let wpp1 = infosVoluntario.whatsapp1User;
                        let preenchimentoTel1 = preencherTelefone(telefone1, wpp1);

                        let telefone2 = infosVoluntario.telefone2User;
                        let wpp2 = infosVoluntario.whatsapp2User;
                        let preenchimentoTel2 = preencherTelefone(telefone2, wpp2);


                        divVoluntario.innerHTML = `
                            <h6>Voluntário</h6>
                            <div class="dados-voluntario">
                                <div class="item-info-entrega-vol">
                                    <p class="rotulo">Nome</p>
                                    <p class="conteudo">${infosVoluntario.nomeUser}</p>
                                </div>
                                <div class="item-info-entrega-vol">
                                    <p class="rotulo">Telefone 01</p>
                                    <p class="conteudo">${preenchimentoTel1}</p>
                                </div>
                                <div class="item-info-entrega-vol">
                                    <p class="rotulo">Telefone 02</p>
                                    <p class="conteudo">${preenchimentoTel2}</p>
                                </div>
                                <div class="item-info-entrega-vol" style="grid-column: span 2">
                                    <p class="rotulo">Email</p>
                                    <p class="conteudo">${infosVoluntario.emailUser}</p>
                                </div>
                            </div>
                        `
                        infosEntrega.appendChild(divVoluntario);
                    }
                }


            } else if (doacao.status === 'Doação finalizada' || doacao.confirmacaoDonatario === true) {
                

                const usuarios = JSON.parse(localStorage.getItem('listaUsuario'));
                const idDoador = doacao.doador;
                const idVoluntario = doacao.voluntario;

                const doador = usuarios.find(usuario => usuario.cpfUser === idDoador || usuario.cnpjUser === idDoador); 

                let voluntario = '';
                // ATENÇÃO - Se não for do tipo booleano
                if (typeof(idVoluntario) === 'boolean') {
                    voluntario = 'Não houve'
                }
                if (typeof(idVoluntario) === 'string') {
                    let acharVoluntario = usuarios.find(usuario => usuario.cpfUser === idVoluntario || usuario.cnpjUser === idVoluntario);
                    voluntario = acharVoluntario.nomeUser;
                }

                div.innerHTML = `
                    <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                    <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                    <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                    <p class="exibicaoStatusDoacao"><span class="info-negrito">Status:</span> ${doacao.status === 'Doação finalizada' ? doacao.status : 'Aguardando demais confirmações'}</p>
                    <p class="exibicaoDonatario"><span class="info-negrito">Doador:</span> ${doador.nomeExibicao}</p>
                    <p class="exibicaoVoluntario"><span class="info-negrito">Voluntário:</span> ${voluntario.split(' ')[0]}</p>

                    <button type="button" class="btn btn-primary interacaoDoacao" onclick='abrirModalAvaliacao(${JSON.stringify(doacao)})'>Avaliar</button>
                    <button type="button" class="btn btn-primary interacaoDoacao" onclick="gerarComprovante('${doacao.id}')">Gerar comprovante</button>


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
                    containerExibicaoDoacoes.appendChild(div);

            }

        // Critério de exibição 02 - Doação solicitada pelo donatário
        } else {
            exibirMensagem = false;
            doacao.pedidos.forEach(pedido => {
                if (pedido.identificacaoSolicitante === idDonatarioLogado && pedido.situacaoPedido === 'realizado') {
                    div.innerHTML = `
                        <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                        <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                        <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                        <p class="exibicaoStatusDoacao"><span class="info-negrito">Status: </span>Sob análise do doador</p>
                        <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validadeExibicao}</p>
                        <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
                        <p class="exibicaoCidadeOrigem" style="display: none;">${doacao.cidadeOrigem}</p>

                        <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#verDetalhesDoacao_${index}">Detalhes</button>
                        <button type="button" class="btn btn-primary cancelarAcao" data-toggle="modal" data-target="#cancelarPedido_${index}">Cancelar solicitação</button>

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
                                        </div>
                                    </div>
                                    <div class="modal-footer">
                                        <img src="/codigo-fonte/img/ReAlimentar - Colorido.png" width= "200px">
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- MODAL CANCELAR PEDIDO -->
                        <div class="modal fade" id="cancelarPedido_${index}" tabindex="-1" role="dialog" aria-labelledby="cancelarPedido_${index}Label" aria-hidden="true">
                            <div class="modal-dialog" role="document">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title" id="cancelarPedido_${index}Label">Cancelar Pedido</h5>
                                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                        </button>
                                    </div>
                                    <div class="modal-body corpo-modal-cancelar-pedido">
                                        <h5>Deseja cancelar a solicitação?</h5>
                                        <p>Atenção, ${donatarioLogado.nomeExibicao}!</p>
                                        <p>Quando solicitou essa doação, você passou a fazer parte de uma lista que aguarda a análise do doador. <span class="info-destaque">Sua solicitação está pendente, o que significa que ainda há chance de ser atendida</span>.</p>
                                        <p>Ao retirar seu pedido agora, você deixará a lista de solicitantes e não poderá mais ser escolhido para receber essa doação.<br>Tem certeza de que deseja continuar?</p>
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-primary btn-atencao" onclick="retirarSolicitacao(${index})">Cancelar solicitação</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    `;

                    containerExibicaoDoacoes.appendChild(div);
                }
            });
        }
    });
    }
}

function retirarSolicitacao(indexDoacao) {

    // Puxando dados do local storage
    let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    let donatarioLogado = JSON.parse(localStorage.getItem('userLogado'));
    let idDonatarioLogado = donatarioLogado.cpfUser || donatario.cnpjUser;

    let pedidoFeito = doacoes[indexDoacao].pedidos.find(pedido => pedido.identificacaoSolicitante === idDonatarioLogado);
    let indicePedidoFeito = doacoes[indexDoacao].pedidos.indexOf(pedidoFeito);

    console.log(`Na doação ${doacoes[indexDoacao].titulo}, o pedido de ${donatarioLogado.nomeUser} é o de índice ${indicePedidoFeito}`);

    doacoes[indexDoacao].pedidos.splice(indicePedidoFeito, 1);
    localStorage.setItem('doacoes', JSON.stringify(doacoes));
    alert('PEDIDO RETIRADO!\nVocê já não faz mais parte da lista de donatários à espera da aprovação para receber essa doação. Caso se arrependa, você poderá solicitá-la novamente, mas irá para o fim da fila.');
    
    location.reload();
    exibirDoacoesSolicitadas();

}

function preencherTelefone(telefone, wpp) {
    let preenchimentoTel = '';
    if (wpp === 'sim') {
        let linkwpp = '';
        linkwpp = telefone.replace(/\D/g, '');
        preenchimentoTel = `
            <a class = "link-wpp" href='https://wa.me/55${linkwpp}' target='_blank'>${telefone}<i class="bi bi-whatsapp"></i></a>
        `;
    } else {
        preenchimentoTel = `${telefone}`;
    }
    return preenchimentoTel;
}

function conferirConfirmacoes(indexDoacao){
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));
    let usuarios = JSON.parse(localStorage.getItem('listaUsuario'));

    let idDoador = doacoes[indexDoacao].doador;
    let idDonatario = doacoes[indexDoacao].donatario;

    function buscarIndexUsuario (identificacao) {
        return usuarios.findIndex(usuario => 
            usuario.cpfUser === identificacao || usuario.cnpjUser === identificacao
        );
    }

    let doadorDoacao = buscarIndexUsuario(idDoador);
    let donatarioDoacao = buscarIndexUsuario(idDonatario);

    if (doacoes[indexDoacao].situacao === 'ativa') { // Para não sair somando 1 em todas as vezes que for disparado
        if (doacoes[indexDoacao].voluntario === false) { // Checa se são necessárias duas ou três confirmações (há voluntário ou não no processo)
            // verifica se já existem as duas confirmações
            if (doacoes[indexDoacao].confirmacaoDonatario === true && doacoes[indexDoacao].confirmacaoDoador === true) {
                doacoes[indexDoacao].status = "Doação finalizada";
                doacoes[indexDoacao].situacao = "concluída";
                usuarios[doadorDoacao].doacoesRealizadas = (doadorDoacao.doacoesRealizadas || 0) + 1;
                usuarios[donatarioDoacao].doacoesRecebidas = (donatarioDoacao.doacoesRecebidas || 0) + 1;
                localStorage.setItem('doacoes', JSON.stringify(doacoes));
                localStorage.setItem('listaUsuario', JSON.stringify(usuarios));
            }
        
        } else {
            let idVoluntario = doacoes[indexDoacao].voluntario;
            let voluntarioDoacao = buscarIndexUsuario(idVoluntario);
            // verificar se já existem todas as três confirmações
            if (doacoes[indexDoacao].confirmacaoDonatario === true && doacoes[indexDoacao].confirmacaoVoluntario === true && doacoes[indexDoacao].confirmacaoDoador === true) {
                doacoes[indexDoacao].status = "Doação finalizada";
                doacoes[indexDoacao].situacao = "concluída";
                usuarios[doadorDoacao].doacoesRealizadas = (doadorDoacao.doacoesRealizadas || 0) + 1;
                usuarios[donatarioDoacao].doacoesRecebidas = (donatarioDoacao.doacoesRecebidas || 0) + 1;
                usuarios[voluntarioDoacao].doacoesEntregues = (voluntarioDoacao.doacoesEntregues || 0) + 1;
                localStorage.setItem('doacoes', JSON.stringify(doacoes));
                localStorage.setItem('listaUsuario', JSON.stringify(usuarios));
            }
        }
    }
} 

function confirmarRecebimento(indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));

    // Faz o processo básico: confirmar a doação pelo donatário
    doacoes[indexDoacao].confirmacaoDonatario = true;
    localStorage.setItem('doacoes', JSON.stringify(doacoes));

    location.reload();
    conferirConfirmacoes(indexDoacao);
}

function solicitarVoluntario(indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));
    if (doacoes[indexDoacao].voluntario === false) {
        doacoes[indexDoacao].voluntario = true;
        doacoes[indexDoacao].confirmacaoVoluntario = false;
        localStorage.setItem('doacoes', JSON.stringify(doacoes));


        alert('VOLUNTÁRIO SOLICITADO!\nUm voluntário irá mediar a doação realizando a entrega ao donatário. Assim que um entregador aceitar o pedido, vocês poderão se comunicar para combinar a retirada.');
    } else {
        alert('VOLUNTÁRIO JÁ SOLICITADO!\nUm voluntário para mediar a doação já foi solicitado. Assim que um entregador aceitar o pedido, vocês poderão se comunicar para combinar a retirada.');
    }
    location.reload();
}

function reportarProblema(indexDoacao) {

    let doacoes = JSON.parse(localStorage.getItem('doacoes'));
    let problemasReportados = JSON.parse(localStorage.getItem('problemasReportados')) || [];
    let naturezaProblema = document.getElementById('naturezaProblema');
    let descricaoSituacao = document.getElementById('descrSituacao');

    // Confere o preenchimento do formulário
    if (naturezaProblema.value === '') {
        alert('PROBLEMA NÃO REPORTADO!\nSelecione a natureza do problema enfrentado.');
        naturezaProblema.focus();

    } else if (descricaoSituacao.value === '' || descricaoSituacao.value.length < 10) {
        alert('PROBLEMA NÃO REPORTADO!\nDescreva o problema enfrentado.');
        descrSituacao.focus();
    } else {
        let novoProblema = {
            idDoacao: doacoes[indexDoacao].id,
            relator: 'donatario',
            natureza: document.getElementById('naturezaProblema').value,
            descricao: document.getElementById('descrSituacao').value,
            doador: doacoes[indexDoacao].doador,
            donatario: doacoes[indexDoacao].donatario,
            voluntario: doacoes[indexDoacao].voluntario,
        };
        problemasReportados.push(novoProblema);
        localStorage.setItem('problemasReportados', JSON.stringify(problemasReportados));

        alert('PROBLEMA REPORTADO COM SUCESSO!\nSua notificação foi enviada à equipe ReAlimentar, que em breve retornará através do email principal cadastrado. Fique atento.');
        location.reload();
    };
}

function retirarVoluntario(indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));
    if (doacoes[indexDoacao].voluntario === true) {
        doacoes[indexDoacao].voluntario = false;
        delete doacoes[indexDoacao].confirmacaoVoluntario;
        localStorage.setItem('doacoes', JSON.stringify(doacoes));
        alert('PEDIDO RETIRADO!\nNão haverá mais um voluntário para essa entrega.');
    }
    location.reload();
}


window.addEventListener('DOMContentLoaded', () => {
    exibirDoacoesSolicitadas();
});


//Gerar comprovante de uma unica doação
function gerarComprovante(idDoacao) {
  const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
  const doacao = doacoes.find(d => String(d.id) === String(idDoacao));
  console.log("Doação encontrada:", doacao);

  const dataHora = new Date().toLocaleString();

  const userLogado = JSON.parse(localStorage.getItem("userLogado")) || {};

  const conteudo = `
    <div style="font-family: monospace; padding: 20px;">
      <div style="text-align:center;">********************************************</div>
      <div style="text-align:center;">ReAlimentar</div>
      <div style="text-align:center;">********************************************</div>
      <div>Doação: ${doacao.titulo}</div>
      <div>Peso: ${doacao.peso} kg</div>
      <div>Categoria: ${doacao.categoria}</div>
      <div>Status: ${doacao.status}</div>
      <div>Data da publicação: ${doacao.dataCadastroExibicao}</div>
      <div style="text-align:center;">--------------------------------------------</div>
      <div>Doador: ${userLogado.nomeUser || ""}</div>
      <div>E-mail: ${userLogado.emailUser || ""}</div>
      <div>Telefone: ${userLogado.telefone1User || ""}</div>
      <div style="text-align:center;">--------------------------------------------</div>
      <div style="text-align:center;">SUA DOAÇÃO FEZ A DIFERENÇA! 💚</div>
      <div style="text-align:center;">********************************************</div>
      <div style="text-align:center;">${dataHora}</div>
    </div>
  `;
  

  // Criar iframe invisível para impressão
  const iframe = document.createElement("iframe");
  iframe.style.display = "none";
  document.body.appendChild(iframe);

  iframe.contentDocument.open();
  iframe.contentDocument.write(`
    <html>
      <head>
        <title>Comprovante de Doação</title>
        <style>
            @media print {
            #cupom-impressao {
                display: flex !important;
                flex-wrap: wrap;
                justify-content: space-around;
                gap: 16px;
                padding: 16px;
            }

            .cupom-doacao {
                width: 45%;
                border: 1px dashed black;
                padding: 16px;
                margin-bottom: 16px;
                font-family: monospace;
                font-size: 14px;
                box-sizing: border-box;
                page-break-inside: avoid;
                text-align: justify;
            }

            .linha {
                margin: 10px;
                white-space: pre-wrap;
                padding: 0 24px;
                text-align: justify;
            }

            .linha.central {
                text-align: center !important;
                padding: 0;
            }
            }
            </style>
      </head>
      <body onload="window.print(); setTimeout(() => window.close(), 100);">
      <div id="cupom-impressao">
        <div id="cupom-doacao">${conteudo}</div>
     </div>
        
      </body>
    </html>
  `);
  iframe.contentDocument.close();
}
