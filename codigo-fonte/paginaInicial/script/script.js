var elem = document.getElementById('btnVideo');
        elem.addEventListener('click', function () { 
            var divIframe = document.getElementById("iframe");
            divIframe.innerHTML = '<iframe width="560" height="315" src="https://www.youtube.com/embed/6pbaEKXGsPM?si=cHl3JYBP7vcb2H4X" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> Reprodução: ONU Brasil/YouTube';
        }, false);

var elem = document.getElementById('btnInativo');
        elem.addEventListener('click', function () {
            alert ('Você não tem permissão para esse evento. É necessário estar logado com o perfil Donatário.')
        }, false);

var elem = document.getElementById('card-title');
        elem.addEventListener('click', function () {
            alert ('Você não tem permissão para esse evento. É necessário estar logado com o perfil Donatário.')
        }, false);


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