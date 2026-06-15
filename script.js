// Executa o código assim que a página terminar de carregar
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Mensagem de Boas-Vindas no Console (útil para testar se o arquivo está conectado)
    console.log("Blog do Projeto Agrinho carregado com sucesso!");

    // 2. Função para o botão "Ler mais" (Exibir um alerta simples)
    const botoesLerMais = document.querySelectorAll(".botao-ler");
    
    botoesLerMais.forEach(botao => {
        botao.addEventListener("click", function(event) {
            event.preventDefault(); // Impede a página de rolar para o topo ao clicar
            alert("Em breve você poderá ler o artigo completo sobre o Projeto Agrinho!");
        });
    });

    // 3. Sistema dinâmico para adicionar um formulário de feedback na barra lateral
    const barraLateral = document.querySelector(".barra-lateral");
    
    if (barraLateral) {
        // Cria a estrutura do formulário via JavaScript
        const containerFeedback = document.createElement("div");
        containerFeedback.className = "card-autor";
        containerFeedback.style.marginTop = "20px";
        
        containerFeedback.innerHTML = `
            <h3>Deixe seu Feedback</h3>
            <p>O que você está achando do projeto?</p>
            <textarea id="texto-feedback" rows="3" style="width: 100%; margin: 10px 0; padding: 5px; border-radius: 4px; border: 1px solid #ccc;" placeholder="Digite aqui..."></textarea>
            <button id="btn-enviar" style="background-color: #2e7d32; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer;">Enviar</button>
            <p id="mensagem-sucesso" style="color: green; display: none; margin-top: 10px; font-weight: bold;">Obrigado pelo seu comentário!</p>
        `;
        
        // Adiciona o formulário na página
        barraLateral.appendChild(containerFeedback);

        // Configura a ação do botão de enviar
        const btnEnviar = document.getElementById("btn-enviar");
        const textoFeedback = document.getElementById("texto-feedback");
        const msgSucesso = document.getElementById("mensagem-sucesso");

        btnEnviar.addEventListener("click", function() {
            if (textoFeedback.value.trim() !== "") {
                msgSucesso.style.display = "block";
                textoFeedback.value = ""; // Limpa o campo
                
                // Esconde a mensagem de sucesso após 3 segundos
                setTimeout(() => {
                    msgSucesso.style.display = "none";
                }, 3000);
            } else {
                alert("Por favor, digite uma mensagem antes de enviar.");
            }
        });
    }
});