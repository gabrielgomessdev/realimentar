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

    console.log('Doação cadastrada: ', novaDoacao);
    console.log('Todas as doações: ', doacoes)

    alert('Sua doação foi cadastrada com sucesso! Agradecemos pela parceria.') /* PARA CONTROLE APENAS, RETIRAR POSTERIORMENTE */

};

/* INICIA A LISTA QUE IRÁ ARMAZENAR AS DOAÇÕES */
let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];