function contato(){
    const form = document.forms["formulario"];

    const nome = form["nome"];
    const email = form["email"];
    const mensagem = form["mensagem"];

    if (nome.value === "") {
        alert("MENSAGEM NÃO ENVIADA!\nPreencha o nome corretamente!");
        nome.focus();
        return;
    }
    if (email.value === "") {
        alert("MENSAGEM NÃO ENVIADA!\nPreencha o e-mail corretamente!");
        email.focus();
        return;
    }
    if (mensagem.value === "") {
        alert("MENSAGEM NÃO ENVIADA!\nPreencha a mensagem corretamente!");
        mensagem.focus();
        return;
    }

    
    let contato = JSON.parse(localStorage.getItem('contato') || '[]');

    contato.push({
    nomeUser: nome.value,
    emailUser: email.value,
    mensagemUser: mensagem.value,
    });

    localStorage.setItem("contato", JSON.stringify(contato));

    alert(`MENSAGEM ENVIADA COM SUCESSO!\n${nome.value}, a equipe ReAlimentar recebeu seu contato e, em breve, retornará através do email principal cadastrado.`);
    form.reset();
    window.location.href = "../../index.html";

}



    // Funções de popup
    function abrirPopup(id) {
      document.getElementById(id).style.display = 'flex';
    }

    function fecharPopup(id) {
      document.getElementById(id).style.display = 'none';
    }

    window.addEventListener('click', function (e) {
      document.querySelectorAll('.popup-overlay').forEach(popup => {
        if (e.target === popup) {
          popup.style.display = 'none';
        }
      });
    });
