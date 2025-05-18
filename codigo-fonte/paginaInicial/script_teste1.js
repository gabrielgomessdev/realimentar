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
  function validarCPF(cpfStr) {
    const cpf = cpfStr.replace(/[^\d]+/g, '');
    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;

    let soma = 0, resto;

    for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;

    return resto === parseInt(cpf.substring(10, 11));
  }



function cadastrar() {
  const form = document.forms["formulario"];
  const nome = form["nome"];
  const ocupacao = form["ocupacao"];
  const email = form["email"];
  const cpf = form["cpf"];
  const telefone1 = form["telefone1"];
  const telefone2 = form["telefone2"];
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

  const anonimo = document.querySelector('input[name="anonimo"]:checked');
  const whatsapp = document.querySelector('input[name="whatsapp"]:checked');

  if (!anonimo || !whatsapp) {
    alert("Selecione uma opção de anonimato e WhatsApp.");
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

  alert(nome.value + " cadastrado(a) com sucesso!");
  form.reset();
  window.location.href = "login.html";
}