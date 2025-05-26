
/*função cep*/
document.addEventListener("DOMContentLoaded", function () {
    const cepInput = document.getElementById("cep");

    cepInput.addEventListener("blur", function () {
      const cep = cepInput.value.replace(/\D/g, "");

      if (cep.length !== 8) {
        alert("CEP inválido!");
        return;
      }

      fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then((response) => {
          if (!response.ok) throw new Error("Erro na requisição");
          return response.json();
        })
        .then((data) => {
          if (data.erro) {
            alert("CEP não encontrado!");
            return;
          }

          document.getElementById("logradouro").value = data.logradouro || "";
          document.getElementById("bairro").value = data.bairro || "";
          document.getElementById("cidade").value = data.localidade || "";
          document.getElementById("uf").value = data.uf || "";
        })
        .catch((error) => {
          console.error("Erro ao buscar o CEP:", error);
          alert("Erro ao buscar o CEP.");
        });
    });
  });


/*função para verificar o cpf*/
  function validarCNPJ(cnpj) {
  cnpj = cnpj.replace(/[^\d]+/g, '');

  if (!cnpj || cnpj.length !== 14) return false;

  // Elimina CNPJs inválidos conhecidos
  if (/^(\d)\1+$/.test(cnpj)) return false;

  // Validação dos dígitos verificadores
  let tamanho = cnpj.length - 2;
  let numeros = cnpj.substring(0, tamanho);
  let digitos = cnpj.substring(tamanho);
  let soma = 0;
  let pos = tamanho - 7;

  for (let i = tamanho; i >= 1; i--) {
    soma += numeros.charAt(tamanho - i) * pos--;
    if (pos < 2) pos = 9;
  }

  let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (resultado != digitos.charAt(0)) return false;

  tamanho += 1;
  numeros = cnpj.substring(0, tamanho);
  soma = 0;
  pos = tamanho - 7;

  for (let i = tamanho; i >= 1; i--) {
    soma += numeros.charAt(tamanho - i) * pos--;
    if (pos < 2) pos = 9;
  }

  resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (resultado != digitos.charAt(1)) return false;

  return true;
}


function cadastrar() {
  const form = document.forms["formulario"];
  const nomefantasia = form["nomefantasia"];
  const razaosocial = form["razaosocial"];
  const tipoempresa = form["tipoempresa"];
  const atuacao = form["atuacao"];
  const cnpj = form["cnpj"];
  const afe = form["afe"];
  const responsavel = form["responsavel"];
  const cargo = form["cargo"];
  const email = form["email"];
  const emailsetor = form["emailsetor"];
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
  if (email.value === "") {
    alert("Preencha o e-mail corretamente!");
    email.focus();
    return;
  }
  if (cpf.value === "" || !validarCPF(cpf.value)) {
    alert("Preencha um CPF válido!");
    cpf.focus();
    return;
  }
  if (telefone1.value === "" || telefone1.value.length < 11) {
    alert("Preencha o telefone 01 corretamente!");
    telefone1.focus();
    return;
  }
  if (logradouro.value === "" || logradouro.value.length < 3) {
    alert("Preencha o logradouro corretamente!");
    logradouro.focus();
    return;
  }
  if (numeroend.value === "") {
    alert("Preencha o número do endereço corretamente!");
    numeroend.focus();
    return;
  }
  if (complemento.value === "" || complemento.value.length < 3) {
    alert("Preencha o complemento corretamente!");
    complemento.focus();
    return;
  }
  if (bairro.value === "" || bairro.value.length < 3) {
    alert("Preencha o bairro corretamente!");
    bairro.focus();
    return;
  }
  if (cidade.value === "" || cidade.value.length < 3) {
    alert("Preencha a cidade corretamente!");
    cidade.focus();
    return;
  }
  if (uf.value === "") {
    alert("Selecione o estado (UF)!");
    uf.focus();
    return;
  }
  if (cep.value === "" || cep.value.length < 8) {
    alert("Preencha o CEP corretamente!");
    cep.focus();
    return;
  }
  if (senha.value === "" || senha.value.length < 6) {
    alert("A senha deve ter no mínimo 6 caracteres!");
    senha.focus();
    return;
  }
  if (senha2.value === "") {
    alert("Confirme a senha!");
    senha2.focus();
    return;
  }
  if (senha.value !== senha2.value) {
    alert("As senhas não correspondem!");
    senha2.focus();
    return;
  }


  let listaUsuario = JSON.parse(localStorage.getItem('listaUsuario') || '[]');

  listaUsuario.push({
    tipoUser: "doador_pf",
    ativo: true,
    nomeUser: nome.value,
    ocupacaoUser: ocupacao.value,
    emailUser: email.value,
    cpfUser: cpf.value,
    telefone1User: telefone1.value,
    telefone2User: telefone2.value,
    logradouroUser: logradouro.value,
    numeroendUser: numeroend.value,
    complementoUser: complemento.value,
    bairroUser: bairro.value,
    cidadeUser: cidade.value,
    ufUser: uf.value,
    cepUser: cep.value,
    senhaUser: btoa(senha.value), // Codificando a senha em base64
    anonimoUser: anonimo.value,
    whatsappUser: whatsapp.value,
    fotoPerfil: fotoPerfilBase64 || "",
  });

  localStorage.setItem("listaUsuario", JSON.stringify(listaUsuario));

  alert("Instituição cadastrada com sucesso!");
  form.reset();
  window.location.href = "login.html";
}