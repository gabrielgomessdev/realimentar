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


var elem = document.getElementById('btnContato');
        elem.addEventListener('click', function () {
            alert ('Seu contato foi enviado com sucesso! Em breve te retornaremos.')
        }, false);


function exclusao() {
    alert("Solicitação concluída, em breve você receberá uma confirmação.");
    window.location.href = "index.html"
    }
