document.addEventListener('DOMContentLoaded', () => {
        const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
        const donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
            ? usuarioLogado.cpfUser
            : usuarioLogado.cnpjUser;

        const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
        const main = document.querySelector('main');
        let encontrouSolicitacoes = false;

        doacoes.forEach((doacao, index) => {
            if (!doacao.pedidos) return;

            const pedidosArray = Array.isArray(doacao.pedidos)
                ? doacao.pedidos
                : [doacao.pedidos];

            pedidosArray.forEach(pedido => {
                if (pedido.identificacaoSolicitante !== donatarioLogado) return;
                if (pedido.situacaoPedido === 'recusado') return;

                encontrouSolicitacoes = true;

                const statusMap = {
                    realizado : 'Aguardando aprovação pelo doador.',
                    aceito    : 'Aguardando retirada ou entrega.',
                    retirada  : 'Aguardando retirada ou entrega.',
                    finalizada: 'Doação finalizada.'
                };

                const statusTexto = statusMap[pedido.situacaoPedido] || 'Status indefinido';
                const ultimaAtualizacao = new Date(pedido.dataPedido).toLocaleDateString('pt-BR');

                const card = document.createElement('div');
                card.className = 'card mb-3';
                card.innerHTML = `
                    <div class="row g-0">
                        <div class="col-md-4">
                            <img src="${doacao.imagem}" class="imagemCard img-fluid" alt="${doacao.titulo}">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h5 class="card-title">${doacao.titulo}</h5>
                                <p class="card-text">Status: ${doacao.status}</p>
                                <p class="card-text1">
                                    <small class="text-body-secondary">
                                        Última atualização: ${ultimaAtualizacao}
                                    </small>
                                </p>
                                <div class="button-grid">
                                    ${gerarBotoesPorStatus(pedido.situacaoPedido, doacao.titulo, index)}
                                </div>
                            </div>
                        </div>
                    </div>`;
                main.appendChild(card);
            });
        });

        if (!encontrouSolicitacoes) {
            const msg = document.createElement('p');
            msg.className = 'text-center mt-5';
            msg.textContent = 'Nenhuma solicitação encontrada.';
            main.appendChild(msg);
        }
    });

    function gerarBotoesPorStatus(situacao, tituloDoacao, indexDoacao) {
        switch (situacao) {
            case 'realizado':
                return `<button type="button" class="btn btn-primary btn-sm" onclick="cancelarSolicitacao('${tituloDoacao}')">Cancelar solicitação</button>`;
            case 'aceito':
            case 'retirada':
                return `
                    <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#modalEntrega_${indexDoacao}">Instruções de entrega</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#modalVoluntario_${indexDoacao}">Solicitar voluntário</button>
                    <button type="button" class="btn btn-secondary btn-sm" onclick="confirmarRecebimento2('${tituloDoacao}')">Confirmar recebimento</button>
                    <button type="button" class="btn btn-danger btn-sm" onclick="cancelarSolicitacao('${tituloDoacao}')">Cancelar solicitação</button>
        ${gerarModalEntrega(indexDoacao)}
        ${gerarModalVoluntario(indexDoacao)}
    `;

            case 'finalizada':
    return `
        <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#modalComprovante_${indexDoacao}">Comprovante de entrega</button>
        <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#modalProblema_${indexDoacao}">Relatar um problema</button>
        <button type="button" class="btn btn-secondary btn-sm" onclick="abrirModalAvaliacao2('${tituloDoacao}')">Avaliar</button>
        ${gerarModalProblema(indexDoacao)}
        ${gerarModalComprovante(indexDoacao)}
    `;
            default:
                return '';
        }
    }

function gerarModalVoluntario(indexDoacao) {
    return `
    <div class="modal fade" id="modalVoluntario_${indexDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalVoluntarioLabel_${indexDoacao}" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header bg-info text-white">
            <h5 class="modal-title" id="modalVoluntarioLabel_${indexDoacao}">Solicitar voluntário</h5>
            <button type="button" class="close text-white" data-dismiss="modal" aria-label="Fechar">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <p>
              Um voluntário pode ajudar você a receber esta doação entregando-a no seu endereço. 
              Ao solicitar, a ReAlimentar irá tentar localizar alguém disponível para mediar a entrega.
            </p>
            <p class="text-muted small">Assim que um voluntário aceitar, você poderá visualizar os dados para contato.</p>
          </div>
          <div class="modal-footer justify-content-between">
            <button type="button" class="btn btn-danger" data-dismiss="modal">Cancelar</button>
            <button type="button" class="btn btn-primary" onclick="solicitarVoluntario(${indexDoacao})">Solicitar voluntário</button>
          </div>
        </div>
      </div>
    </div>`;
}

    function gerarModalEntrega(indexDoacao) {
        const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
        const usuarios = JSON.parse(localStorage.getItem('listaUsuario')) || [];

        const doacao = doacoes[indexDoacao];
        if (!doacao) return '';

        const doador = usuarios.find(user =>
            user.cpfUser === doacao.doador || user.cnpjUser === doacao.doador
        );

        if (!doador) return '';

        return `
        <div class="modal fade" id="modalEntrega_${indexDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalEntregaLabel_${indexDoacao}" aria-hidden="true">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="modalEntregaLabel_${indexDoacao}">Instruções de Entrega</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <p><strong>Nome do doador:</strong> ${doador.nomeUser || doador.nomefantasiaUser}</p>
                <p><strong>Endereço de retirada:</strong><br>
                ${doador.logradouroUser}, ${doador.numeroendUser}<br>
                ${doador.bairroUser} - ${doador.cidadeUser}/${doador.ufUser}</p>
                <p><strong>Telefone:</strong> ${doador.telefone1User}</p>
                <p><strong>Instruções:</strong> Levar documento de identidade e chegar no horário combinado.</p>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
            </div>
            </div>
        </div>
        </div>`;
    }
    function gerarModalProblema(indexDoacao) {
        return `
        <div class="modal fade" id="modalProblema_${indexDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalProblemaLabel_${indexDoacao}" aria-hidden="true">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">Relatar um Problema</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Fechar">
                <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <label for="naturezaProblema_${indexDoacao}">Natureza do problema:</label>
                <select id="naturezaProblema_${indexDoacao}" class="form-control mb-2">
                <option value="">Selecione</option>
                <option value="Doação diferente do anunciado">Doação diferente do anunciado</option>
                <option value="Não consegui contato com o doador">Não consegui contato com o doador</option>
                <option value="Problemas na entrega">Problemas na entrega</option>
                <option value="Outro">Outro</option>
                </select>

                <label for="descrSituacao_${indexDoacao}">Descrição:</label>
                <textarea id="descrSituacao_${indexDoacao}" class="form-control" rows="4" placeholder="Descreva o problema..."></textarea>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" data-dismiss="modal">Cancelar</button>
                <button class="btn btn-danger" onclick="relatarProblemaDonatario(${indexDoacao})">Enviar</button>
            </div>
            </div>
        </div>
        </div>
        `;
    }
    function gerarModalComprovante(indexDoacao) {
    const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    const usuarios = JSON.parse(localStorage.getItem('listaUsuario')) || [];

    const doacao = doacoes[indexDoacao];
    if (!doacao) return '';

    const doador = usuarios.find(user =>
        user.cpfUser === doacao.doador || user.cnpjUser === doacao.doador
    );
    const donatario = usuarios.find(user =>
        user.cpfUser === doacao.donatario || user.cnpjUser === doacao.donatario
    );

    const nomeDoador = doador?.nomeUser || doador?.nomefantasiaUser || 'Desconhecido';
    const nomeDonatario = donatario?.nomeUser || donatario?.nomefantasiaUser || 'Desconhecido';
    const dataEntrega = new Date(doacao.dataCadastro).toLocaleDateString('pt-BR');
    const cidade = doacao.cidadeOrigem;
    const uf = doacao.ufOrigem;
    const peso = doacao.peso;
    const categoria = doacao.categoria;
    const statusAtual = doacao.status || 'Status não definido';

    return `
    <div class="modal fade" id="modalComprovante_${indexDoacao}" tabindex="-1" role="dialog" aria-labelledby="modalComprovanteLabel_${indexDoacao}" aria-hidden="true">
      <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title" id="modalComprovanteLabel_${indexDoacao}">Comprovante de Entrega</h5>
            <button type="button" class="close text-white" data-dismiss="modal" aria-label="Fechar">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body p-4">
            <div class="text-center mb-4">
              <img src="${doacao.imagem || '/codigo-fonte/img/imgteste.png'}" class="img-fluid rounded" style="max-width: 300px;" alt="Imagem da doação">
            </div>
            <h5 class="text-center mb-3">Doação: <strong>${doacao.titulo}</strong></h5>
            <ul class="list-group mb-3">
              <li class="list-group-item"><strong>Data da entrega:</strong> ${dataEntrega}</li>
              <li class="list-group-item"><strong>Categoria:</strong> ${categoria}</li>
              <li class="list-group-item"><strong>Peso:</strong> ${peso} kg</li>
              <li class="list-group-item"><strong>Cidade:</strong> ${cidade} / ${uf}</li>
              <li class="list-group-item"><strong>Doador:</strong> ${nomeDoador}</li>
              <li class="list-group-item"><strong>Donatário:</strong> ${nomeDonatario}</li>
              <li class="list-group-item"><strong>Status:</strong> ${statusAtual}</li>
            </ul>
            <p class="text-muted text-center small">
              Este é um comprovante digital gerado automaticamente pelo sistema ReAlimentar. Obrigado por fazer parte dessa rede de solidariedade!
            </p>
          </div>
          <div class="modal-footer justify-content-between">
            <button type="button" class="btn btn-secondary" data-dismiss="modal">Fechar</button>
            <button type="button" class="btn btn-primary" onclick="window.print()">Imprimir</button>
          </div>
        </div>
      </div>
    </div>
    `;
}


    function confirmarRecebimento2(tituloDoacao) {
        if (!confirm('Você confirma que recebeu essa doação?')) return;

        const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
        const donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
            ? usuarioLogado.cpfUser
            : usuarioLogado.cnpjUser;

        const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
        const doacao = doacoes.find(d => d.titulo === tituloDoacao);
        if (!doacao || !doacao.pedidos) return;

        const pedidosArray = Array.isArray(doacao.pedidos) ? doacao.pedidos : [doacao.pedidos];
        const pedido = pedidosArray.find(p => p.identificacaoSolicitante === donatarioLogado);
        if (!pedido) return;

        pedido.situacaoPedido = 'finalizada';
        doacao.confirmacaoDonatario = true;
       
        if (doacao.confirmacaoDoador || doacao.voluntario === false) {
            doacao.status = 'Doação Finalizada';
            doacao.situacao = 'concluída';
        }

        localStorage.setItem('doacoes', JSON.stringify(doacoes));
        alert('Recebimento confirmado! O doador agora poderá concluir a doação.');
        location.reload();
    }


// ====== AVALIAÇÃO (COM ESTRELAS) ======
let doacaoEmAvaliacao = "";

function abrirModalAvaliacao2(tituloDoacao) {
    const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
    const doacao = doacoes.find(d => d.titulo === tituloDoacao);
    if (!doacao || !doacao.confirmacaoDonatario || !doacao.confirmacaoDoador) {
        alert("A avaliação só pode ser feita após a doação ser finalizada.");
        return;
    }

    const userLogado = JSON.parse(localStorage.getItem("userLogado"));
    const idLogado = userLogado.cpfUser || userLogado.cnpjUser;
    const tipoLogado = userLogado.tipoUser;
    const avaliacoes = JSON.parse(localStorage.getItem("avaliacoes")) || [];

    // Permitir que donatário e doador possam avaliar separadamente
    const jaAvaliou = avaliacoes.some(av => av.idDoacao === doacao.id && av.avaliador === idLogado && av.tipoAvaliador === tipoLogado);
    if (jaAvaliou) {
        alert("Você já avaliou essa doação. A ReAlimentar agradece!");
        return;
    }

    doacaoEmAvaliacao = doacao.id;

    const listaUsuario = JSON.parse(localStorage.getItem("listaUsuario")) || [];
    const container = document.getElementById("avaliacoes-container");
    container.innerHTML = "";

    const perfis = [];

    const doador = listaUsuario.find(u => u.cpfUser === doacao.doador || u.cnpjUser === doacao.doador);
    if (doador && (doador.cpfUser !== idLogado && doador.cnpjUser !== idLogado)) {
        perfis.push({ tipoUser: "doador", dados: doador });
    }

    if (doacao.voluntario && typeof doacao.voluntario === "string") {
        const voluntario = listaUsuario.find(u => u.cpfUser === doacao.voluntario || u.cnpjUser === doacao.voluntario);
        if (voluntario && (voluntario.cpfUser !== idLogado && voluntario.cnpjUser !== idLogado)) {
            perfis.push({ tipoUser: "voluntário", dados: voluntario });
        }
    }

    perfis.forEach((perfil, index) => {
        container.innerHTML += `
            <div class="col-12 border p-3 rounded mb-2 bg-light">
                <h6>Avaliar ${perfil.tipoUser.charAt(0).toUpperCase() + perfil.tipoUser.slice(1)}</h6>
                <p><strong>Nome:</strong> ${perfil.dados.nomeExibicao || "Usuário"}</p>
                <label>Nota:</label>
                <div class="stars" data-tipo="${perfil.tipoUser}" data-id="${perfil.dados.cpfUser || perfil.dados.cnpjUser}">
                    <span class="star" data-value="1">&#9734;</span>
                    <span class="star" data-value="2">&#9734;</span>
                    <span class="star" data-value="3">&#9734;</span>
                    <span class="star" data-value="4">&#9734;</span>
                    <span class="star" data-value="5">&#9734;</span>
                </div><br>
                <label>Comentário:</label>
                <textarea class="form-control comentario-avaliacao" data-tipo="${perfil.tipoUser}" data-id="${perfil.dados.cpfUser || perfil.dados.cnpjUser}"></textarea>
            </div>
        `;
    });

    document.querySelectorAll(".stars").forEach(container => {
        const stars = container.querySelectorAll(".star");
        stars.forEach(star => {
            star.addEventListener("click", () => {
                const rating = parseInt(star.dataset.value);
                container.dataset.rating = rating;
                stars.forEach(s => {
                    s.textContent = parseInt(s.dataset.value) <= rating ? "★" : "☆";
                    s.style.color = parseInt(s.dataset.value) <= rating ? "gold" : "black";
                });
            });
        });
    });

    $('#ratingModal').modal('show');
}

document.getElementById("submitRating").addEventListener("click", () => {
    const userLogado = JSON.parse(localStorage.getItem("userLogado"));
    const avaliadorId = userLogado.cpfUser || userLogado.cnpjUser;
    const tipoAvaliador = userLogado.tipoUser;
    const avaliacoes = JSON.parse(localStorage.getItem("avaliacoes")) || [];
    const usuarios = JSON.parse(localStorage.getItem("listaUsuario")) || [];
    const idDoacao = doacaoEmAvaliacao;

    const jaAvaliou = avaliacoes.some(av => av.idDoacao === idDoacao && av.avaliador === avaliadorId && av.tipoAvaliador === tipoAvaliador);
    if (jaAvaliou) {
        alert("Você já avaliou essa doação.");
        return;
    }

    let validou = false;

    document.querySelectorAll(".stars").forEach((container, i) => {
        const tipo = container.dataset.tipo;
        const id = container.dataset.id;
        const nota = parseInt(container.dataset.rating) || 0;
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
        alert("Dê uma nota de 1 a 5 para pelo menos um participante.");
        return;
    }

    localStorage.setItem("avaliacoes", JSON.stringify(avaliacoes));
    localStorage.setItem("listaUsuario", JSON.stringify(usuarios));

    alert("Avaliação enviada com sucesso! A ReAlimentar agradece.");
    $('#ratingModal').modal('hide');
});


    function relatarProblemaDonatario(indexDoacao) {
        let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
        let problemasReportados = JSON.parse(localStorage.getItem('problemasReportados')) || [];

        let doacao = doacoes[indexDoacao];
        let natureza = document.getElementById(`naturezaProblema_${indexDoacao}`).value;
        let descricao = document.getElementById(`descrSituacao_${indexDoacao}`).value;

        if (natureza === '') {
            alert('Por favor, selecione a natureza do problema.');
            return;
        }
        if (descricao.length < 10) {
            alert('Descreva melhor o problema (mínimo 10 caracteres).');
            return;
        }

        let usuario = JSON.parse(localStorage.getItem('userLogado'));

        let novoProblema = {
            idDoacao: doacao.id,
            relator: 'donatario',
            natureza: natureza,
            descricao: descricao,
            doador: doacao.doador,
            donatario: usuario.cpfUser || usuario.cnpjUser,
            voluntario: doacao.voluntario || null
        };

        problemasReportados.push(novoProblema);
        localStorage.setItem('problemasReportados', JSON.stringify(problemasReportados));

        alert('Problema reportado com sucesso!');
        $(`#modalProblema_${indexDoacao}`).modal('hide');
    }
    function solicitarVoluntario(indexDoacao) {
    let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];

    if (doacoes[indexDoacao].voluntario === false) {
        doacoes[indexDoacao].voluntario = true;
        doacoes[indexDoacao].confirmacaoVoluntario = false;
        localStorage.setItem('doacoes', JSON.stringify(doacoes));
        alert('Voluntário solicitado com sucesso! Aguarde um entregador aceitar o pedido.');
    } else {
        alert('Um voluntário já foi solicitado para essa doação.');
    }

    $(`#modalVoluntario_${indexDoacao}`).modal('hide');
    location.reload();
}
function cancelarSolicitacao(tituloDoacao) {
    const doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];
    const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));

    const donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf'
        ? usuarioLogado.cpfUser
        : usuarioLogado.cnpjUser;

    let alterado = false;

    doacoes.forEach(doacao => {
        if (doacao.titulo === tituloDoacao && Array.isArray(doacao.pedidos)) {
            const pedidosAnteriores = doacao.pedidos;

            const houvePedidoDoUsuario = pedidosAnteriores.some(p =>
                p.identificacaoSolicitante === donatarioLogado &&
                (p.situacaoPedido === 'realizado' || p.situacaoPedido === 'aceito' || p.situacaoPedido === 'retirada')
            );

            if (houvePedidoDoUsuario) {
                // Zera os pedidos
                doacao.pedidos = [];

                // Restaura o status da doação para tornar visível novamente
                doacao.status = "Disponível para solicitações";
                doacao.situacao = "ativa";

                // Limpa possíveis marcadores
                delete doacao.donatario;
                delete doacao.confirmacaoDonatario;
                delete doacao.confirmacaoDoador;
                delete doacao.confirmacaoVoluntario;
                delete doacao.voluntario;
                delete doacao.codigoSeguranca;

                alterado = true;
            }
        }
    });

    if (alterado) {
        localStorage.setItem('doacoes', JSON.stringify(doacoes));
        alert('Solicitação cancelada. A doação voltou a ficar disponível aos outros donatários.');
        location.reload();
    } else {
        alert('Não foi possível cancelar a solicitação.');
    }
}
