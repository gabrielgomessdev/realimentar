function confirmarEntrega(statusId) {
    document.getElementById(statusId).textContent = "Status: Entrega confirmada!";
    alert('Agradecemos pela confirmação!');
}

function ocultarBotoes(botoesId){
    document.getElementById(botoesId).style.display = "none";
}

function aceitarSolicitacao(statusId) {
    alert('Solicitação aceita! Entre em contato com o donatário.')
    document.getElementById(statusId).textContent = "Status: Aguardando entrega ou retirada"
}

function excluirDoacao(doacaoId) {
    alert('Doação excluida com sucesso!')
    document.getElementById(doacaoId).style.display = 'none';
}