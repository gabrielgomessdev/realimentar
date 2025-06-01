// Função para verificar credenciais e realizar o login
function entrar() {
  let email_login = document.querySelector("#email_login");
  let emailLabel = document.querySelector("#emailLabel");

  let senha_login = document.querySelector("#senha_login");
  let senhaLabel = document.querySelector("#senhaLabel");

  let msgError = document.querySelector("#msgError");

  let listaUsuario = JSON.parse(localStorage.getItem("listaUsuario")) || [];

  let userValid = null;

  listaUsuario.forEach((item) => {
    if (
      (email_login.value === item.emailUser ||
      email_login.value === item.cpfUser ||
      email_login.value === item.cnpjUser) &&
      btoa(senha_login.value) === item.senhaUser &&
      item.ativo !== false
    ) {
      userValid = item; 
    }
  });

  if (userValid) {
    const token =
      Math.random().toString(16).substring(2) +
      Math.random().toString(16).substring(2);
    localStorage.setItem("token", token);
    localStorage.setItem("userLogado", JSON.stringify(userValid));

    switch (userValid.tipoUser) {
      case "doador_pf":
        window.location.href = "/codigo-fonte/doador/index.html";
        break;
      case "doador_pj":
        window.location.href = "/codigo-fonte/doador/index.html";
        break;
      case "donatario_pf":
        window.location.href = "/codigo-fonte/Donatário/index.html";
        break;
      case "donatario_pj":
        window.location.href = "/codigo-fonte/Donatário/index.html";
        break;
      case "voluntario":
        window.location.href = "/codigo-fonte/voluntário/index.html";
        break;
      default:
        alert("Tipo de usuário não reconhecido.");
    }
  } else {
    msgError.setAttribute("style", "display: block", "color: red");
    msgError.innerHTML = "Usuário ou senha incorretos";
    emailLabel.setAttribute("style", "color: red");
    email_login.setAttribute("style", "border-color: red");
    senhaLabel.setAttribute("style", "color: red");
    senha_login.setAttribute("style", "border-color: red");
  }
}

// Função esqueci minha senha
function esquecisenha() {
  const cpfoucnpj = document.getElementById("cpfoucnpj").value.trim();
  const email = document.getElementById("email").value.trim();
  const novaSenha = document.getElementById("senha").value;
  const confirmarSenha = document.getElementById("senha2").value;

  if (!cpfoucnpj || !email || !novaSenha || !confirmarSenha) {
    alert("Preencha todos os campos.");
    return;
  }

  if (novaSenha !== confirmarSenha) {
    alert("A nova senha e a confirmação não coincidem.");
    return;
  }

  if (novaSenha.length < 6) {
    alert("A nova senha deve ter pelo menos 6 caracteres.");
    return;
  }

  let listaUsuario = JSON.parse(localStorage.getItem("listaUsuario")) || [];
  let usuarioEncontrado = false;

  listaUsuario = listaUsuario.map((user) => {
    if (
      user.emailUser === email &&
      (user.cpfUser === cpfoucnpj || user.cnpjUser === cpfoucnpj)
    ) {
      user.senhaUser = btoa(novaSenha); // codifica a nova senha
      usuarioEncontrado = true;
    }
    return user;
  });

  if (usuarioEncontrado) {
    localStorage.setItem("listaUsuario", JSON.stringify(listaUsuario));
    alert("Senha atualizada com sucesso!");
    window.location.reload();
  } else {
    alert("Usuário não encontrado com os dados fornecidos.");
  }
}

