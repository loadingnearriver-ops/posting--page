// Seletores Globais
const formulario = document.querySelector('#formulario-post');
const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');

// Escutador de evento para o envio do formulário
formulario.addEventListener('submit', function(event) {
    // 2.3 Previne o recarregamento da página
    event.preventDefault();

    // 2.2 Captura dos valores dos inputs no momento do clique
    const campoTitulo = document.querySelector('#titulo-input');
    const campoConteudo = document.querySelector('#conteudo-input');

    // 2.4 Montagem do objeto conforme especificação técnica
    const data = {
        title: campoTitulo.value,
        body: campoConteudo.value,
        userId: 1
    };

    // Chamada à API aberta
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
    .then(response => response.json())
    .then(dadosRetornados => {
        // A mágica da renderização na tela
        tituloRenderizar.innerHTML = dadosRetornados.title;
        conteudoRenderizar.innerHTML = dadosRetornados.body;

        // Opcional: Limpa os campos após postar
        campoTitulo.value = '';
        campoConteudo.value = '';
        
        console.log("Sucesso:", dadosRetornados);
    })
    .catch(erro => {
        console.error("Erro na requisição:", erro);
        alert("Ops! Algo deu errado ao tentar postar.");
    });
});