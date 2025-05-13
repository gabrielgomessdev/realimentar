function cadastrarDoacao(){
    /* ATRIBUI ID ÀS DOAÇÕES CADASTRADAS */
    let ultimoId = parseInt(localStorage.getItem("ultimoIdDoacao")) || 0;
    let novoId = ultimoId + 1;
    localStorage.setItem("ultimoIdDoacao", novoId);

    /* LÊ INFOS INSERIDAS NO HTML E FORMA O OBJETO A INTEGRAR A LISTA */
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
            <p class="exibicaoCategoriaDoacao">${doacao.categoria}</p>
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