/*função cep*/
document.addEventListener("DOMContentLoaded", function () {
    const cepInput = document.getElementById("cep");

    cepInput.addEventListener("blur", function () {
      const cep = cepInput.value.replace(/\D/g, "");

      if (cep.length !== 8) {
        alert("CADASTRO NÃO REALIZADO!\nO CEP inserido é inválido!");
        return;
      }

      fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((response) => {
          if (!response.ok) throw new Error("Erro na requisição");
          return response.json();
        })
        .then((data) => {
          if (data.erro) {
            alert("CADASTRO NÃO REALIZADO!\nO CEP inserido não foi encontrado!");
            return;
          }

          document.getElementById("logradouro").value = data.logradouro || "";
          document.getElementById("bairro").value = data.bairro || "";
          document.getElementById("cidade").value = data.localidade || "";
          document.getElementById("uf").value = data.uf || "";
        })
        .catch((error) => {
          console.error("Erro ao buscar o CEP:", error);
          alert("CADASTRO NÃO REALIZADO!\nErro ao buscar o CEP informado.");
        });
    });
  });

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
  document.getElementById("email").value = userLogado.emailUser || "";
  document.getElementById("telefone1").value = userLogado.telefone1User || "";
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

// Salva as alterações
function salvarAlteracoes() {
  let userLogado = JSON.parse(localStorage.getItem("userLogado"));
  const emailAntigo = userLogado?.emailUser;

  if (userLogado) {
    const nomeInput = document.getElementById("nomecadastro").value.trim();

    // Atualiza com o tipoUser
    const perfil = userLogado.tipoUser;

    // nomeUser
    if (perfil === "doador_pf" || perfil === "donatario_pf" || perfil === "voluntario") {
      userLogado.nomeUser = nomeInput;
      delete userLogado.nomefantasiaUser;
    } 
    // nomefantasiaUser
    else if (perfil === "doador_pj" || perfil === "donatario_pj") {
      userLogado.nomefantasiaUser = nomeInput;
      delete userLogado.nomeUser;
    }

    userLogado.emailUser = document.getElementById("email").value;
    userLogado.telefone1User = document.getElementById("telefone1").value;
    userLogado.logradouroUser = document.getElementById("logradouro").value;
    userLogado.numeroendUser = document.getElementById("numeroend").value;
    userLogado.bairroUser = document.getElementById("bairro").value;
    userLogado.cidadeUser = document.getElementById("cidade").value;
    userLogado.ufUser = document.getElementById("uf").value;
    userLogado.cepUser = document.getElementById("cep").value;

    // Atualiza nomeExibicao
    const anonimoUser = userLogado.anonimoUser;

    if (perfil === "doador_pf" || perfil === "donatario_pf") {
      if (anonimoUser === "sim") {
        const palavras = nomeInput.split(/\s+/);
        const iniciais = palavras.map(p => p.charAt(0).toUpperCase()).join('.') + '.';
        userLogado.nomeExibicao = iniciais;
      } else {
        userLogado.nomeExibicao = nomeInput.split(/\s+/)[0];
      }
    } else if (perfil === "doador_pj" || perfil === "donatario_pj") {
      userLogado.nomeExibicao = nomeInput;
    } else if (perfil === "voluntario") {
      userLogado.nomeExibicao = nomeInput.split(/\s+/)[0];
    }

    // Verificação para alteração de senha
    const senhaAtual = document.getElementById("senhaAtual").value;
    const senhaNova = document.getElementById("senhaNova").value;
    const senhaNova2 = document.getElementById("senhaNova2").value;

    if (senhaAtual || senhaNova || senhaNova2) {
      if (btoa(senhaAtual) !== userLogado.senhaUser) {
        alert("ATUALIZAÇÃO NÃO REALIZADA!\nA senha atual está incorreta.");
        return;
      }

      if (senhaNova !== senhaNova2) {
        alert("ATUALIZAÇÃO NÃO REALIZADA!\nA nova senha e sua confirmação não coincidem.");
        return;
      }

      if (senhaNova.length < 6) {
        alert("ATUALIZAÇÃO NÃO REALIZADA!\nA nova senha deve ter pelo menos 6 caracteres.");
        return;
      }

      userLogado.senhaUser = btoa(senhaNova);
    }

    // Atualiza localStorage
    localStorage.setItem("userLogado", JSON.stringify(userLogado));

    let listaUsuario = JSON.parse(localStorage.getItem("listaUsuario")) || [];
    listaUsuario = listaUsuario.map(user => {
      return user.emailUser === emailAntigo ? userLogado : user;
    });

    localStorage.setItem("listaUsuario", JSON.stringify(listaUsuario));

    alert("ATUALIZAÇÃO FEITA COM SUCESSO!\nOs dados do seu perfil foram atualizados.");
    window.location.reload();
  } else {
    alert("ERRO!\nNenhum usuário logado encontrado.");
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

    alert("EXCLUSÃO REALIZADA COM SUCESSO!\nSeu cadastro foi excluído da ReAlimentar. Lamentamos que você tenha ido embora. Caso queira deixar uma mensagem ou informar algum erro ou problema no site, entre em contato conosco através da seção 'Contato' na página principal.");
    window.location.href = "/codigo-fonte/paginaInicial/index.html";
  } else {
    alert("EXCLUSÃO NÃO REALIZADA!\nNenhum usuário logado foi encontrado.");
  }
}