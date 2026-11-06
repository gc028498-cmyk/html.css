// ==========================================================================
// Gerador de QR Code com Vanilla JavaScript e Integração com API Externa
// ==========================================================================

// Seleciona o contêiner principal da aplicação pelo nome da classe
const container = document.querySelector(".container");

// Seleciona o botão de disparo de geração de QR Code localizado dentro do elemento #qr-form
const qrCodeBtn = document.querySelector("#qr-form button");

// Seleciona o campo de digitação (input) onde o usuário insere a URL ou texto
const qrCodeInput = document.querySelector("#qr-form input");

// Seleciona a tag <img> dentro da div #qr-code onde a imagem gerada será renderizada
const qrCodeImg = document.querySelector("#qr-code img");

// ==========================================================================
// Função Principal: Gera o QR Code consumindo a API qrserver.com
// ==========================================================================
function generateQRCode() {
    // Obtém o valor digitado pelo usuário no campo de entrada
    const qrCodeInputValue = qrCodeInput.value;

    // Se o campo estiver vazio (sem texto digitado), interrompe a execução imediatamente
    if (!qrCodeInputValue) return;

    // Altera o texto do botão para dar feedback visual de carregamento ao usuário
    qrCodeBtn.innerText = "Gerando código QR...";

    // Define a URL da API externa montando a query string com tamanho (150x150) e o dado codificado
    qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrCodeInputValue)}`;

    // Escuta o evento de carregamento ("load") da imagem retornada pela API
    qrCodeImg.addEventListener("load", () => {
        // Adiciona a classe 'active' ao contêiner para expandir sua altura e exibir o QR Code
        container.classList.add("active");
        // Atualiza o texto do botão informando que a operação foi concluída com sucesso
        qrCodeBtn.innerText = "Código criado !";
    });
}

// ==========================================================================
// Eventos de Interação do Usuário
// ==========================================================================

// Dispara a geração do QR Code quando o usuário clica no botão "Gerar Qr Code"
qrCodeBtn.addEventListener("click", () => {
    // Invoca a função de geração
    generateQRCode();
});

// Permite gerar o QR Code pressionando a tecla 'Enter' enquanto o foco está no input
qrCodeInput.addEventListener("keydown", (e) => {
    // Verifica se a tecla pressionada foi a tecla 'Enter'
    if (e.code === "Enter") {
        // Invoca a função de geração
        generateQRCode();
    }
});

// Limpa e reseta a área do QR Code caso o usuário apague todo o texto do input
qrCodeInput.addEventListener("keyup", () => {
    // Verifica se o campo ficou vazio após a digitação
    if (!qrCodeInput.value) {
        // Remove a classe 'active' encolhendo o card para o tamanho inicial
        container.classList.remove("active");
        // Restaura o texto original do botão
        qrCodeBtn.innerText = "Gerar Qr Code";
    }
});