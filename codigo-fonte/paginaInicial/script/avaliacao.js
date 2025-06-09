const botaoAvaliar = document.createElement("button");
botaoAvaliar.className = "btn btn-primary interacaoDoacao";
botaoAvaliar.textContent = "Avaliar";
botaoAvaliar.addEventListener("click", () => abrirModalAvaliacao(doacao));
const div = document.createElement("div");
div.appendChild(botaoAvaliar);


// Função para liberar o modal quando a doção estiver finalizada
function abrirModalAvaliacao(doacao) {

  if (doacao.status !== "Doação finalizada") {
    alert("A avaliação só pode ser feita após a doação ser finalizada.");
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
    alert("Você já avaliou essa doação. A ReAlimentar agredece!");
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
        <p><strong>Nome:</strong> ${perfil.dados.nomeUser || perfil.dados.nomefantasiaUser || perfil.dados.razaoSocial || "Usuário"}</p>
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

  // Abre o modal
  $('#ratingModal').modal('show');
}

// Para armazenar a avaliação
document.getElementById("submitRating").addEventListener("click", () => {
  const userLogado = JSON.parse(localStorage.getItem("userLogado"));
  const avaliadorId = userLogado.cpfUser || userLogado.cnpjUser;
  const tipoAvaliador = userLogado.tipoUser;
  const avaliacoes = JSON.parse(localStorage.getItem("avaliacoes")) || [];
  const usuarios = JSON.parse(localStorage.getItem("listaUsuario")) || [];
  const idDoacao = window.idDoacaoSelecionada;

  // Bloqueia reavaliar
  const jaAvaliou = avaliacoes.some(avaliacao =>
    avaliacao.idDoacao === idDoacao && avaliacao.avaliador === avaliadorId
  );
  if (jaAvaliou) {
    alert("Você já avaliou essa doação.");
    return;
  }

  let validou = false;

  document.querySelectorAll(".stars").forEach((starContainer, i) => {
    const tipo = starContainer.dataset.tipo;
    const id = starContainer.dataset.id;
    const nota = parseInt(starContainer.dataset.rating) || 0;
    const comentario = document.querySelectorAll(".comentario-avaliacao")[i].value.trim();

    if (nota >= 1 && nota <= 5) {
      validou = true;

      avaliacoes.push({
        idDoacao,
        avaliado: id,
        tipoAvaliado: tipo,
        nota,
        comentario,
        avaliador: avaliadorId,
        tipoAvaliador
      });

      // Atualiza média do usuário avaliado na listaUsuario "avaliacao"
      const user = usuarios.find(u => u.cpfUser === id || u.cnpjUser === id);
      if (user) {
        const avaliacoesDoUsuario = avaliacoes.filter(a => a.avaliado === id);
        const media = (
          avaliacoesDoUsuario.reduce((acc, cur) => acc + cur.nota, 0) / avaliacoesDoUsuario.length
        ).toFixed(1);
        user.avaliacao = parseFloat(media);
      }
    }
  });

  if (!validou) {
    alert("Por favor, informe uma nota válida entre 1 e 5 para pelo menos um perfil.");
    return;
  }

  localStorage.setItem("avaliacoes", JSON.stringify(avaliacoes));
  localStorage.setItem("listaUsuario", JSON.stringify(usuarios));

  alert("Avaliação enviada com sucesso! A ReAlimentar agradece.");
  $('#ratingModal').modal('hide');
});
