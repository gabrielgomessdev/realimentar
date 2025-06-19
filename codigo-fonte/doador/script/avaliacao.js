const botaoAvaliar = document.createElement("button");
botaoAvaliar.className = "btn btn-primary interacaoDoacao";
botaoAvaliar.textContent = "Avaliar";
botaoAvaliar.addEventListener("click", () => abrirModalAvaliacao(doacao));
const div = document.createElement("div");
div.appendChild(botaoAvaliar);


// Função para liberar o modal quando a doação for finalizada por todos envolvidos
function abrirModalAvaliacao(doacao) {

  if (doacao.status !== "Doação finalizada") {
    alert("AINDA NÃO DISPONÍVEL!\nA avaliação só pode ser feita após a finalização da doação.");
    return;
  }

  const userLogado = JSON.parse(localStorage.getItem("userLogado"));
  const avaliadorId = userLogado.cpfUser || userLogado.cnpjUser;
  const avaliacoes = JSON.parse(localStorage.getItem("avaliacoes")) || [];

  // Verifica se já avaliou a doação selecionada
  const jaAvaliou = avaliacoes.some(avaliacao =>
    avaliacao.idDoacao === doacao.id && avaliacao.avaliador === avaliadorId
  );

  if (jaAvaliou) {
    alert("AVALIAÇÃO JÁ REALIZADA!\nVocê já enviou a avaliação dessa doação e a ReAlimentar agredece! Caso precise informar algum problema, entre em contato através da página 'Contato' na barra de navegação.");
    return;
  }

  // Armazena o ID da doação atual
  window.idDoacaoSelecionada = doacao.id;

  const listaUsuario = JSON.parse(localStorage.getItem("listaUsuario")) || [];
  const container = document.getElementById("avaliacoes-container");
  container.innerHTML = "";

  const perfis = [];
  const idUserLogado = userLogado.cpfUser || userLogado.cnpjUser;

  // Encontra doador
  const doador = listaUsuario.find(user =>
    user.cpfUser === doacao.doador || user.cnpjUser === doacao.doador
  );
  if (doador && (doador.cpfUser !== idUserLogado && doador.cnpjUser !== idUserLogado)) {
    perfis.push({ tipoUser: "doador", dados: doador });
  }

  // Encontra donatário
  if (doacao.donatario) {
    const donatario = listaUsuario.find(user =>
      user.cpfUser === doacao.donatario || user.cnpjUser === doacao.donatario
    );
    if (donatario && (donatario.cpfUser !== idUserLogado && donatario.cnpjUser !== idUserLogado)) {
      perfis.push({ tipoUser: "donatário", dados: donatario });
    }
  }

  // Encontra voluntário, se houver
  if (doacao.voluntario) {
    const voluntario = listaUsuario.find(user =>
      user.cpfUser === doacao.voluntario || user.cnpjUser === doacao.voluntario
    );
    if (voluntario && (voluntario.cpfUser !== idUserLogado && voluntario.cnpjUser !== idUserLogado)) {
      perfis.push({ tipoUser: "voluntário", dados: voluntario });
    }
  }


  // Renderiza o formulário pra avaliar
  perfis.forEach((perfil, index) => {
    container.innerHTML += `
      <div class="col-12 border p-3 rounded mb-2 bg-light">
        <h6>Avaliar ${perfil.tipoUser.charAt(0).toUpperCase() + perfil.tipoUser.slice(1)}</h6>
        <p><strong>Nome:</strong> ${perfil.dados.nomeExibicao || "Usuário"}</p>
        <label>Nota: <i class="bi bi-asterisk" style="vertical-align: super; font-size: 0.5em; color: #ed5b01"></i></label>
        <div class="stars" data-tipo="${perfil.tipoUser}" data-id="${perfil.dados.cpfUser || perfil.dados.cnpjUser}">
          <span class="star" data-value="1">&#9734;</span>
          <span class="star" data-value="2">&#9734;</span>
          <span class="star" data-value="3">&#9734;</span>
          <span class="star" data-value="4">&#9734;</span>
          <span class="star" data-value="5">&#9734;</span>
        </div> <br>
        <label>Comentário:</label>
        <textarea class="form-control comentario-avaliacao" data-tipo="${perfil.tipoUser}" data-id="${perfil.dados.cpfUser || perfil.dados.cnpjUser}"></textarea>
      </div>
    `;
  });

  // Lógica pronta para selecionar estrelas
  document.querySelectorAll(".stars").forEach(starContainer => {
    const stars = starContainer.querySelectorAll(".star");
    stars.forEach(star => {
      star.addEventListener("click", () => {
        const value = parseInt(star.dataset.value);
        stars.forEach(s => {
          if (parseInt(s.dataset.value) <= value) {
            s.textContent = "★";
            s.style.color = "gold";
          } else {
            s.textContent = "☆";
            s.style.color = "black";
          }
        });
        starContainer.dataset.rating = value;
      });
    });
  });

  // Carregando o botão enviar avaliação antes 
  setTimeout(() => {
    const btn = document.getElementById("submitRating");

    if (btn) {
      const novoBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(novoBtn, btn);

      novoBtn.addEventListener("click", enviarAvaliacao);
    } else {
      console.warn("Botão #submitRating não encontrado no DOM.");
    }
  }, 0);

  // Abre o modal
  $('#ratingModal').modal('show'); //jquery
}

// Para armazenar a avaliação
function enviarAvaliacao() {
  const userLogado   = JSON.parse(localStorage.getItem("userLogado"));
  const avaliadorId  = userLogado.cpfUser || userLogado.cnpjUser;
  const perfilAvaliador = userLogado.tipoUser;

  const avaliacoes = JSON.parse(localStorage.getItem("avaliacoes")) || [];
  const usuarios   = JSON.parse(localStorage.getItem("listaUsuario")) || [];
  const idDoacao   = window.idDoacaoSelecionada;

  let existeNotaValida = false;

  document.querySelectorAll(".stars").forEach(starContainer => {
    const tipo = starContainer.dataset.tipo;
    const id   = starContainer.dataset.id;
    const nota = parseInt(starContainer.dataset.rating) || 0;
    const comentario = document.querySelector(`.comentario-avaliacao[data-id="${id}"][data-tipo="${tipo}"]`)?.value.trim() || "";  //tipo (tipoUser) = perfil

    if (nota >= 1 && nota <= 5) {
      existeNotaValida = true;

      avaliacoes.push({
        idDoacao,
        avaliado: id,
        perfilAvaliado: tipo,
        nota,
        comentario,
        avaliador: avaliadorId,
        perfilAvaliador,
      });

      const user = usuarios.find(u => u.cpfUser === id || u.cnpjUser === id);
      if (user) {
        const avaliacoesDoUsuario = avaliacoes.filter(a => a.avaliado === id);
        const media =
          (avaliacoesDoUsuario.reduce((soma, a) => soma + a.nota, 0) /
           avaliacoesDoUsuario.length).toFixed(1);
        user.avaliacao = parseFloat(media);
      }
    }
  });

  if (!existeNotaValida) {
    alert("AVALIAÇÃO NÃO ENVIADA!\nInforme uma nota entre 1 e 5 para pelo menos um perfil.");
    return;
  }

  localStorage.setItem("avaliacoes", JSON.stringify(avaliacoes));
  localStorage.setItem("listaUsuario", JSON.stringify(usuarios));

  alert("AVALIAÇÃO ENVIADA COM SUCESSO!\nA ReAlimentar agradece pela colaboração. Caso deseje deixar um relato sobre o site, você pode nos deixar um depoimento! Basta acessar a tela 'Minha Conta' e clicar na opção 'Realizar depoimento'. Sua mensagem poderá ser exibida na página principal do nosso site!");
  //trecho pra fechar modal com boostrap
  document.getElementById("ratingModal").classList.remove("show");
  document.body.classList.remove("modal-open");
  document.querySelector(".modal-backdrop")?.remove();
}
