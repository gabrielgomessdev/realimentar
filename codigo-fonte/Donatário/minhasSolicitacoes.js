   document.addEventListener("DOMContentLoaded", function () {
       const usuarioLogado = JSON.parse(localStorage.getItem('userLogado'));
       const donatarioLogado = usuarioLogado.tipoUser === 'donatario_pf' ?
           usuarioLogado.cpfUser :
           usuarioLogado.cnpjUser;

       const solicitacoes = (JSON.parse(localStorage.getItem('solicitacoes')) || [])
           .filter(s => s.identificacaoSolicitante === donatarioLogado); // <- filtro por usuário

       const main = document.querySelector('main');

       if (solicitacoes.length === 0) {
           const mensagem = document.createElement('p');
           mensagem.className = 'text-center mt-5';
           mensagem.textContent = 'Nenhuma solicitação encontrada.';
           main.appendChild(mensagem);
           return;
       }

       



       solicitacoes.forEach((item, index) => {
           let status = '';
           if (item.situacaoPedido === 'aguardando_aprovacao') {
               status = 'Aguardando aprovação pelo doador.';
           } else if (item.situacaoPedido === 'retirada') {
               status = 'Aguardando retirada ou entrega.';
           } else if (item.situacaoPedido === 'finalizada') {
               status = 'Doação finalizada com sucesso.';
           }

           const ultimaAtualizacao = new Date(item.dataPedido).toLocaleDateString();

           const card = document.createElement('div');
           card.className = 'card mb-3';
           card.innerHTML = `
            <div class="row g-0">
                <div class="col-md-4">
                    <img src="${item.doacoes.imagem}" class="imagemCard img-fluid" alt="${item.doacoes.titulo}">
                </div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">${item.doacoes.titulo}</h5>
                        <p class="card-text">Status: ${status}</p>
                        <p class="card-text1"><small class="text-body-secondary">Última atualização: ${ultimaAtualizacao}</small></p>
                        <div class="button-grid">
                            ${gerarBotoesPorStatus(status, index)}
                        </div>
                    </div>
                </div>
            </div>
            `;
           main.appendChild(card);
       });

       function gerarBotoesPorStatus(status, index) {
           if (status === 'Aguardando aprovação pelo doador.') {
               return `<button type="button" class="btn btn-primary btn-sm" onclick="cancelarSolicitacao(${index})">Cancelar solicitação</button>`;
           } else if (status === 'Aguardando retirada ou entrega.') {
               return `
                    <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#instrucoesModal">Instruções de entrega</button>
                    <button type="button" class="btn btn-secondary btn-sm">Solicitar voluntário</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#confirmModal">Confirmar recebimento</button>
                    <button type="button" class="btn btn-secondary btn-sm" onclick="cancelarSolicitacao(${index})">Cancelar solicitação</button>
                `;
           } else if (status === 'Doação finalizada com sucesso.') {
               return `
                    <button type="button" class="btn btn-primary btn-sm" data-toggle="modal" data-target="#comprovanteModal">Comprovante de entrega</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#problemModal">Relatar um problema</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle="modal" data-target="#ratingModal">Avaliar</button>
                `;
           }
           return '';
       }
   });

   // Função para cancelar solicitação
   function cancelarSolicitacao(indexSolicitacao) {
       if (!confirm("Tem certeza que deseja cancelar esta solicitação?")) return;

       let solicitacoes = JSON.parse(localStorage.getItem('solicitacoes')) || [];
       let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];

       // Pega o título da doação cancelada
       const tituloCancelado = solicitacoes[indexSolicitacao].doacoes.titulo;

       // Remove a solicitação
       solicitacoes.splice(indexSolicitacao, 1);
       localStorage.setItem('solicitacoes', JSON.stringify(solicitacoes));

       // Reativa a doação original
       const doacaoOriginal = doacoes.find(d => d.titulo === tituloCancelado && d.situacao === 'solicitada');
       if (doacaoOriginal) {
           doacaoOriginal.situacao = 'ativa';
           localStorage.setItem('doacoes', JSON.stringify(doacoes));
       }

       alert('Solicitação cancelada com sucesso.');
       location.reload();
   }
   let selectedRating = 0;

   const stars = document.querySelectorAll('#stars .star');
   stars.forEach(star => {
       star.addEventListener('mouseover', function () {
           const value = parseInt(this.getAttribute('data-value'));
           highlightStars(value);
       });

       star.addEventListener('mouseout', function () {
           highlightStars(selectedRating);
       });

       star.addEventListener('click', function () {
           selectedRating = parseInt(this.getAttribute('data-value'));
       });
   });

   function highlightStars(rating) {
       stars.forEach(star => {
           const value = parseInt(star.getAttribute('data-value'));
           star.classList.toggle('highlighted', value <= rating);
       });
   }

   document.getElementById('submitRating').addEventListener('click', function () {
       const comment = document.getElementById('ratingComment').value;

       if (selectedRating === 0) {
           alert("Por favor, selecione uma nota.");
           return;
       }

       alert("Avaliação enviada!\nNota: " + selectedRating + "\nComentário: " + comment);
       $('#ratingModal').modal('hide');
       setTimeout(() => {
           const activeCard = document.querySelector('#ratingModal').relatedCard;
           removerCard(activeCard);
       }, 300);

       selectedRating = 0;
       highlightStars(0);
       document.getElementById('ratingComment').value = '';
   });

   function cancelarSolicitacao(indexSolicitacao) {
       let solicitacoes = JSON.parse(localStorage.getItem('solicitacoes')) || [];
       let doacoes = JSON.parse(localStorage.getItem('doacoes')) || [];

       // Pega o título da doação cancelada
       const tituloCancelado = solicitacoes[indexSolicitacao].doacoes.titulo;

       // Remove a solicitação da lista
       solicitacoes.splice(indexSolicitacao, 1);
       localStorage.setItem('solicitacoes', JSON.stringify(solicitacoes));

       // Atualiza a situação da doação original para "ativa"
       const doacaoOriginal = doacoes.find(d => d.titulo === tituloCancelado && d.situacao === 'solicitada');
       if (doacaoOriginal) {
           doacaoOriginal.situacao = 'ativa';
           localStorage.setItem('doacoes', JSON.stringify(doacoes));
       }

       alert('Solicitação cancelada.');
       location.reload();
   }