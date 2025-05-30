function contato(){
    const form = document.forms["formulario"];

    const nome = form["nome"];
    const email = form["email"];
    const mensagem = form["mensagem"];

    if (nome.value === "") {
        alert("Preencha o nome corretamente!");
        nome.focus();
        return;
    }
    if (email.value === "") {
        alert("Preencha o e-mail corretamente!");
        email.focus();
        return;
    }
    if (mensagem.value === "") {
        alert("Preencha a mensagem corretamente!");
        mensagem.focus();
        return;
    }

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    
    let contato = JSON.parse(localStorage.getItem('contato') || '[]');

    contato.push({
    nomeUser: nome.value,
    emailUser: email.value,
    mensagemUser: mensagem.value,
    });

    localStorage.setItem("contato", JSON.stringify(contato));

    alert(nome.value + ", mensagem enviada com sucesso! Aguarde nosso retorno.");
    form.reset();
    window.location.href = "index.html";

}