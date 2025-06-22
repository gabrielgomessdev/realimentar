/*função cep*/
document.addEventListener("DOMContentLoaded", function () {
    const cepInput = document.getElementById("cep");

    cepInput.addEventListener("blur", function () {
      const cep = cepInput.value.replace(/\D/g, "");

      if (cep.length !== 8) {
        alert("CADASTRO NÃO REALIZADO!\nCEP inválido!");
        return;
      }

      fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((response) => {
          if (!response.ok) throw new Error("Erro na requisição");
          return response.json();
        })
        .then((data) => {
          if (data.erro) {
            alert("CADASTRO NÃO REALIZADO!\nCEP não encontrado!");
            return;
          }

          document.getElementById("logradouro").value = data.logradouro || "";
          document.getElementById("bairro").value = data.bairro || "";
          document.getElementById("cidade").value = data.localidade || "";
          document.getElementById("uf").value = data.uf || "";
        })
        .catch((error) => {
          console.error("Erro ao buscar o CEP:", error);
          alert("CADASTRO NÃO REALIZADO!\nErro ao buscar o CEP.");
        });
    });
  });

function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]+/g, '');
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  let soma = 0, resto;
  for (let i = 1; i <= 9; i++) soma += parseInt(cpf[i - 1]) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf[9])) return false;
  soma = 0;
  for (let i = 1; i <= 10; i++) soma += parseInt(cpf[i - 1]) * (12 - i);
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  return resto === parseInt(cpf[10]);
}

function validarCNPJ(cnpj) {
  cnpj = cnpj.replace(/[^\d]+/g, '');
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
  let tamanho = cnpj.length - 2;
  let numeros = cnpj.substring(0, tamanho);
  let digitos = cnpj.substring(tamanho);
  let soma = 0, pos = tamanho - 7;
  for (let i = tamanho; i >= 1; i--) {
    soma += parseInt(numeros.charAt(tamanho - i)) * pos--;
    if (pos < 2) pos = 9;
  }
  let resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
  if (resultado !== parseInt(digitos.charAt(0))) return false;

  tamanho += 1;
  numeros = cnpj.substring(0, tamanho);
  soma = 0; pos = tamanho - 7;
  for (let i = tamanho; i >= 1; i--) {
    soma += parseInt(numeros.charAt(tamanho - i)) * pos--;
    if (pos < 2) pos = 9;
  }
  resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
  return resultado === parseInt(digitos.charAt(1));
}  

function cadastrar() {
  const form = document.forms["formulario"];
  const perfil = form["perfil"].value;

  //Campos comuns a todos
  const email = form["email"];
  const telefone1 = form["telefone1"];
  const telefone2 = form["telefone2"];
  const telefone3 = form["telefone3"];
  const logradouro = form["logradouro"];
  const numeroend = form["numeroend"];
  const complemento = form["complemento"];
  const bairro = form["bairro"];
  const cidade = form["cidade"];
  const uf = form["uf"];
  const cep = form["cep"];
  const senha = form["senha"];
  const senha2 = form["senha2"];
  const fotoPerfilBase64 = localStorage.getItem("fotoPerfil");

  
  if (email.value === "") {
    alert("CADASTRO NÃO REALIZADO!\nPreencha o e-mail corretamente.");
    email.focus();
    return;
  }
  if (telefone1.value === "") {
    alert("CADASTRO NÃO REALIZADO!\nPreencha o telefone 01 corretamente.");
    telefone1.focus();
    return;
  }
  if (logradouro.value === "" || logradouro.value.length < 3) {
    alert("CADASTRO NÃO REALIZADO!\nPreencha o logradouro corretamente.");
    logradouro.focus();
    return;
  }
  if (numeroend.value === "") {
    alert("CADASTRO NÃO REALIZADO!\nPreencha o número do endereço.");
    numeroend.focus();
    return;
  }
  if (bairro.value === "" || bairro.value.length < 3) {
    alert("CADASTRO NÃO REALIZADO!\nPreencha o bairro corretamente.");
    bairro.focus();
    return;
  }
  if (cidade.value === "" || cidade.value.length < 3) {
    alert("CADASTRO NÃO REALIZADO!\nPreencha a cidade corretamente.");
    cidade.focus();
    return;
  }
  if (uf.value === "") {
    alert("CADASTRO NÃO REALIZADO!\nSelecione o estado (UF).");
    uf.focus();
    return;
  }
  if (cep.value === "" || cep.value.length < 8) {
    alert("CADASTRO NÃO REALIZADO!\nPreencha o CEP corretamente.");
    cep.focus();
    return;
  }
  if (senha.value.length < 6) {
    alert("CADASTRO NÃO REALIZADO!\nA senha deve ter no mínimo 6 caracteres.");
    senha.focus();
    return;
  }
  if (senha.value !== senha2.value) {
    alert("CADASTRO NÃO REALIZADO!\nAs senhas não coincidem.");
    senha2.focus();
    return;
  }

  let usuario = {
    tipoUser: perfil,
    ativo: true,
    emailUser: email.value,
    telefone1User: telefone1.value,
    telefone2User: telefone2?.value || "",
    telefone3User: telefone3?.value || "",
    logradouroUser: logradouro.value,
    numeroendUser: numeroend.value,
    complementoUser: complemento?.value || "",
    bairroUser: bairro.value,
    cidadeUser: cidade.value,
    ufUser: uf.value,
    cepUser: cep.value,
    senhaUser: btoa(senha.value),
    fotoPerfil: fotoPerfilBase64 || "",
    avaliacao: "",
  };

  

  // Campos específicos por perfil
  if (perfil === "doador_pf" || perfil === "donatario_pf") {
    const cpf = form["cpf"];
    const nome = form["nome"];
    const ocupacao = form["ocupacao"];
    const anonimo = document.querySelector('input[name="anonimo"]:checked');
    const whatsapp1 = document.querySelector('input[name="whatsapp1"]:checked');
    const whatsapp2 = document.querySelector('input[name="whatsapp2"]:checked');
    const telefone2 = form["telefone2"];


    if (nome.value === "" || nome.value.length < 4) {
      alert("CADASTRO NÃO REALIZADO!\nPreencha o nome corretamente.");
      nome.focus();
      return;
    }
    if (ocupacao.value === "") {
      alert("CADASTRO NÃO REALIZADO!\nPreencha a ocupação corretamente.");
      ocupacao.focus();
      return;
    }
    if (!whatsapp1) {
      alert('CADASTRO NÃO REALIZADO!\nSelecione se o telefone de contato nº 1 possui WhatsApp.');
      return;
    }
    if (telefone2.value !== '' && !whatsapp2) {
      alert('CADASTRO NÃO REALIZADO!\nSelecione se o telefone de contato nº 2 possui WhatsApp.');
      return;
    }

    if (!validarCPF(cpf.value)) {
      alert("CADASTRO NÃO REALIZADO!\nPreencha um CPF válido.");
      cpf.focus();
      return;
    }

    // Se for anônimo for SIM, cria nomeExibicao com as iniciais
    if (anonimo.value === "sim") {
      const palavras = nome.value.trim().split(/\s+/);
      const iniciais = palavras.map(p => p.charAt(0).toUpperCase()).join('.') + '.';
      usuario.nomeExibicao = iniciais;
    } else {
      delete usuario.nomeExibicao;
    }

    Object.assign(usuario, {
      cpfUser: cpf.value,
      nomeUser: nome.value,
      ocupacaoUser: ocupacao.value,
      anonimoUser: anonimo.value,
      whatsapp1User: whatsapp1.value,
      whatsapp2User: whatsapp2?.value || "",
    });

    if (anonimo?.value === "sim") {
      const palavras = nome.value.trim().split(/\s+/);
      const iniciais = palavras.map(p => p.charAt(0).toUpperCase()).join('.') + '.';
      usuario.nomeExibicao = iniciais;
    } else {
      usuario.nomeExibicao = nome.value.trim().split(/\s+/)[0];
    }

  
  }

  if (perfil === "doador_pj" || perfil === "donatario_pj") {
    const cnpj = form["cnpj"];
    const nomefantasia = form["nomefantasia"];
    const razaosocial = form["razaosocial"];
    const tipoempresa = form["tipoempresa"];
    const atuacao = form["atuacao"];
    const afe = form["afe"];
    const responsavel = form["responsavel"];
    const cargo = form["cargo"];
    const emailsetor = form["emailsetor"];

    if (nomefantasia.value === "" || nomefantasia.value.length < 2) {
      alert("Preencha o nome fantasia corretamente!");
      nomefantasia.focus();
      return;
    }
    if (!validarCNPJ(cnpj.value)) {
      alert("Preencha um CNPJ válido!");
      cnpj.focus();
      return;
    }

    Object.assign(usuario, {
      cnpjUser: cnpj.value,
      nomefantasiaUser: nomefantasia.value,
      razaosocialUser: razaosocial.value,
      tipoempresaUser: tipoempresa.value,
      atuacaoUser: atuacao.value,
      afeUser: afe.value,
      responsavelUser: responsavel.value,
      cargoUser: cargo.value,
      emailsetorUser: emailsetor.value,
    });

        // Se for anônimo for SIM, cria nomeExibicao com as iniciais
    if (perfil === "doador_pf" || perfil === "donatario_pf") {
      if (anonimo.value === "sim") {
        const palavras = nome.value.trim().split(/\s+/);
        const iniciais = palavras.map(p => p.charAt(0).toUpperCase()).join('.') + '.';
        usuario.nomeExibicao = iniciais;
      } else {
        // Apenas o primeiro nome
        usuario.nomeExibicao = nome.value.trim().split(/\s+/)[0];
      }
    } else if (perfil === "doador_pj" || perfil === "donatario_pj") {
      // Nome fantasia completo
      usuario.nomeExibicao = nomefantasia.value.trim();
    }


  }

  if (perfil === "voluntario") {
    const cpf = form["cpf"];
    const nome = form["nome"];
    const ocupacao = form["ocupacao"];
    const whatsapp1 = document.querySelector('input[name="whatsapp1"]:checked');
    const whatsapp2 = document.querySelector('input[name="whatsapp2"]:checked');
    const frios = document.querySelector('input[name="frios"]:checked');
    const veiculo = form["veiculo"];
    const telefone2 = form["telefone2"];

    if (nome.value === "" || nome.value.length < 4) {
      alert("Preencha o nome corretamente!");
      nome.focus();
      return;
    }
    if (ocupacao.value === "") {
      alert("Preencha a ocupação corretamente!");
      ocupacao.focus();
      return;
    }
    if (!whatsapp1) {
      console.log(whatsapp1);
      alert('CADASTRO NÃO REALIZADO!\nSelecione se o telefone de contato nº 1 possui WhatsApp.');
      return;
    }
    if (telefone2.value !== '' && !whatsapp2) {
      alert('CADASTRO NÃO REALIZADO!\nSelecione se o telefone de contato nº 2 possui WhatsApp.');
      return;
    }
    if (!validarCPF(cpf.value)) {
      alert("Preencha um CPF válido!");
      cpf.focus();
      return;
    }

    if (veiculo.selectedIndex === 0 || veiculo.value === "") {
    alert("Selecione o tipo de veículo!");
    veiculo.focus();
    return;
  }

  if (!frios) {
  alert("Informe se transporta frios!");
  return;
}

    Object.assign(usuario, {
      cpfUser: cpf.value,
      nomeUser: nome.value,
      ocupacaoUser: ocupacao.value,
      whatsapp1User: whatsapp1.value,
      whatsapp2User: whatsapp2?.value || '',
      veiculoUser: veiculo.value,
      friosUser: frios.value,
    });
  }

  // Verificar se e-mail e cpf/cnpj digitados já estão cadastrados
  const valorEmail = email.value.trim();
  const valorCpf = form["cpf"]?.value.trim();
  const valorCnpj = form["cnpj"]?.value.trim();

  

  let listaUsuario = JSON.parse(localStorage.getItem("listaUsuario") || "[]");

  if (valorEmail && listaUsuario.some(user => user.emailUser === valorEmail)) {
    alert("E-mail já cadastrado.");
    return;
  }

  if (valorCpf && listaUsuario.some(user => user.cpfUser === valorCpf)) {
    alert("CPF já cadastrado.");
    return;
  }

  if (valorCnpj && listaUsuario.some(user => user.cnpjUser === valorCnpj)) {
    alert("CNPJ já cadastrado.");
    return;
  }

  listaUsuario.push(usuario);
  localStorage.setItem("listaUsuario", JSON.stringify(listaUsuario));

  alert("Cadastro realizado com sucesso! Realize o login.");
  form.reset();
  window.location.href = "login.html";
}
