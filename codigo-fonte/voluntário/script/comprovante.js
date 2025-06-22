// Gerar relatório
// Buscando os parametros
const params = new URLSearchParams(window.location.search);
const listaUsuarios = JSON.parse(localStorage.getItem('listaUsuario'));
    const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
    const doacao = doacoes.find(d => String(d.id) === String(idDoacao));

    const idDonatario = doacao.donatario;
    const idDoador = doacao.doador;
    const idVoluntario = doacao.voluntario;

    const infosDoador = listaUsuarios.find(usuario => usuario.cpfUser === idDoador || usuario.cnpjUser === idDoador);
    const infosDonatario = listaUsuarios.find(usuario => usuario.cpfUser === idDonatario || usuario.cnpjUser === idDonatario);
    const infosVoluntario = listaUsuarios.find(usuario => usuario.cpfUser === idVoluntario || usuario.cnpjUser === idVoluntario);

if (params.get("imprimir") === "1") {
    setTimeout(() => {
        const userLogado = JSON.parse(localStorage.getItem("userLogado")) || {};
        const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
        const container = document.getElementById("cupom-impressao");
        if (!container) {
            console.error("Div não encontrada na página.");
            return;
        }
        container.innerHTML = "";

        // ajustar busca da data pelo parametro date do modal
        const dataInicio = params.get("inicio") ? new Date(params.get("inicio") + "T00:00:00") : null;
        const dataFim = params.get("fim") ? new Date(params.get("fim") + "T23:59:59") : null;

        const identificadorUsuario = userLogado.cpfUser || userLogado.cnpjUser || "";

        function converteDataCadastro(dataStr) {
            const [data, hora] = dataStr.split(", ");
            if (!data || !hora) return new Date("Invalid");

            const [dia, mes, ano] = data.split("/");
            const [h, m, s] = hora.split(":");

            return new Date(`${ano}-${mes}-${dia}T${h}:${m}:${s}`);
        }

        const doacoesFiltradas = doacoes.filter(doacao => {
            console.log(converteDataCadastro("03/06/2025, 21:12:52"));


            if (doacao.doador !== identificadorUsuario) return false;
            if (!doacao.dataCadastroExibicao) return false;

            const dataCadastroExibicao = converteDataCadastro(doacao.dataCadastroExibicao);

            if (dataInicio && dataCadastroExibicao < dataInicio) return false;
            if (dataFim && dataCadastroExibicao > dataFim) return false;

            return true;
        });

        // criando a exibição
        if (doacoesFiltradas.length === 0) {
            const div = document.createElement('div');
            div.classList.add('cupom-doacao');
            div.innerHTML = `<p class="msg-sem-doacao">Nenhuma doação encontrada no período selecionado.</p>`;
            container.appendChild(div);
        } else {
            doacoesFiltradas.forEach((doacao) => {
                const seInativa = doacao.situacao?.toLowerCase() === "inativa";
                const div = document.createElement("div");
                div.classList.add("cupom-doacao");

                const dataHora = new Date().toLocaleString();

                div.innerHTML = `

            <div class="linha central">********************************************</div>
            <div class="linha central">ReAlimentar</div>
            <div class="linha central">********************************************</div>
            <div class="linha">Doação: ${doacao.titulo}</div>
            <div class="linha">Peso: ${doacao.peso} kg</div>
            <div class="linha">Categoria: ${doacao.categoria}</div>
            <div class="linha">Status: ${doacao.status}</div>
            <div class="linha">Data da publicação: ${doacao.dataCadastroExibicao}</div>
            ${seInativa && doacao.justExclusao ? `<div class="linha">Justificativa: ${doacao.justExclusao}</div>
                                                  <div class="linha">Data da exclusão: ${doacao.dataExclusao}</div>` : ""}
            <div class="linha central">--------------------------------------------</div>
            <div class="linha">Doador: ${infosDoador.nomeUser || ""}</div>
            <div class="linha">E-mail: ${infosDoador.emailUser || ""}</div>
            <div class="linha">Telefone: ${infosDoador.telefone1User || ""}</div>
            <div class="linha central">--------------------------------------------</div>
            <div class="linha">Donatário: ${infosDonatario.nomeUser || ""}</div>
            <div class="linha">E-mail: ${infosDonatario.emailUser || ""}</div>
            <div class="linha">Telefone: ${infosDonatario.telefone1User || ""}</div>
            <div class="linha central">--------------------------------------------</div>
            <div class="linha">Voluntário: ${infosVoluntario.nomeUser || ""}</div>
            <div class="linha">E-mail: ${infosVoluntario.emailUser || ""}</div>
            <div class="linha">Telefone: ${infosVoluntario.telefone1User || ""}</div>
            <div class="linha central">--------------------------------------------</div>
            <div class="linha central">SUA DOAÇÃO FEZ A DIFERENÇA! 💚</div>
            <div class="linha central">********************************************</div>
            <div class="linha central">${dataHora}</div>
          `;
                // ocultando o botão filtro
                const ocultar = document.querySelector('.ocultar');
                if (ocultar) ocultar.style.display = 'none';

                container.appendChild(div);
            });
        }

        window.print();
    }, 100); // Delay pequeno

    // redireciona o usuário para o minhaconta 
    window.onafterprint = function () {
        window.location.href = "minhaconta.html";
    };
}


//Gerar comprovante de uma unica doação
function gerarComprovante(idDoacao) {
    const listaUsuarios = JSON.parse(localStorage.getItem('listaUsuario'));
    const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
    const doacao = doacoes.find(d => String(d.id) === String(idDoacao));

    if (!doacao) {
        alert("ERRO!\nDoação não encontrada.");
        return;
    }

    const idDonatario = doacao.donatario;
    const idDoador = doacao.doador;
    const idVoluntario = doacao.voluntario;

    const infosDoador = listaUsuarios.find(usuario => usuario.cpfUser === idDoador || usuario.cnpjUser === idDoador);
    const infosDonatario = listaUsuarios.find(usuario => usuario.cpfUser === idDonatario || usuario.cnpjUser === idDonatario);
    const infosVoluntario = listaUsuarios.find(usuario => usuario.cpfUser === idVoluntario || usuario.cnpjUser === idVoluntario);

    const dataHora = new Date().toLocaleString();

    const userLogado = JSON.parse(localStorage.getItem("userLogado")) || {};

    const conteudo = `
    <div style="font-family: monospace; padding: 20px;">
      <div style="text-align:center;">********************************************</div>
      <div style="text-align:center;">ReAlimentar</div>
      <div style="text-align:center;">********************************************</div>
      <div>Doação: ${doacao.titulo}</div>
      <div>Peso: ${doacao.peso} kg</div>
      <div>Categoria: ${doacao.categoria}</div>
      <div>Status: ${doacao.status}</div>
      <div>Data da publicação: ${doacao.dataCadastroExibicao}</div>
      <div style="text-align:center;">--------------------------------------------</div>
      <div>Doador: ${infosDoador.nomeUser || ""}</div>
      <div>E-mail: ${infosDoador.emailUser || ""}</div>
      <div>Telefone: ${infosDoador.telefone1User || ""}</div>
      <div style="text-align:center;">--------------------------------------------</div>
      <div>Donatário: ${infosDonatario.nomeUser || ""}</div>
      <div>E-mail: ${infosDonatario.emailUser || ""}</div>
      <div>Telefone: ${infosDonatario.telefone1User || ""}</div>
      <div style="text-align:center;">--------------------------------------------</div>
      <div>Voluntário: ${infosVoluntario.nomeUser || ""}</div>
      <div>E-mail: ${infosVoluntario.emailUser || ""}</div>
      <div>Telefone: ${infosVoluntario.telefone1User || ""}</div>
      <div style="text-align:center;">--------------------------------------------</div>
      <div style="text-align:center;">SUA DOAÇÃO FEZ A DIFERENÇA! 💚</div>
      <div style="text-align:center;">********************************************</div>
      <div style="text-align:center;">${dataHora}</div>
    </div>
  `;


    // Criar iframe invisível para impressão
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    document.body.appendChild(iframe);

    iframe.contentDocument.open();
    iframe.contentDocument.write(`
    <html>
      <head>
        <title>Comprovante de Doação</title>
        <style>
            @media print {
            #cupom-impressao {
                display: flex !important;
                flex-wrap: wrap;
                justify-content: space-around;
                gap: 16px;
                padding: 16px;
            }

            .cupom-doacao {
                width: 45%;
                border: 1px dashed black;
                padding: 16px;
                margin-bottom: 16px;
                font-family: monospace;
                font-size: 14px;
                box-sizing: border-box;
                page-break-inside: avoid;
                text-align: justify;
            }

            .linha {
                margin: 10px;
                white-space: pre-wrap;
                padding: 0 24px;
                text-align: justify;
            }

            .linha.central {
                text-align: center !important;
                padding: 0;
            }
            }
            </style>
      </head>
      <body onload="window.print(); setTimeout(() => window.close(), 100);">
      <div id="cupom-impressao">
        <div id="cupom-doacao">${conteudo}</div>
     </div>
        
      </body>
    </html>
  `);
    iframe.contentDocument.close();
}
