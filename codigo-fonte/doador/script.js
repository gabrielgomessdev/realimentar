window.onload = function () {
  const userLogado = JSON.parse(localStorage.getItem("userLogado"));
  if (!userLogado) {
    window.location.href = "/codigo-fonte/paginaInicial/index.html";
    return;
  }

  // Preenche os campos com dados atuais
  document.getElementById("nomeAtual").value = userLogado.nomeUser || "";
  document.getElementById("emailAtual").value = userLogado.emailUser || "";
  document.getElementById("telefone1Atual").value = userLogado.telefone1User || "";

  document.getElementById("logradouro").value = userLogado.logradouroUser || "";
  document.getElementById("numeroend").value = userLogado.numeroendUser || "";
  document.getElementById("bairro").value = userLogado.bairroUser || "";
  document.getElementById("cidade").value = userLogado.cidadeUser || "";
  document.getElementById("uf").value = userLogado.ufUser || "";
  document.getElementById("cep").value = userLogado.cepUser || "";

  if (userLogado.fotoPerfil) {
    const preview = document.getElementById("preview");
    preview.src = userLogado.fotoPerfil;
    preview.style.display = "block";
  }
};

document.getElementById("fotoPerfil").addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const userLogado = JSON.parse(localStorage.getItem("userLogado"));
    userLogado.fotoPerfil = e.target.result;
    localStorage.setItem("userLogado", JSON.stringify(userLogado));

    document.getElementById("preview").src = e.target.result;
    document.getElementById("preview").style.display = "block";
  };
  reader.readAsDataURL(file);
});

// Salvar alterações
document.getElementById("formAlterarCadastro").addEventListener("submit", function (event) {
  event.preventDefault();

  const userLogado = JSON.parse(localStorage.getItem("userLogado"));
  if (!userLogado) return;

  const novoNome = document.getElementById("novoNome").value.trim();
  const novoEmail = document.getElementById("novoEmail").value.trim();
  const novoTelefone = document.getElementById("novoTelefone1").value.trim();

  if (novoNome) userLogado.nomeUser = novoNome;
  if (novoEmail) userLogado.emailUser = novoEmail;
  if (novoTelefone1) userLogado.telefone1User = novoTelefone;

  userLogado.logradouroUser = document.getElementById("logradouro").value.trim();
  userLogado.numeroendUser = document.getElementById("numeroend").value.trim();
  userLogado.bairroUser = document.getElementById("bairro").value.trim();
  userLogado.cidadeUser = document.getElementById("cidade").value.trim();
  userLogado.ufUser = document.getElementById("uf").value.trim();
  userLogado.cepUser = document.getElementById("cep").value.trim();

  localStorage.setItem("userLogado", JSON.stringify(userLogado));
  alert("Dados atualizados com sucesso!");
  window.location.reload();
});


function excluirCadastro() {
  const confirmacao = confirm("Tem certeza que deseja excluir seu cadastro? Esta ação é irreversível.");

  if (!confirmacao) return;

  const userLogado = JSON.parse(localStorage.getItem("userLogado"));
  let listaDoador = JSON.parse(localStorage.getItem("listaDoador")) || [];

  if (userLogado) {
    
    listaDoador = listaDoador.filter(doador => doador.emailUser !== userLogado.emailUser);
 
    localStorage.setItem("listaDoador", JSON.stringify(listaDoador));

    localStorage.removeItem("userLogado");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();

    alert("Cadastro excluído com sucesso!");
    window.location.href = "/codigo-fonte/paginaInicial/index.html";
  } else {
    alert("Nenhum usuário logado foi encontrado.");
  }
}




var elem = document.getElementById("btnVideo");
elem.addEventListener(
  "click",
  function () {
    var divIframe = document.getElementById("iframe");
    divIframe.innerHTML =
      '<iframe width="560" height="315" src="https://www.youtube.com/embed/6pbaEKXGsPM?si=cHl3JYBP7vcb2H4X" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> Reprodução: ONU Brasil/YouTube';
  },
  false
);

var elem = document.getElementById("btnInativo");
elem.addEventListener(
  "click",
  function () {
    alert(
      "Você não tem permissão para esse evento. É necessário estar logado com o perfil Donatário."
    );
  },
  false
);

var elem = document.getElementById("card-title");
elem.addEventListener(
  "click",
  function () {
    alert(
      "Você não tem permissão para esse evento. É necessário estar logado com o perfil Donatário."
    );
  },
  false
);

var elem = document.getElementById("btnContato");
elem.addEventListener(
  "click",
  function () {
    alert("Seu contato foi enviado com sucesso! Em breve te retornaremos.");
  },
  false
);

function exclusao() {
  alert("Solicitação concluída, em breve você receberá uma confirmação.");
  window.location.href = "index.html";
}
