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
            status: 'Aguardando aprovação da ReAlimentar'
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
        div.innerHTML = `
            <img src="https://www.bangkok-ecoleducasse-studio.com/wp-content/uploads/2024/11/IMG_20250131_161712-scaled.jpg" alt="Imagem da doação cadastrada" class="exibicaoFotoDoacao">
            <p class="exibicaoTituloDoacao">${doacao.titulo}</p>
            <p class="exibicaoCategoriaDoacao">${nomeCategoria}</p>
            <p class="exibicaoStatusDoacao"><span class="info-negrito">Satus:</span> Aguardando verificação da ReAlimentar</p>
            <p class="exibicaoValidadeDoacao"><span class="info-negrito">Validade:</span> ${doacao.validade}</p>
            <p class="exibicaoPesoDoacao"><span class="info-negrito">Peso:</span> ${doacao.peso} kg</p>
            
            <button onclick="">Editar</button>
            <button onclick="">Solicitações</button>
            <button onclick="">Mais opções</button>
            <button onclick="" id="botaoExcluir">Excluir doação</button>
        `;

        containerExibirDoacoes.appendChild(div);
    });


}
