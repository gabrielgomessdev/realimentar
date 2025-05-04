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

window.onload = function() {
    let instrucoes = `Seja bem-vindo, usuário!
Nessa página existem algumas interações para simular o funcionamento real imaginado:
        - Na primeira doação cadastrada, você pode acessar o menu de edição;
        - Na segunda, você pode aceitar o pedido de um donatário e ver o status de "aguardando solicitações" atualizar;
        - Na última, você pode confirmar a entrega.`;
    alert(instrucoes);
};