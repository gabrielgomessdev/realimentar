function depoimentos(){
    const form = document.forms["formulario"];

    const nome = form["nome"];
    const perfil = form["perfil"].value;
    const textodepoimento = form["textodepoimento"];
   
    if (nome.value === "") {
        alert("Preencha o nome corretamente!");
        nome.focus();
        return;
    }
    if (textodepoimento.value === "") {
        alert("Preencha o depoimento corretamente!");
        textodepoimento.focus();
        return;
    }

    
    let depoimentos = JSON.parse(localStorage.getItem('depoimentos') || '[]');

    depoimentos.push({
    nomeUser: nome.value,
    tipoUser: perfil,
    textodepoimentoUser: textodepoimento.value,
    });

    localStorage.setItem("depoimentos", JSON.stringify(depoimentos));

    alert(nome.value + ", depoimento realizado com sucesso! A ReAlimentar agradece.");
    form.reset();
    window.location.href = "minhaconta.html";

} 