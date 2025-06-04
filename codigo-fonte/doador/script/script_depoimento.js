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

    const userLogado = JSON.parse(localStorage.getItem("userLogado")) || {};
    const identificador = userLogado.cpfUser || userLogado.cnpjUser || "";
    
    let depoimentos = JSON.parse(localStorage.getItem('depoimentos') || '[]');

    // Verifica se já existe depoimento do mesmo usuário
    const jaExiste = depoimentos.some(dep => dep.identificadorUser === identificador);
    if (jaExiste) {
        alert("Você já realizou um depoimento. Obrigado pelo seu apoio!");
        return;
    }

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