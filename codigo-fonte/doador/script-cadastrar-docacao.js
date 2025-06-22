/* FUNCIONALIDADES DO DOADOR */

// Função que redimensiona e comprime a imagem
function redimensionarImagem(base64, maxLargura, maxAltura, callback) {
    const img = new Image();
    img.onload = function () {
        let largura = img.width;
        let altura = img.height;

        if (largura > maxLargura || altura > maxAltura) {
            if (largura / altura > maxLargura / maxAltura) {
                altura *= maxLargura / largura;
                largura = maxLargura;
            } else {
                largura *= maxAltura / altura;
                largura = maxLargura;
            }
        }

        const canvas = document.createElement('canvas');
        canvas.width = largura;
        canvas.height = altura;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, largura, altura);

        const imagemReduzida = canvas.toDataURL("image/jpeg", 0.7); // qualidade 70%
        callback(imagemReduzida);
    };
    img.src = base64;
}

/* FUNÇÃO - Alterar o cadastro da doação */
/* CADASTRO DE DOAÇÕES */
function cadastrarDoacao(){

    /* Atribui id às doações cadastradas */
    let ultimoId = parseInt(localStorage.getItem("ultimoIdDoacao")) || 0;
    let novoId = ultimoId + 1;
    localStorage.setItem("ultimoIdDoacao", novoId);

    /* Verificar imagem*/
     /* Lê arquivo de imagem, se houver */
    let fileInput = document.getElementById('imagemDoacao');
    let file = fileInput.files[0];

    // Função que continua com o cadastro após carregar ou não a imagem
    function prosseguirComCadastro(imagemBase64) {

        let usuario = JSON.parse(localStorage.getItem('userLogado'));

        if (usuario.tipoUser === "doador_pf") {
            doadorLogado = usuario.cpfUser;
        } else {
            doadorLogado = usuario.cnpjUser;
        }

        /* Parâmetros para conferir a data de validade inserida */
        let input = document.getElementById("dataValidade");
        let validadeInserida = input.value; 
        let dataDeValidade = new Date(validadeInserida + "T23:59:59Z");
        let dataAtual = new Date();

        console.log(`Data atual: ${dataAtual} e data de validade a ser considerada: ${dataDeValidade}`);

        let [ano, mes, dia] = validadeInserida.split("-");
        let dataFormatada = `${dia}/${mes}/${ano}`;

        /* Parâmetros para corrigir possível erro no peso */
        let pesoInserido = document.getElementById('pesoDoacao').value;
        let pesoConvertido = parseFloat(pesoInserido.replace(',', '.'));


        /* Confere o preenchimento do formulário */
        if (tituloDoacao.value == "" || tituloDoacao.value.length < 2) {
            tituloDoacao.focus();
            alert('CADASTRO NÃO REALIZADO!\nEscolha um título válido para a doação.');
        } else if (categoriaDoacao.value == "") {
            categoriaDoacao.focus();
            alert('CADASTRO NÃO REALIZADO!\nSelecione uma categoria para a doação.');
        } else if (dataValidade.value == "") {
            dataValidade.focus();
            alert('CADASTRO NÃO REALIZADO!\nInforme a data de validade da doação.');
        } else if (dataDeValidade < dataAtual){
            dataValidade.focus();
            alert('CADASTRO NÃO REALIZADO!\nVocê não pode inserir uma doação com data de validade expirada sem tempo suficiente para que a logística de doação seja realizada antes de a doação expirar.');
        } else if (pesoDoacao.value == "") {
            pesoDoacao.focus();
            alert('CADASTRO NÃO REALIZADO!\nInforme o peso da doação.');
        } else if (cidadeOrigem.value == "") {
            cidadeOrigem.focus();
            alert('CADASTRO NÃO REALIZADO!\nInforme a cidade de retirada da doação.');
        } else if (ufOrigem.value == "") {
            ufOrigem.focus();
            alert('CADASTRO NÃO REALIZADO!\nInforme o estado de retirada da doação.');
        } else {  
            /* Se estiver tudo certo, lê infos inseridas no HTML e forma o objeto da doação a integrar a lista simulação de bd */
            let novaDoacao = {
                titulo: document.getElementById('tituloDoacao').value,
                categoria: document.getElementById('categoriaDoacao').value,
                validade: dataDeValidade,
                validadeExibicao: dataFormatada,
                peso: pesoConvertido,
                descricao: document.getElementById('detalheDoacao').value,
                cidadeOrigem: document.getElementById('cidadeOrigem').value,
                ufOrigem: document.getElementById('ufOrigem').value,
                imagem: imagemBase64 || "",
                dataCadastro: new Date().toString('pt-BR'),
                dataCadastroExibicao: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
                id: novoId,
                situacao: 'ativa',
                status: 'Aguardando confirmação do doador',
                doador: doadorLogado,
            };

            /* Puxa a lista com as doações para acesso */
            const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];

            /* Acrescenta a doação na lista simulação de bd e salva no local storage*/
            doacoes.push(novaDoacao);
            localStorage.setItem('doacoes', JSON.stringify(doacoes));

            /* PARA CONTROLE - REMOVER DEPOIS */
            console.log('Doação cadastrada: ', novaDoacao);
            console.log('Todas as doações: ', doacoes);

            alert('DOAÇÃO CADASTRADA COM SUCESSO!\nAgradecemos pela parceria.\n\nNão se esqueça de revisar e confirmar a publicação da doação para que ela se torne visível aos donatários da ReAlimentar');
            window.location.href = 'doacoes_cadastradas.html';

        }
    
    }
        // Se não tem imagem, usa a padrão
    if (!file) {
        prosseguirComCadastro("/codigo-fonte/img/semimagem.jpg");
    } else {
        let reader = new FileReader();
        reader.onload = function (e) {
        redimensionarImagem(e.target.result, 800, 800, function (imagemBase64) {
            prosseguirComCadastro(imagemBase64);
        });
        };
        reader.readAsDataURL(file);
    }
}

function exibirDoacoesCadastradas () {

    /* DOADOR - EXIBIÇÃO DOS ITENS NA TELA DO DOADOR */

    /* Busca a lista que armazena os dados do perfil logado */
    let usuario = JSON.parse(localStorage.getItem('userLogado'));

    /* Atribui ao perfil logado uma identificação */
    let doadorLogado = "";
    if (usuario.tipoUser == "doador_pf") {
        doadorLogado = usuario.cpfUser;
    } else {
        doadorLogado = usuario.cnpjUser;
    }

    /* Inicia a lista que irá armazenar as doações */
    let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];


    /* Identifica o espaço em que elas devem ser inseridas */
    const containerExibirDoacoes = document.getElementById('container-doacoes');
    const contadorDoacoesFinalizadas = document.getElementById("contadorDoacoesFinalizadas");

    /* Critérios de exibição */
    /* Verifica se existe alguma doação ativa ou concluída */
    const existeDoacao = doacoes.some(doacao =>
    (doacao.doador === doadorLogado && (doacao.situacao === "ativa" || doacao.situacao === "concluída"))
    );

    /* Verifica quantas doações com status "Doação finalizada" existem */
    const doacoesFinalizadas = doacoes.filter(doacao =>
    doacao.doador === doadorLogado && doacao.status === "Doação finalizada"
    );

    /* Esconde contador se não houver doações finalizadas */
    if (contadorDoacoesFinalizadas) {
    if (doacoesFinalizadas.length === 0) {
        contadorDoacoesFinalizadas.style.display = 'none';
    } else {
        contadorDoacoesFinalizadas.style.display = 'block';
    }
    }

    if(!existeDoacao) { /* Caso não exista nada no local storage */

        
        const div = document.createElement('div'); /* Informa qual elemento será criado */
        div.classList.add('doacao'); /* Atribui classe ao elemento criado */
        /* Informa o conteúdo contido na div criada */
        div.innerHTML = `
        <p class="msg-sem-doacao">
        <span class="sem-doacao">Você ainda não tem nenuma doação ativa cadastrada.</span><br><br>
        Para inserir uma doação na ReAlimentar, acesse o gerenciamento de conta no menu "Doador" da barra de navegação e, em seguida, acesse a opção "Cadastrar Doação".<br><br>
        Sua doação precisará ser confirmada no menu "Doações Cadastradas" e depois disso ficará disponível para os donatários.<br><br>
        Sua ajuda faz a diferença na vida de outras pessoas!
        </p>

        `;

        const ocultar = document.querySelector('.ocultar'); // Seleciona a div que contém o filtro
        if (ocultar) { // Verifica se existe 
            ocultar.style.display = 'none'; // Oculta o botão filtro
        }
        
        containerExibirDoacoes.appendChild(div); /* Coloca a div criada dentro da existente no HTML */
    } else { /* Caso existam dados no local storage */
        
        /* Percorre os itens da lista de doações */
        doacoes.forEach((doacao, index) => {

            doacaoVencida(index);
            conferirConfirmacoes(index);

            if (doacao.doador === doadorLogado) {
                
                /* Permite nomear cada modal individualmente para poder acessar os itens específicos */
                let indiceDoacao = doacoes.indexOf(doacao);

                // Verificação das confirmações
                const semVoluntario = doacao.voluntario === false;
                const comVoluntario = typeof doacao.voluntario === 'string';

                if (semVoluntario && doacao.confirmacaoDoador && doacao.confirmacaoDonatario) {
                    doacao.status = 'Doação finalizada';
                }

                if (comVoluntario && doacao.confirmacaoDoador && doacao.confirmacaoDonatario && doacao.confirmacaoVoluntario) {
                    doacao.status = 'Doação finalizada';
                }
                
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
                
                /* Trata a informação do status para controlar a exibição */
                if (doacao.situacao == 'ativa' || doacao.situacao == 'concluída') {
                    
                    console.log(`Doação: ${doacao.titlo} - Data de validade registrada: ${doacao.validade} - Data de validade para exibir: ${doacao.validadeExibicao}`);

                    let validade = doacao.validade;
                    console.log(validade);
                    let dataModal = validade.substring(0, 10);
                    console.log(typeof(doacao.validade));
                    console.log(dataModal);

                    if (doacao.status == "Aguardando confirmação do doador") {
                        div.innerHTML = `
                            <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                            <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                            <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                            <p class="exibicaoStatusDoacao"><span class="info-negrito">Status:</span> ${doacao.status}</p>
                            <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validadeExibicao}</p>
                            <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
                            <p class="exibicaoCidadeOrigem" style="display: none;">${doacao.cidadeOrigem}</p>

                    

                            <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#modalRevisarDoacao_${indiceDoacao}">Disponibilizar</button>

                            <button type="button" class="btn btn-primary excluirDoacao" data-toggle="modal" data-target="#excluiDoacao_${indiceDoacao}">Excluir</button>


                        <!-- MODAL EDITAR DOAÇÃO -->
                            <div class="modal fade" id="modalRevisarDoacao_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalRevisarDoacao_${indiceDoacao}Label" aria-hidden="true">
                                <div class="modal-dialog" role="document">
                                    <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title" id="modalRevisarDoacao_${indiceDoacao}Label">Revisar e disponibilizar sua doação</h5>
                                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                        </button>
                                    </div>
                                    <div class="modal-body">
                                        <p>Antes de a sua doação ficar disponível na ReAlimentar você precisa conferir e confirmar as informações da doação que você cadastrou.<br>Caso seja necessário, faça as alterações por aqui.</p>
                        
                                        <div class="formEditarDoacao">
                                            <h6>Essa é a sua doação:</h6>
                                            <fieldset id="espaco-foto-doacao_${indiceDoacao}" class="foto-doacao-revisar">
                                                <img id="imagemDoacaoAtual_${indiceDoacao}" src="${doacao.imagem}" alt="Prévia da foto da doação" width="200px" height="170px" class="imagemDoacaoAtual">
                                                <div class="alinhamento">
                                                    <br>
                                                    <input type="file" accept="image/*" id="imagemEditada_${indiceDoacao}">
                                                </div>
                                                <script>
                                                document.getElementById("imagemEditada_${indiceDoacao}").addEventListener("change", function(event) {
                                                    const file = event.target.files[0];
                                                    const preview = document.getElementById("imagemDoacaoAtual_${indiceDoacao}");
                                                    if (file) {
                                                        const reader = new FileReader();
                                                        reader.onload = (e) => {
                                                            preview.src = e.target.result;
                                                            preview.style.display = 'block';
                                                            // Armazena temporariamente em um atributo para pegar no revisarDoacao()
                                                            preview.setAttribute('data-imagem-base64', e.target.result);
                                                        };
                                                        reader.readAsDataURL(file);
                                                    }
                                                });
                                            </script>
                                            </fieldset>
                                            <div class="itemEdicao">
                                                <label for="tituloDoacaoEditado_${indiceDoacao}">Título:</label>
                                                <input type="text" id="tituloDoacaoEditado_${indiceDoacao}" placeholder="${doacao.titulo}">
                                            </div>
                                            <div class="itemEdicao">
                                                <label for="categoriaDoacaoEditado_${indiceDoacao}">Categoria:</label>
                                                <select id="categoriaDoacaoEditado_${indiceDoacao}">
                                                    <option value="">${nomeCategoria}</option>
                                                    <option value="cereaisGraos">Cereais e Grãos</option>
                                                    <option value="hortifruti">Hortifruti</option>
                                                    <option value="laticinios">Laticínios</option>
                                                    <option value="proteinas">Proteínas</option>
                                                    <option value="frios">Frios</option>
                                                    <option value="refeicoesProntas">Refeições Prontas</option>
                                                    <option value="outros">Outros</option>
                                                </select>
                                            </div>
                                            <div class="itemEdicao">
                                                <label for="dataValidadeEdicao_${indiceDoacao}">Data de validade:</label>
                                                <input type="date" id="dataValidadeEdicao_${indiceDoacao}" value="${dataModal}">
                                            </div>
                        
                                            <div class="itemEdicao">
                                                <label for="pesoDoacaoEditado_${indiceDoacao}">Peso total:</label>
                                                <input type="number" id="pesoDoacaoEditado_${indiceDoacao}" placeholder="${doacao.peso} Kg">
                                            </div>
                                            <div class="itemEdicao">
                                                <label for="cidadeOrigemEditado_${indiceDoacao}">Cidade:</label>
                                                <input type="text" id="cidadeOrigemEditado_${indiceDoacao}" placeholder="${doacao.cidadeOrigem}">
                                            </div>
                                            <div class="itemEdicao">
                                                <label for="ufOrigemEditado_${indiceDoacao}">UF:</label>
                                                <select id="ufOrigemEditado_${indiceDoacao}" placeholder="teste">
                                                    <option value="">${doacao.ufOrigem}</option>
                                                    <option value="AC">Acre</option>
                                                    <option value="AL">Alagoas</option>
                                                    <option value="AP">Amapá</option>
                                                    <option value="AM">Amazonas</option>
                                                    <option value="BA">Bahia</option>
                                                    <option value="CE">Ceará</option>
                                                    <option value="DF">Distrito Federal</option>
                                                    <option value="ES">Espírito Santo</option>
                                                    <option value="GO">Goiás</option>
                                                    <option value="MA">Maranhão</option>
                                                    <option value="MT">Mato Grosso</option>
                                                    <option value="MS">Mato Grosso do Sul</option>
                                                    <option value="MG">Minas Gerais</option>
                                                    <option value="PA">Pará</option>
                                                    <option value="PB">Paraíba</option>
                                                    <option value="PR">Paraná</option>
                                                    <option value="PE">Pernambuco</option>
                                                    <option value="PI">Piauí</option>
                                                    <option value="RJ">Rio de Janeiro</option>
                                                    <option value="RN">Rio Grande do Norte</option>
                                                    <option value="RS">Rio Grande do Sul</option>
                                                    <option value="RO">Rondônia</option>
                                                    <option value="RR">Roraima</option>
                                                    <option value="SC">Santa Catarina</option>
                                                    <option value="SP">São Paulo</option>
                                                    <option value="SE">Sergipe</option>
                                                    <option value="TO">Tocantins</option>
                                                </select>
                                            </div>
                                            <div class="itemEdicao">
                                                <label for="detalheDoacaoEditado_${indiceDoacao}">Descrição:</label>
                                                <textarea id="detalheDoacaoEditado_${indiceDoacao}" placeholder="${doacao.descricao}"></textarea>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-primary btn-seguro" data-dismiss="modal" onclick="revisarDoacao(${indiceDoacao})">Pronta para doação!</button>
                                    </div>
                                    </div>
                                </div>
                            </div>


                            <!-- MODAL EXCLUIR DOAÇÃO -->
                            <div class="modal fade" id="excluiDoacao_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="excluiDoacao_${indiceDoacao}Label" aria-hidden="true">
                                <div class="modal-dialog" role="document">
                                    <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title" id="excluiDoacao_${indiceDoacao}Label">Excluir doação</h5>
                                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                        </button>
                                    </div>
                                    <div class="modal-body">
                                        <p>
                                        Ao excluir essa doação, ela não ficará visível para nenhum outro usuário da ReAlimentar.<br>
                                        Se tiver certeza de que deseja continuar, justifique a exclusão no campo abaixo. A doação será removida em seguida.
                                    </p>

                                    <p class="info-destaque">Caso apenas tenha detectado um erro no cadastro da doação, use o botão "Disponibilizar" na tela de doações cadastradas para editá-la.</p>

                                    <div class="doacao-a-excluir">
                                        <h6>Doação a ser excluída</h6>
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

                                    <div class="form-exclusao">
                                        <label for="justExlusaoDoacao_${indiceDoacao}" class="rotulo">Justifique a exclusão da doação:</label>
                                        <textarea id="justExclusaoDoacao_${indiceDoacao}" placeholder="Ex: item foi descartado e não é mais possível realizar a doação / item se tornou inapropriado para consumo antes da data prevista"></textarea>
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-secondary btn-seguro" data-dismiss="modal">Fechar</button>
                                    <button type="button" class="btn btn-primary btn-atencao" onclick="excluirDoacao(${indiceDoacao})">Excluir doação</button>
                                    </div>
                                    </div>
                                </div>
                            </div>
                        `;
                    
                        containerExibirDoacoes.appendChild(div);
                        

                    } else if (doacao.status == "Disponível para solicitações") {

                        div.innerHTML = `
                            <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                            <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                            <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                            <p class="exibicaoStatusDoacao"><span class="info-negrito">Status:</span> ${doacao.status}</p>
                            <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validadeExibicao}</p>
                            <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
                            <p class="exibicaoCidadeOrigem" style="display: none;">${doacao.cidadeOrigem}</p>

                            <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#mostrarSolicitacoes_${indiceDoacao}">Ver solicitações</button>

                            <button type="button" class="btn btn-primary excluirDoacao" data-toggle="modal" data-target="#modalExcluirDoacao_${indiceDoacao}">Excluir</button>  


                            <!-- MODAL DE EXIBIÇÃO DE SOLICITAÇÕES -->
                            <div class="modal fade" id="mostrarSolicitacoes_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="mostrarSolicitacoes_${indiceDoacao}Label" aria-hidden="true">
                                <div class="modal-dialog" role="document">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title" id="mostrarSolicitacoes_${indiceDoacao}Label">Solicitações recebidas</h5>
                                            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                            <span aria-hidden="true">&times;</span>
                                            </button>
                                        </div>
                                        <div class="modal-body">
                                            <div class="container-solicitacoes"></div>
                                        </div>
                                        <div class="modal-footer footer-com-logo">
                                            <img src="/codigo-fonte/img/ReAlimentar - Colorido.png" width= "200px">
                                        </div>
                                    </div>
                                </div>
                            </div>


                            <!-- MODAL EXCLUIR DOAÇÃO -->
                            <div class="modal fade" id="modalExcluirDoacao_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalExcluirDoacaoLabel_${indiceDoacao}" aria-hidden="true">
                            <div class="modal-dialog" role="document">
                                <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title" id="modalExcluirDoacaoLabel_${indiceDoacao}">Excluir doação</h5>
                                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div class="modal-body">
                                    <p>
                                        Ao excluir essa doação, ela não ficará visível para nenhum outro usuário da ReAlimentar.<br>
                                        Se tiver certeza de que deseja continuar, justifique a exclusão no campo abaixo. A doação será removida em seguida.
                                    </p>

                                    <div class="doacao-a-excluir">
                                        <h6>Doação a ser excluída</h6>
                                        <div class="item-visualizacao-exclusao">
                                            <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada" height="auto" width="200px">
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

                                    <div class="form-exclusao">
                                        <label for="justExlusaoDoacao_${indiceDoacao}" class="rotulo">Justifique a exclusão da doação:</label>
                                        <textarea id="justExclusaoDoacao_${indiceDoacao}" placeholder="Ex: item foi descartado e não é mais possível realizar a doação / item se tornou inapropriado para consumo antes da data prevista"></textarea>
                                    </div>

                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-secondary btn-seguro" data-dismiss="modal">Fechar</button>
                                    <button type="button" class="btn btn-primary btn-atencao" onclick="excluirDoacao(${indiceDoacao})">Excluir doação</button>
                                </div>
                                </div>
                            </div>
                            </div>

                        `
                        containerExibirDoacoes.appendChild(div);



                        /* Para preencher o modal de solicitações em aberto */

                        /* Identifica o espaço em que as solicitações devem ser inseridas */
                        const modalSolicitacoes = document.getElementById(`mostrarSolicitacoes_${indiceDoacao}`);
                        const containerExibirSolicitacoes = modalSolicitacoes.querySelector('.container-solicitacoes');


                        /* Cria e dá classe para a div de cabeçalho das dolicitações recebdias */
                        const divCabecalho = document.createElement('div');
                        divCabecalho.classList.add('cabecalho-container-solicitacoes');

                        let temPedidoRealizado = doacao.pedidos.some(pedido => pedido.situacaoPedido === "realizado");
                    
                        if (temPedidoRealizado) {

                            divCabecalho.innerHTML = `
                                    <h5>Solicitações em aberto</h5>
                                    <p class="info-destaque">Após o aceite você terá acesso a mais informações do donatário</p>
                                `;
                            containerExibirSolicitacoes.appendChild(divCabecalho);

                            doacao.pedidos.forEach((pedido, indicePedido) => {

                                
                                /* Identifica o solicitante */
                                let usuarios = JSON.parse(localStorage.getItem('listaUsuario'));
                                let idsolicitante = pedido.identificacaoSolicitante;
                                let solicitante = usuarios.find(usuario => usuario.cpfUser === idsolicitante || usuario.cnpjUser === idsolicitante);

                                if (pedido.situacaoPedido === "realizado") {
                                    /* Cria e dá classe para cada div de exibição das solicitações recebidas */
                                    const divPedido = document.createElement('div');
                                    divPedido.classList.add('solicitacao');
                                    divPedido.innerHTML = `
                                        <figure class="exib-padrao-donatario">
                                            <img src="/codigo-fonte/img/profile.png">
                                        </figure>
                                        <p class="nome-solicitante">${pedido.nome}</p>
                                        <p class= "intro-solicitante">solicitou essa doação!</p>
                                    
                                        <div class="info-solicitante">
                                            <p class="rotulo">Solicitação</p>
                                            <p class="conteudo">${pedido.dataPedido}</p>
                                        </div>
                                        <div class="info-solicitante">
                                            <p class="rotulo">Localização</p>
                                            <p class="conteudo">${pedido.localidade}</p>
                                        </div>
                                        <div class="info-solicitante">
                                            <p class="rotulo">Reputação</p>
                                            <p class="conteudo"><i class="bi bi-star"></i> ${solicitante.avaliacao == ''? 'Sem avaliação' : solicitante.avaliacao + '/5'}</p>
                                        </div>
                                        <div class="acao-solicitante">
                                            <button class="interacaoDoacao" onclick="aceitarSolicitacao(${indiceDoacao}, ${indicePedido})">Aceitar</button>
                                            <button class="interacaoDoacao" onclick="recusarSolicitacao(${indiceDoacao}, ${indicePedido})">Recusar</button>
                                        </div>
                                    `;
                                    containerExibirSolicitacoes.appendChild(divPedido);
                                }

                            });

                        } else {

                            divCabecalho.innerHTML = `
                                    <h5 style="padding-bottom: 16px">Recebendo solicitações</h5>
                                    <p class="info-destaque">Sua doação já está disponível para os donatários, mas ainda não há nenhuma solicitação. Confira novamente mais tarde.</p>
                                `;
                            containerExibirSolicitacoes.appendChild(divCabecalho);
                        }


                    } else if (doacao.status == "Aguardando entrega ou retirada" && doacao.confirmacaoDoador === false) {
                        
                        const listaUsuarios = JSON.parse(localStorage.getItem('listaUsuario'));
                        const idDonatario = doacao.donatario;

                        const infosDonatario = listaUsuarios.find(usuario => usuario.cpfUser === idDonatario || usuario.cnpjUser === idDonatario); // Para pegar os dados sensíveis do donatario



                        const solicitacoesDoacao = doacoes[indiceDoacao].pedidos;

                        const infosSolicitacao = solicitacoesDoacao.find(solicitacao => solicitacao.situacaoPedido === 'aceito');
                        

                        let doadorLogado = JSON.parse(localStorage.getItem('userLogado'));

                        div.innerHTML = `
                            <img src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
                            <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
                            <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
                            <p class="exibicaoStatusDoacao"><span class="info-negrito">Status:</span> ${doacao.status}</p>
                            <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validadeExibicao}</p>
                            <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>

                            <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#modalSolicitacaoAndamento_${indiceDoacao}">Mais opções</button>
                            <button type="button" class="btn btn-primary excluirDoacao" data-toggle="modal" data-target="#modalReportarProblema_${indiceDoacao}">Reportar um problema</button>

                            
                            <!-- Modal Solicitação em andamento -->
                            <div class="modal fade" id="modalSolicitacaoAndamento_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalSolicitacaoAndamento_${indiceDoacao}Label" aria-hidden="true">
                                <div class="modal-dialog" role="document">
                                    <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title" id="modalSolicitacaoAndamento_${indiceDoacao}Label">Mais opções</h5>
                                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                        </button>
                                    </div>
                                    <div class="modal-body">
                                        <div class="cabecalho-solicitacao-aceita">
                                            <h5>Solicitação aceita</h5>
                                        </div>
                                        <div class="solicitacao-aceita">
                                            <figure class="exib-padrao-donatario">
                                                <img src="https://cdn-icons-png.flaticon.com/512/1144/1144760.png">
                                            </figure>
                                            <p class="nome-solicitante">${infosDonatario.nomeUser || infosDonatario.nomefantasiaUser}</p>
                                            <p class= "intro-solicitante">irá receber sua doação!</p>

                                            <div class="info-solicitante">
                                                <p class="rotulo">Solicitação</p>
                                                <p class="conteudo">${infosSolicitacao.dataPedido}</p>
                                            </div>

                                            <div class="info-solicitante">
                                                <p class="rotulo">Localização</p>
                                                <p class="conteudo">${infosSolicitacao.localidade}</p>
                                            </div>

                                            <div class="info-solicitante">
                                                <p class="rotulo">Reputação</p>
                                                <p class="conteudo"><i class="bi bi-star"></i> ${infosDonatario.avaliacao == ''? 'Sem avaliação' : infosDonatario.avaliacao + '/5'}</p>
                                            </div>

                                            <div class="interacao-solicitacao-aceita">
                                                <button type="button" class="btn btn-primary interacaoDoacao" data-toggle="modal" data-target="#modalInformacoesEntrega_${indiceDoacao}">Instruções</button>
                                                <button class="interacaoDoacao" onclick="solicitarVoluntario(${indiceDoacao})">Pedir voluntário</button>
                                                <button class="btn btn-primary interacaoDoacao btn-centralizado" data-toggle="modal" data-target="#modalConfirmarDoacao_${indiceDoacao}" onclick="">Confirmar entrega</button>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="modal-footer footer-com-logo">
                                        <img src="/codigo-fonte/img/ReAlimentar - Colorido.png" width= "200px">
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Modal informações de entrega -->
                        <div class="modal fade" id="modalInformacoesEntrega_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalInformacoesEntrega_${indiceDoacao}Label" aria-hidden="true">
                            <div class="modal-dialog" role="document">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title" id="modalInformacoesEntrega_${indiceDoacao}Label">Instruções para a doação de ${doacao.titulo.toLowerCase()}</h5>
                                        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                        <span aria-hidden="true">&times;</span>
                                        </button>
                                    </div>
                                    <div class="modal-body">
                                        <div class="informacoes-doacao">
                                            <h5>Instruções</h5>
                                            <p>Abaixo estão as informações de contato e de entrega necessários para concluir essa doação. Para sua segurança, recomendamos que utilize o código gerado para confirmar a identidade dos demais envolvidos.</p>
                                            <div class="infos-donatario">
                                                <h6>Informações do donatário</h6>
                                                
                                                <!-- INSERIR AQUI -->
                                                <div class='exibicao-donatario'></div>

                                                <div class="item-info-entrega">
                                                    <p class="rotulo">Endereço</p>
                                                    <p class="conteudo">${infosDonatario.logradouroUser}, nº ${infosDonatario.numeroendUser}${infosDonatario.complementoUser == ''? ', bairro ' + infosDonatario.bairroUser + ' - ' + infosDonatario.cidadeUser + '/' + infosDonatario.ufUser + ' - ' + infosDonatario.cepUser : ' - ' + infosDonatario.complementoUser + ', bairro ' + infosDonatario.bairroUser + ' - ' + infosDonatario.cidadeUser + '/' + infosDonatario.ufUser + ' - ' + infosDonatario.cepUser}</p>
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


                        <!-- Modal reportar um problema -->
                        <div class="modal fade" id="modalReportarProblema_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalReportarProblema_${indiceDoacao}Label" aria-hidden="true">
                            <div class="modal-dialog" role="document">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title" id="modalReportarProblema_${indiceDoacao}Label">Informe um problema</h5>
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
                                            <option value="contato-donatario">Contato com o donatário</option>
                                            <option value="contato-voluntario">Contato com o voluntário</option>
                                            <option value="entrega-donatario">Entrega da doação ao donatário</option>
                                            <option value="retirada-donatario">Retirada da doação pelo donatário</option>
                                            <option value="retirada-voluntario">Retirada da doação pelo voluntário</option>
                                            <option value="outra">Outra</option>
                                        </select>

                                        <label for="descrSituacao">Descrição da situação</label>
                                        <textarea id="descrSituacao" placeholder="Detalhe ao máximo possível o problema enfrentado"></textarea>
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-secondary btn-atencao" data-dismiss="modal">Fechar</button>
                                        <button type="button" class="btn btn-primary btn-seguro" onclick="reportarProblema(${indiceDoacao})">Enviar mensagem</button>
                                    </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Modal confirmar doação -->
                            <div class="modal fade" id="modalConfirmarDoacao_${indiceDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalConfirmarDoacao_${indiceDoacao}Label" aria-hidden="true">
                                <div class="modal-dialog" role="document">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title" id="modalConfirmarDoacao_${indiceDoacao}Label">Confirmar entrega</h5>
                                            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                            <span aria-hidden="true">&times;</span>
                                            </button>
                                        </div>
                                        <div class="modal-body corpo-modal-confirmacao">
                                            <h5>Confirmação</h5>
                                            <p>${doadorLogado.nomeExibicao}, ao confirmar entrega você declara que a doação de ${doacao.titulo.toLowerCase()} cadastrada na ReAlimentar foi retirada pelo donatário ou pelo voluntário responsável (caso um tenha sido solicitado) ou foi entregue ao donatário sob sua responsabilidade.</p>

                                            <div class="mensagem-destaque">
                                                <p class="info-negrito subtitulo-modal-confirmacao">Esteja ciente das informações abaixo</p>
                                                <p>A doação só ganhará status definitivo de finalizada quando houver a confirmação de todos os envolvidos no processo.</p>
                                                <p>É muito importante para o gerenciamento e para a funcionalidade da plataforma que você realize a avaliação dos demais usuários e do processo de doação na ReAlimentar.</p>
                                            </div>
                                            <p>Nossa equipe agradece a ajuda na transformação da vida de outras pessoas!</p>
                                        </div>
                                        <div class="modal-footer">
                                            <button type="button" class="btn btn-secondary btn-atencao" data-dismiss="modal">Fechar</button>
                                            <button type="button" class="btn btn-primary btn-seguro" onclick="confirmarEntregaDoador(${indiceDoacao})" >Confirmar</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `
                        containerExibirDoacoes.appendChild(div);


                        // Controle da exibição das informações do donatário
                        const modalEntrega = document.getElementById(`modalInformacoesEntrega_${indiceDoacao}`);
                        const espacoInfosDonatario = modalEntrega.querySelector('.exibicao-donatario');
                        let divDadosDonatario = document.createElement('div');
                        divDadosDonatario.classList.add('dados-especificos');

                        if (infosDonatario.cpfUser) {
                            if (infosDonatario.telefone2User === '') {
                                let telefone = infosDonatario.telefone1User;
                                let wpp = infosDonatario.whatsapp1User;
                                let preenchimentoTel = preencherTelefone(telefone, wpp);
                                divDadosDonatario.innerHTML = `

                                    <div class="item-info-entrega">
                                        <p class="rotulo">Nome</p>
                                        <p class="conteudo">${infosDonatario.nomeUser}</p>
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
                                        <p class="conteudo">${infosDonatario.emailUser}</p>
                                    </div>
                                `;
                                espacoInfosDonatario.appendChild(divDadosDonatario);

                            } else {
                                let telefone1 = infosDonatario.telefone1User;
                                let wpp1 = infosDonatario.whatsapp1User;
                                let preenchimentoTel1 = preencherTelefone(telefone1, wpp1);

                                let telefone2 = infosDonatario.telefone2User;
                                let wpp2 = infosDonatario.whatsapp1User;
                                let preenchimentoTel2 = preencherTelefone(telefone2, wpp2);
                                divDadosDonatario.innerHTML = `
                                    <div class="item-info-entrega">
                                        <p class="rotulo">Nome</p>
                                        <p class="conteudo">${infosDonatario.nomeUser}</p>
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
                                        <p class="conteudo">${infosDonatario.emailUser}</p>
                                    </div>
                                `;
                                espacoInfosDonatario.appendChild(divDadosDonatario);
                            }
                        } else {
                            
                            divDadosDonatario.innerHTML = `
                                <div class="item-info-entrega-pj">
                                    <p class="rotulo">Nome</p>
                                    <p class="conteudo">${infosDonatario.nomefantasiaUser}</p>
                                </div>
                                <div class="item-info-entrega-pj">
                                    <p class="rotulo">Atuação</p>
                                    <p class="conteudo">${infosDonatario.atuacaoUser}</p>
                                </div>
                                <div class="item-info-entrega-pj">
                                    <p class="rotulo">Código</p>
                                    <p class="conteudo">${doacao.codigoSeguranca}</p>
                                </div>
                                <div class="item-info-entrega-pj">
                                    <p class="rotulo">Nome do responsável</p>
                                    <p class="conteudo">${infosDonatario.nomeExibicao}</p>
                                </div>
                                <div class="item-info-entrega-pj">
                                    <p class="rotulo">Cargo</p>
                                    <p class="conteudo">${infosDonatario.cargoUser}</p>
                                </div>
                                <div class="item-info-entrega-pj">
                                    <p class="rotulo">Principal</p>
                                    <p class="conteudo">${infosDonatario.telefone1User}</p>
                                </div>
                                <div class="item-info-entrega-pj">
                                    <p class="rotulo">Setor</p>
                                    <p class="conteudo">${infosDonatario.telefone2User}</p>
                                </div>
                                <div class="item-info-entrega-pj">
                                    <p class="rotulo">Responsável</p>
                                    <p class="conteudo">${infosDonatario.telefone3User}</p>
                                </div>
                                <div class="item-info-entrega">
                                    <p class="rotulo">Email</p>
                                    <p class="conteudo">${infosDonatario.emailUser}</p>
                                </div>
                            `;
                            espacoInfosDonatario.appendChild(divDadosDonatario);

                        };

                        /* Controle da exibição das informações de entrega */
                        const infosEntrega = modalEntrega.querySelector('.informacoes-doacao');
                        const divVoluntario = document.createElement('div');
                        divVoluntario.classList.add('infos-voluntario');
                        
                        /* Se tiver pedido voluntário - ATENÇÃO: não está funcionando */
                        if (typeof(doacao.voluntario) === 'boolean') {
                            if (doacao.voluntario === true) {

                                divVoluntario.innerHTML = `
                                    <div class="item-info-entrega item-inteiro">
                                        <h6>Buscando um voluntário</h6>
                                        <p class="conteudo">Ainda não encontramos um voluntário para a sua doação. Assim que alguém manifestar interesse, você verá as informações de contato aqui.</p>
                                    </div>
                                    <button class="interacaoDoacao btn-cancela-voluntario" onclick="retirarVoluntario(${indiceDoacao})">Retirar pedido de voluntário</button>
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

                    } else if (doacao.status == "Doação finalizada" || doacao.confirmacaoDoador === true) {

                        // ATENÇÃO
                        const usuarios = JSON.parse(localStorage.getItem('listaUsuario'));
                        const idDonatario = doacao.donatario;
                        const idVoluntario = doacao.voluntario;

                        const donatario = usuarios.find(usuario => usuario.cpfUser === idDonatario || usuario.cnpjUser === idDonatario); 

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
                            <p class="exibicaoStatusDoacao"><span class="info-negrito">Status:</span> ${doacao.status === 'Doação finalizada' ? doacao.status : "Aguardando demais confirmações"}</p>
                            <p class="exibicaoDonatario"><span class="info-negrito">Donatário:</span> ${donatario.nomeExibicao}</p>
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
                        containerExibirDoacoes.appendChild(div);
                        
                    }
                }
                
            }

        });
    }
}

function revisarDoacao(index) {

    /* Puxa a lista com as doações para acesso */
    const listaDoacoes = JSON.parse(localStorage.getItem('doacoes'));

    let doacao = listaDoacoes[index];

    /* Coleta os itens que podem ter sido alterados no modal */
    let novoTitulo = document.getElementById(`tituloDoacaoEditado_${index}`).value;
    let novaCategoria = document.getElementById(`categoriaDoacaoEditado_${index}`).value;
    let novaValidade = document.getElementById(`dataValidadeEdicao_${index}`).value;
    let novoPeso = document.getElementById(`pesoDoacaoEditado_${index}`).value;
    let novaDescricao = document.getElementById(`detalheDoacaoEditado_${index}`).value;
    let novaCidadeOrigem = document.getElementById(`cidadeOrigemEditado_${index}`).value;
    let novaUFOrigem = document.getElementById(`ufOrigemEditado_${index}`).value;
    let inputImagem = document.getElementById(`imagemEditada_${index}`);
    let novaImagemArquivo = inputImagem.files[0];


    /* Modifica os valores caso haja alteração */
    if (novoTitulo !== "") {
        listaDoacoes[index].titulo = novoTitulo;
        /* Atualiza o local storage */
        localStorage.setItem('doacoes', JSON.stringify(listaDoacoes))
    }

    if (novaCategoria !== "") {
        listaDoacoes[index].categoria = novaCategoria;
        
        /* Atualiza o local storage */
        localStorage.setItem('doacoes', JSON.stringify(listaDoacoes))
    }
    
    if (novaValidade !== "") {

        let dataDeValidade = new Date(novaValidade + "T23:59:59Z");
        let dataAtual = new Date();
        let [ano, mes, dia] = novaValidade.split("-");
        let dataFormatada = `${dia}/${mes}/${ano}`;

        if (dataDeValidade < dataAtual) {
            alert('EDIÇÃO NÃO REALIZADA!\nVocê não pode inserir uma doação com data de validade expirada sem tempo suficiente para que a logística de doação seja realizada antes de a doação expirar.');
            return;

        } else {
            listaDoacoes[index].validadeExibicao = dataFormatada;
            listaDoacoes[index].validade = dataDeValidade;
            /* Atualiza o local storage */
            localStorage.setItem('doacoes', JSON.stringify(listaDoacoes))
        }
    }
    
    if (novoPeso !== "") {
        listaDoacoes[index].peso = novoPeso;
        /* Atualiza o local storage */
        localStorage.setItem('doacoes', JSON.stringify(listaDoacoes))
    }
    
    if (novaDescricao !== "") {
        listaDoacoes[index].descricao = novaDescricao;
        /* Atualiza o local storage */
        localStorage.setItem('doacoes', JSON.stringify(listaDoacoes))
    }
    
    if (novaCidadeOrigem !== "") {
        listaDoacoes[index].cidadeOrigem = novaCidadeOrigem;
        /* Atualiza o local storage */
        localStorage.setItem('doacoes', JSON.stringify(listaDoacoes))
    }
    
    if (novaUFOrigem !== "") {
        listaDoacoes[index].ufOrigem = novaUFOrigem;
        /* Atualiza o local storage */
        localStorage.setItem('doacoes', JSON.stringify(listaDoacoes))
    }
    
    if (novaImagemArquivo) {
        let reader = new FileReader();
        reader.onload = function (e) {
            doacao.imagem = e.target.result;
            localStorage.setItem('doacoes', JSON.stringify(listaDoacoes));
            // Atualiza a interface ou recarrega a lista se necessário
        };
        reader.readAsDataURL(novaImagemArquivo);
    } else {
        localStorage.setItem('doacoes', JSON.stringify(listaDoacoes));
    }

    listaDoacoes[index].confirmacaoDoador = false;
    listaDoacoes[index].pedidos = [];
    listaDoacoes[index].status = "Disponível para solicitações";
    localStorage.setItem('doacoes', JSON.stringify(listaDoacoes));

    location.reload();
    alert('DOAÇÃO DISPONIBILIZADA!\nAgora a sua contribuição ficará visível aos donatários da ReAlimentar para que possam solicitar o recebimento.');
    
}

function excluirDoacao(index) {

    /* Puxa a lista com as doações para acesso */
    const listaDoacoes = JSON.parse(localStorage.getItem('doacoes'));
    /* Coleta a justificativa inserida no modal */
    let justificativa = document.getElementById(`justExclusaoDoacao_${index}`).value;

    const dataHoraFormatada = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });

    /* Confere o preenchimento do formulário */
    if (justificativa.length < 5) {
        alert('EXCLUSÃO NÃO REALIZADA!\nApresente uma justificativa para a exclusão.')

    } else {
        /* Acrescenta a informação de exclusão ao objeto e atualiza seu status na lista que simula o bd */
        listaDoacoes[index].justExclusao = justificativa;
        listaDoacoes[index].situacao = "inativa";
        listaDoacoes[index].status = "Excluída pelo doador";
        listaDoacoes[index].dataExclusao = dataHoraFormatada;
        localStorage.setItem('doacoes', JSON.stringify(listaDoacoes));
        alert('DOAÇÃO EXCLUÍDA COM SUCESSO!\nDoação excluída da ReAlimentar e não está mais disponível para os donatários.');
        location.reload();
    }
    
}

function recusarSolicitacao(indexDoacao, indexPedido) {

    /* Puxa os dados do armazenamento local */
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));

    doacoes[indexDoacao].pedidos[indexPedido].situacaoPedido = "recusado";

    alert(`PEDIDO RECUSADO!\n${doacoes[indexDoacao].pedidos[indexPedido].nome} verá que seu pedido foi retirado da lista de possíveis donatários.`);

    localStorage.setItem('doacoes', JSON.stringify(doacoes));
    location.reload(); /* ATENÇÃO - Tentar outra alternativa */
}

function gerarCodigoSeguranca() {
    let codigoSeguranca = '';
    for (let i=0; i<5; i++) {
        let numero = Math.floor(Math.random()*10);
        codigoSeguranca += numero.toString();
    }
    return codigoSeguranca
}

function aceitarSolicitacao(indexDoacao, indexPedido) {

    /* Puxa os dados do armazenamento local */
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));

    doacoes[indexDoacao].pedidos[indexPedido].situacaoPedido = "aceito";
    doacoes[indexDoacao].status = "Aguardando entrega ou retirada";
    doacoes[indexDoacao].voluntario = false;
    doacoes[indexDoacao].donatario = doacoes[indexDoacao].pedidos[indexPedido].identificacaoSolicitante;
    doacoes[indexDoacao].confirmacaoDonatario = false;

    /* Recusa automaticamente os demais pedidos recebidos */
    doacoes[indexDoacao].pedidos.forEach(pedido =>{
        if (pedido.situacaoPedido === "realizado") {
            pedido.situacaoPedido = "recusado";
        }
    });

    let codigoSeguranca = gerarCodigoSeguranca();
    doacoes[indexDoacao].codigoSeguranca = codigoSeguranca;

    alert(`PEDIDO ACEITO!\n${doacoes[indexDoacao].pedidos[indexPedido].nome} verá que se tornou o donatário da sua doação.`);

    localStorage.setItem('doacoes', JSON.stringify(doacoes));
    location.reload(); /* ATENÇÃO - Tentar outra alternativa */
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

function solicitarVoluntario(indexDoacao) {

    let doacoes = JSON.parse(localStorage.getItem('doacoes'));
    if (doacoes[indexDoacao].voluntario === false) {
        doacoes[indexDoacao].voluntario = true;
        doacoes[indexDoacao].confirmacaoVoluntario = false;
        localStorage.setItem('doacoes', JSON.stringify(doacoes));

        // document.getElementById('btn-pedir-voluntario').disabled = true; - ATENÇÃO: Não funcionou

        alert('VOLUNTÁRIO SOLICITADO!\nUm voluntário irá mediar a doação realizando a entrega ao donatário. Assim que um entregador aceitar o pedido, vocês poderão se comunicar para combinar a retirada.');
    } else {
        alert('VOLUNTÁRIO JÁ SOLICITADO!\nUm voluntário para mediar a doação já foi solicitado. Assim que um entregador aceitar o pedido, vocês poderão se comunicar para combinar a retirada.');
    }
    location.reload();
    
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
 

function confirmarEntregaDoador(indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));

    // Faz o processo básico: confirmar a doação pelo doador
    doacoes[indexDoacao].confirmacaoDoador = true;
    localStorage.setItem('doacoes', JSON.stringify(doacoes));
    location.reload();

    conferirConfirmacoes(indexDoacao);
    location.reload();
    exibirDoacoesCadastradas();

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
            relator: 'doador',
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

function doacaoVencida (indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes'));

    let dataAtual = new Date();
    let dataValidade = new Date(doacoes[indexDoacao].validade);
    if (dataValidade < dataAtual) {
        console.log(`A doação ${doacoes[indexDoacao].titulo} venceu`);
        doacoes[indexDoacao].status = 'Vencida antes da doação';
        doacoes[indexDoacao].situacao = 'expirada'
        localStorage.setItem("doacoes", JSON.stringify(doacoes));
    }
}


window.addEventListener('DOMContentLoaded', () => {
    exibirDoacoesCadastradas();
});



// Contador das doações
function atualizarDoacoesNoLocalStorage(novasDoacoes) {
  localStorage.setItem("doacoes", JSON.stringify(novasDoacoes));
  atualizarContador();  // chama função para atualizar o contador na tela
}

function contarDoacoesFinalizadas() {
  const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
  const finalizadas = doacoes.filter(doacao => doacao.status === "Doação finalizada");
  return finalizadas.length;
}

function atualizarContador() {
  document.getElementById("numeroDoacoes").textContent = contarDoacoesFinalizadas();
}

// Atualiza o contador ao carregar a página
atualizarContador();



// Gerar relatório
  // Buscando os parametros
  const params = new URLSearchParams(window.location.search);
  if (params.get("imprimir") === "1") {
    setTimeout(() => {
      const userLogado = JSON.parse(localStorage.getItem("userLogado")) || {};
      const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
      const container = document.getElementById("cupom-impressao");
      if (!container) {
        console.error("Div não encontrada na página.");
        return;
      }
      container.innerHTML = "";

      // ajustar busca da data pelo parametro date do modal
      const dataInicio = params.get("inicio") ? new Date(params.get("inicio") + "T00:00:00") : null;
      const dataFim = params.get("fim") ? new Date(params.get("fim") + "T23:59:59") : null;

      const identificadorUsuario = userLogado.cpfUser || userLogado.cnpjUser || "";

      function converteDataCadastro(dataStr) {
        const [data, hora] = dataStr.split(", ");
        if (!data || !hora) return new Date("Invalid");

        const [dia, mes, ano] = data.split("/");
        const [h, m, s] = hora.split(":");

        return new Date(`${ano}-${mes}-${dia}T${h}:${m}:${s}`);
        }

      const doacoesFiltradas = doacoes.filter(doacao => {
        console.log(converteDataCadastro("03/06/2025, 21:12:52"));


        if (doacao.doador !== identificadorUsuario) return false;
        if (!doacao.dataCadastroExibicao) return false;

        const dataCadastroExibicao = converteDataCadastro(doacao.dataCadastroExibicao);

        if (dataInicio && dataCadastroExibicao < dataInicio) return false;
        if (dataFim && dataCadastroExibicao > dataFim) return false;

        return true;
      });

      // criando a exibição
      if (doacoesFiltradas.length === 0) {
        const div = document.createElement('div');
        div.classList.add('cupom-doacao');
        div.innerHTML = `<p class="msg-sem-doacao">Nenhuma doação encontrada no período selecionado.</p>`;
        container.appendChild(div);
      } else {
        doacoesFiltradas.forEach((doacao) => {
          const seInativa = doacao.situacao?.toLowerCase() === "inativa";
          const div = document.createElement("div");
          div.classList.add("cupom-doacao");

          const dataHora = new Date().toLocaleString();

          div.innerHTML = `

            <div class="linha central">********************************************</div>
            <div class="linha central">ReAlimentar</div>
            <div class="linha central">********************************************</div>
            <div class="linha">Doação: ${doacao.titulo}</div>
            <div class="linha">Peso: ${doacao.peso} kg</div>
            <div class="linha">Categoria: ${doacao.categoria}</div>
            <div class="linha">Status: ${doacao.status}</div>
            <div class="linha">Data da publicação: ${doacao.dataCadastroExibicao}</div>
            ${seInativa && doacao.justExclusao ? `<div class="linha">Justificativa: ${doacao.justExclusao}</div>
                                                  <div class="linha">Data da exclusão: ${doacao.dataExclusao}</div>` : ""}
            <div class="linha central">--------------------------------------------</div>
            <div class="linha">Doador: ${userLogado.nomeUser || ""}</div>
            <div class="linha">E-mail: ${userLogado.emailUser || ""}</div>
            <div class="linha">Telefone: ${userLogado.telefone1User || ""}</div>
            <div class="linha central">--------------------------------------------</div>
            <div class="linha central">SUA DOAÇÃO FEZ A DIFERENÇA! 💚</div>
            <div class="linha central">********************************************</div>
            <div class="linha central">${dataHora}</div>
          `;
        // ocultando o botão filtro
          const ocultar = document.querySelector('.ocultar');
          if (ocultar) ocultar.style.display = 'none';

          container.appendChild(div);
        });
      }

      window.print();
    }, 100); // Delay pequeno

    // redireciona o usuário para o minhaconta 
    window.onafterprint = function () {
    window.location.href = "minhaconta.html";
    };
  }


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
