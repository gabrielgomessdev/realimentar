function depoimentos(){
    const form = document.forms["formulario"];

    const nome = form["nome"];
    const perfil = form["perfil"].value;
    const textodepoimento = form["textodepoimento"];
   
    if (nome.value === "") {
        alert("DEPOIMENTO NÃO REALIZADO!\nPreencha o nome corretamente!");
        nome.focus();
        return;
    }
    if (textodepoimento.value === "") {
        alert("DEPOIMENTO NÃO REALIZADO!\nPreencha o depoimento corretamente!");
        textodepoimento.focus();
        return;
    }

    const userLogado = JSON.parse(localStorage.getItem("userLogado")) || {};
    const identificador = userLogado.cpfUser || userLogado.cnpjUser || "";
    
    let depoimentos = JSON.parse(localStorage.getItem('depoimentos') || '[]');

    // Verifica se já existe depoimento do mesmo usuário
    const jaExiste = depoimentos.some(dep => dep.identificadorUser === identificador);
    if (jaExiste) {
        alert("VOCÊ JÁ DEIXOU UM DEPOIMENTO!\nA ReAlimentar agradece o seu apoio! Caso deseje entrar em contato com a nossa equipe, use a tela 'Contato' na barra de navegação.");
        return;
    }

    depoimentos.push({
    nomeUser: nome.value,
    tipoUser: perfil,
    textodepoimentoUser: textodepoimento.value,
    });

    localStorage.setItem("depoimentos", JSON.stringify(depoimentos));

    alert(`DEPOIMENTO REALIZADO COM SUCESSO!\n${nome.value}, a equipe ReAlimentar agradece pelo apoio!`);
    form.reset();
    window.location.href = "minhaconta.html";

} 