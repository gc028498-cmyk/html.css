// ==========================================================================
// Gerador Interativo de Tabuada com Vanilla JavaScript e DOMParser
// ==========================================================================

// 1. Seleção dos Elementos do DOM
// Seleciona o formulário de entrada da tabuada
const multiplicationForm = document.querySelector("#multiplication-form");

// Seleciona o campo de entrada do número que será multiplicado (multiplicando)
const numberInput = document.querySelector("#number");

// Seleciona o campo de entrada do limite de multiplicações (multiplicador)
const multiplicationInput = document.querySelector("#multiplicator");

// Seleciona o elemento <span> dentro do título onde o número selecionado será exibido
const multiplicationTitle = document.querySelector("#multiplication-title span");

// Seleciona o contêiner onde as linhas de operações calculadas serão inseridas
const multiplicationTable = document.querySelector(
    "#multiplication-operations"
);

// ==========================================================================
// 2. Função de Geração e Renderização da Tabuada
// ==========================================================================
const createTable = (number, multiplicator) => {
    // Limpa a mensagem padrão ou operações de cálculos anteriores
    multiplicationTable.innerHTML = "";

    // Atualiza o número em destaque no título da tabuada
    multiplicationTitle.textContent = number;

    // Laço for que itera de 1 até o valor máximo estipulado pelo multiplicador
    for (let i = 1; i <= multiplicator; i++) {
        // Calcula o produto aritmético da multiplicação
        const result = number * i;
        
        // Cria a estrutura HTML da linha da operação usando template literals
        const template = `<div class="row">
            <div class="operation">${number} x ${i} =</div>
            <div class="result">${result}</div>
        </div>`;

        // Utiliza a API nativa DOMParser para converter a string HTML em nós DOM reais
        const parser = new DOMParser();
        const htmlTemplate = parser.parseFromString(template, "text/html");

        // Seleciona o elemento .row recém-criado
        const row = htmlTemplate.querySelector(".row");

        // Anexa a linha de operação como filho do contêiner da tabuada
        multiplicationTable.appendChild(row);
    }
};

// ==========================================================================
// 3. Evento de Submissão do Formulário
// ==========================================================================
multiplicationForm.addEventListener("submit", (e) => {
    // Interrompe o recarregamento padrão da página disparado pelo formulário
    e.preventDefault();

    // Converte o valor de texto do campo do número base para tipo numérico inteiro
    const multiplicationNumber = +numberInput.value;

    // Converte o valor de texto do multiplicador para número inteiro
    const multiplicatorNumber = +multiplicationInput.value;

    // Valida se ambos os valores foram preenchidos corretamente (evita NaN ou campos vazios)
    if (!multiplicationNumber || !multiplicatorNumber) return;

    // Executa a função que constrói e exibe a tabuada na interface
    createTable(multiplicationNumber, multiplicatorNumber);
});