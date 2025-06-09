// Função para as doações index
document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".container.doacoes");
  const cardDeck = container.querySelector(".doacoesdisp");
  const doacoes = JSON.parse(localStorage.getItem("doacoes") || "[]");

  const doacoesDisponiveis = doacoes.filter(doacao => doacao.status === "Disponível para solicitações");


  if (doacoesDisponiveis.length === 0) {
    cardDeck.innerHTML = `<p class="msg-sem-doacao" style="margin: auto;">Nenhuma doação disponível no momento.</p>`;
    return;
  }

  const ultimasDoacoes = doacoesDisponiveis.slice(-3).reverse();

  ultimasDoacoes.forEach(doacao => {
    const div = document.createElement("div");
    div.classList.add("doacoesdisp"); // classe personalizada para estilização se desejar

    div.innerHTML = `
    <div class="card-deck">
      <div class="card">
        <img class="card-img-top" src="${doacao.imagem || "/codigo-fonte/img/imgteste.png"}" alt="Imagem da doação cadastrada">
        <div class="card-body">
          <a class="card-title" href="#"><h5>${doacao.titulo}</h5></a>
          <p class="card-text">Alimentos próprios para consumo até ${doacao.validadeExibicao}.</p>
        </div>
        <div class="card-footer">
          <small class="text-muted">${doacao.cidadeOrigem}/${doacao.ufOrigem}</small>
        </div>
      </div>
    </div>
    `;

    cardDeck.appendChild(div);
    
  });
});



// Função para os depoimentos
document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".depoimentos-container");
  const depoimentos = JSON.parse(localStorage.getItem("depoimentos") || "[]");

  if (depoimentos.length === 0) {
    container.innerHTML = `<p class="msg-sem-doacao" style="margin: auto;">Nenhum depoimento disponível no momento.</p>`;
    return;
  }

  const ultimosDepoimentos = depoimentos.slice(-4).reverse(); // reverse para mostrar o mais recente primeiro

    ultimosDepoimentos.forEach(dep => {
    const div = document.createElement("div");
    div.classList.add("depoimento");

    div.innerHTML = `
      <div class="img-depoimento">
        <img src="/codigo-fonte/img/profile.png" width="120px" height="120px" class="img">
        <div class="info">
          <strong>${dep.nomeUser}</strong><br>
          <span>${dep.tipoUser}</span>
        </div>
      </div>
      <p class="textodepoimento">${dep.textodepoimentoUser}</p>
    `;

    container.appendChild(div);
  });
});


/*Alterar imagem do carrossel para telas maiores*/
function trocarImagensCarrossel() {
  const imagens = [
    { id: "img1", pequena: "/codigo-fonte/img/carrossel1.jpg", grande: "/codigo-fonte/img/carrossel4.png" },
    { id: "img2", pequena: "/codigo-fonte/img/carrossel2.jpg", grande: "/codigo-fonte/img/carrossel5.png" },
    { id: "img3", pequena: "/codigo-fonte/img/carrossel3.jpg", grande: "/codigo-fonte/img/carrossel6.png" },
  ];

  const seTelaGrande = window.innerWidth >= 1024;

  imagens.forEach(({ id, pequena, grande }) => {
    const img = document.getElementById(id);
    if (img) {
      img.src = seTelaGrande ? grande : pequena;
    }
  });
}

window.addEventListener("load", trocarImagensCarrossel);
window.addEventListener("resize", trocarImagensCarrossel);





const btnVideo = document.getElementById('btnVideo');
if (btnVideo) {
  btnVideo.addEventListener('click', function () {
    const divIframe = document.getElementById("iframe");
    if (divIframe) {
      divIframe.innerHTML = `
        <iframe width="565px" height="315" src="https://www.youtube.com/embed/6pbaEKXGsPM?si=cHl3JYBP7vcb2H4X" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> Reprodução: ONU Brasil/YouTube
      `;
    }
  });
}

const btnInativo = document.getElementById('btnInativo');
if (btnInativo) {
  btnInativo.addEventListener('click', function () {
    alert('Você não tem permissão para esse evento. É necessário estar logado com o perfil Donatário.');
  });
}

document.addEventListener('click', function (e) {
  if (e.target.closest('.card-title')) {
    alert('Você não tem permissão para esse evento. É necessário estar logado com o perfil Donatário.');
  }
});

