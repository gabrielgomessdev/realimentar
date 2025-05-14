function entrar() {
  let email_login = document.querySelector("#email_login");
  let emailLabel = document.querySelector("#emailLabel");

  let senha_login = document.querySelector("#senha_login");
  let senhaLabel = document.querySelector("#senhaLabel");

  let msgError = document.querySelector("#msgError");

  let listaDoador = JSON.parse(localStorage.getItem("listaDoador")) || [];

  let userValid = null;

  listaDoador.forEach((item) => {
    if (
      email_login.value === item.emailUser &&
      btoa(senha_login.value) === item.senhaUser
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
    msgError.setAttribute("style", "display: block");
    msgError.innerHTML = "Usuário ou senha incorretos";
    emailLabel.setAttribute("style", "color: red");
    email_login.setAttribute("style", "border-color: red");
    senhaLabel.setAttribute("style", "color: red");
    senha_login.setAttribute("style", "border-color: red");
  }
}
