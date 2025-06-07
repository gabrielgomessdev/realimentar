// Função para permitir acesso apenas de usuários cadastrados
let userLogado;

window.onload = function () {
  userLogado = JSON.parse(localStorage.getItem("userLogado"));
  if (!userLogado) {
    alert("Usuário não encontrado, faça o login!")
    window.location.href = "/codigo-fonte/paginaInicial/index.html";
    return;
  }

  // Preenche os campos com dados atuais
  document.getElementById("nomecadastro").value = userLogado.nomeUser || userLogado.nomefantasiaUser || "";
  // document.getElementById("nomefantasia").value = userLogado.nomefantasiaUser || "";
  document.getElementById("email").value = userLogado.emailUser || "";
  document.getElementById("telefone1").value = userLogado.telefone1User || "";
  document.getElementById("logradouro").value = userLogado.logradouroUser || "";
  document.getElementById("numeroend").value = userLogado.numeroendUser || "";
  document.getElementById("bairro").value = userLogado.bairroUser || "";
  document.getElementById("cidade").value = userLogado.cidadeUser || "";
  document.getElementById("uf").value = userLogado.ufUser || "";
  document.getElementById("cep").value = userLogado.cepUser || "";
  document.getElementById("veiculo").value = userLogado.veiculoUser || "";
  const friosSalvo = userLogado.friosUser || "";
}

  if (userLogado.fotoPerfil) {
    const preview = document.getElementById("preview");
    preview.src = userLogado.fotoPerfil;
    preview.style.display = "block";
  }


// Função para alterar foto
document.getElementById("fotoPerfil").addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const novaFoto = e.target.result;

    // Atualiza userLogado
    let userLogado = JSON.parse(localStorage.getItem("userLogado"));
    const emailAntigo = userLogado.emailUser;
    userLogado.fotoPerfil = novaFoto;
    localStorage.setItem("userLogado", JSON.stringify(userLogado));

    // Atualiza listaUsuario
    let listaUsuario = JSON.parse(localStorage.getItem("listaUsuario")) || [];
    listaUsuario = listaUsuario.map(user => {
      if (user.emailUser === emailAntigo) {
        user.fotoPerfil = novaFoto;
      }
      return user;
    });
    localStorage.setItem("listaUsuario", JSON.stringify(listaUsuario));

    // Atualiza preview
    const preview = document.getElementById("preview");
    preview.src = novaFoto;
    preview.style.display = "block";

    console.log("Foto atualizada com sucesso");
  };

  reader.readAsDataURL(file);
});

// Salvar alterações
function salvarAlteracoes() {

  let userLogado = JSON.parse(localStorage.getItem("userLogado"));

  const emailAntigo = userLogado.emailUser;

  if (userLogado) {
    // Atualiza os dados com os campos novos
    userLogado.nomeUser = document.getElementById("nomecadastro").value;
    userLogado.nomefantasiaUser = document.getElementById("nomefantasia").value;
    userLogado.emailUser = document.getElementById("email").value;
    userLogado.telefone1User = document.getElementById("telefone1").value;
    userLogado.logradouroUser = document.getElementById("logradouro").value;
    userLogado.numeroendUser = document.getElementById("numeroend").value;
    userLogado.bairroUser = document.getElementById("bairro").value;
    userLogado.cidadeUser = document.getElementById("cidade").value;
    userLogado.ufUser = document.getElementById("uf").value;
    userLogado.cepUser = document.getElementById("cep").value;
    userLogado.veiculoUser = document.getElementById("veiculo").value;
    const friosSelecionado = document.querySelector('input[name="frios"]:checked');
    userLogado.friosUser = friosSelecionado ? friosSelecionado.value : null;

    // Verificação para alteração de senha
    const senhaAtual = document.getElementById("senhaAtual").value;
    const senhaNova = document.getElementById("senhaNova").value;
    const senhaNova2 = document.getElementById("senhaNova2").value;


    if (senhaAtual || senhaNova || senhaNova2) {

      if (btoa(senhaAtual) !== userLogado.senhaUser) {
        alert("Senha atual incorreta.");
        return;
      }

      if (senhaNova !== senhaNova2) {
        alert("A nova senha e a confirmação não coincidem.");
        return;
      }

      if (senhaNova.length < 6) {
        alert("A nova senha deve ter pelo menos 6 caracteres.");
        return;
      }

      userLogado.senhaUser = btoa(senhaNova);
    }

    localStorage.setItem("userLogado", JSON.stringify(userLogado));

    let listaUsuario = JSON.parse(localStorage.getItem("listaUsuario")) || [];

    listaUsuario = listaUsuario.map((user) => {
      if (user.emailUser === emailAntigo) {
        return userLogado;
      }
      return user;
    });


    localStorage.setItem("listaUsuario", JSON.stringify(listaUsuario));

    alert("Dados atualizados com sucesso!");
    window.location.reload();
  } else {
    alert("Erro: nenhum usuário logado encontrado.");
  }
}

// Função para o logout e limpar as credenciais
function logout() {

  localStorage.removeItem('token');
  localStorage.removeItem('userLogado');
  localStorage.removeItem("user");

  sessionStorage.clear();

  window.location.href = '/codigo-fonte/paginaInicial/';
}

// Função para excluir o cadastro para o usuário e inativar no localStorage
function excluirCadastro() {
  const confirmacao = confirm("Tem certeza que deseja excluir seu cadastro? Essa ação é irreversível.");

  if (!confirmacao) return;

  let userLogado = JSON.parse(localStorage.getItem("userLogado"));
  let listaUsuario = JSON.parse(localStorage.getItem("listaUsuario")) || [];

  if (userLogado) {
    // Marca o userLogado como inativo
    userLogado.ativo = false;
    localStorage.setItem("userLogado", JSON.stringify(userLogado));

    // Atualiza o campo ativo do usuário na listaDoador para falso
    listaUsuario = listaUsuario.map(perfil => {
      if (perfil.emailUser === userLogado.emailUser) {
        perfil.ativo = false;
      }
      return perfil;
    });
    localStorage.setItem("listaUsuario", JSON.stringify(listaUsuario));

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