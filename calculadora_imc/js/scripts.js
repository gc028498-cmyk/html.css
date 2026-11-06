// ==========================================================================
// Calculadora de IMC (Índice de Massa Corporal) em Vanilla JavaScript
// ==========================================================================

// Dados de referência com os intervalos e classificações oficiais do IMC
const data = [
  {
    // Faixa mínima de IMC
    min: 0,
    // Faixa máxima de IMC
    max: 18.4,
    // Texto descritivo do intervalo
    classification: "Menor que 18,5",
    // Diagnóstico da condição corporal
    info: "Magreza",
    // Grau de obesidade correspondente
    obesity: "0",
  },
  {
    min: 18.5,
    max: 24.9,
    classification: "Entre 18,5 e 24,9",
    info: "Normal",
    obesity: "0",
  },
  {
    min: 25,
    max: 29.9,
    classification: "Entre 25,0 e 29,9",
    info: "Sobrepeso",
    obesity: "I",
  },
  {
    min: 30,
    max: 39.9,
    classification: "Entre 30,0 e 39,9",
    info: "Obesidade",
    obesity: "II",
  },
  {
    min: 40,
    max: 99,
    classification: "Maior que 40,0",
    info: "Obesidade grave",
    obesity: "III",
  },
];

// ==========================================================================
// Seleção de Elementos do DOM
// ==========================================================================

// Contêiner onde a tabela de classificação será injetada
const imcTable = document.querySelector("#imc-table");

// Inputs de entrada para altura e peso
const heightInput = document.querySelector("#height");
const weightInput = document.querySelector("#weight");

// Botões de calcular e limpar
const calcBtn = document.querySelector("#calc-btn");
const clearBtn = document.querySelector("#clear-btn");

// Contêineres de alternância entre a tela de formulário e a tela de resultado
const calcContainer = document.querySelector("#calc-container");
const resultContainer = document.querySelector("#result-container");

// Elementos span onde serão renderizados o valor e o diagnóstico do IMC
const imcNumber = document.querySelector("#imc-number span");
const imcInfo = document.querySelector("#imc-info span");

// Botão para retornar à tela de formulário
const backBtn = document.querySelector("#back-btn");

// ==========================================================================
// Funções da Aplicação
// ==========================================================================

// Cria dinamicamente as linhas da tabela de classificação a partir do array 'data'
function createTable(data) {
  // Itera sobre cada item do array de dados
  data.forEach((item) => {
    // Cria uma nova div que representará a linha de dados
    const div = document.createElement("div");
    // Adiciona a classe de estilização da linha
    div.classList.add("table-data");

    // Cria o parágrafo da coluna de classificação
    const classification = document.createElement("p");
    // Define o texto com o intervalo (ex: "Entre 18,5 e 24,9")
    classification.innerText = item.classification;

    // Cria o parágrafo da coluna de diagnóstico
    const info = document.createElement("p");
    // Define o texto informativo (ex: "Normal")
    info.innerText = item.info;

    // Cria o parágrafo da coluna de grau de obesidade
    const obesity = document.createElement("p");
    // Define o texto com o grau (ex: "0", "I", "II")
    obesity.innerText = item.obesity;

    // Adiciona as três colunas como filhos da linha criada
    div.appendChild(classification);
    div.appendChild(info);
    div.appendChild(obesity);

    // Insere a linha montada dentro da tabela principal no DOM
    imcTable.appendChild(div);
  });
}

// Higieniza a entrada do usuário permitindo apenas dígitos numéricos e vírgula
function validDigits(text) {
  // A expressão regular [^0-9,] substitui qualquer caractere que não seja número de 0 a 9 ou vírgula por vazio
  return text.replace(/[^0-9,]/g, "");
}

// Realiza o cálculo matemático da fórmula: Peso / (Altura * Altura)
function calcImc(height, weight) {
  // Aplica a fórmula matemática e fixa o resultado com uma casa decimal (.toFixed(1))
  const imc = (weight / (height * height)).toFixed(1);
  // Retorna o valor numérico formatado
  return imc;
}

// Reseta os campos de digitação e remove classes de cores aplicadas anteriormente
function cleanInputs() {
  // Limpa o valor digitado no campo de altura
  heightInput.value = "";
  // Limpa o valor digitado no campo de peso
  weightInput.value = "";
  // Reseta as classes de cor do elemento numérico
  imcNumber.className = "";
  // Reseta as classes de cor do elemento descritivo
  imcInfo.className = "";
}

// Alterna a visibilidade entre a tela de formulário e a tela de resultado via classe .hide
function showOrHideResults() {
  // Alterna a classe 'hide' no formulário (oculta se visível, exibe se oculto)
  calcContainer.classList.toggle("hide");
  // Alterna a classe 'hide' na tela de resultado
  resultContainer.classList.toggle("hide");
}

// ==========================================================================
// Inicialização
// ==========================================================================
// Popula a tabela de classificação assim que a página é carregada
createTable(data);

// ==========================================================================
// Eventos da Aplicação
// ==========================================================================

// Adiciona validação em tempo real aos inputs de altura e peso para bloquear letras/símbolos inválidos
[heightInput, weightInput].forEach((el) => {
  // Escuta o evento de digitação
  el.addEventListener("input", (e) => {
    // Filtra apenas dígitos válidos
    const updatedValue = validDigits(e.target.value);
    // Atualiza o valor do input na tela
    e.target.value = updatedValue;
  });
});

// Evento de clique no botão de calcular
calcBtn.addEventListener("click", (e) => {
  // Previne o recarregamento padrão da página pelo submit do formulário
  e.preventDefault();

  // Substitui vírgula por ponto para que o JavaScript reconheça como número float válido e converte com o operador unário '+'
  const weight = +weightInput.value.replace(",", ".");
  const height = +heightInput.value.replace(",", ".");

  // Validação: se algum dos campos for zero, vazio ou NaN, cancela a operação
  if (!weight || !height) return;

  // Executa a função de cálculo do IMC
  const imc = calcImc(height, weight);
  // Variável para armazenar a classificação encontrada
  let info;

  // Percorre a tabela de faixas para identificar em qual categoria o IMC se enquadra
  data.forEach((item) => {
    // Compara se o IMC está dentro do intervalo mínimo e máximo da faixa
    if (imc >= item.min && imc <= item.max) {
      info = item.info;
    }
  });

  // Se por alguma razão não encontrou classificação correspondente, interrompe
  if (!info) return;

  // Atualiza o valor numérico do IMC na tela
  imcNumber.innerText = imc;
  // Atualiza o texto da situação na tela
  imcInfo.innerText = info;

  // Aplica cores temáticas de acordo com a gravidade da situação
  switch (info) {
    case "Magreza":
      imcNumber.classList.add("low");
      imcInfo.classList.add("low");
      break;
    case "Normal":
      imcNumber.classList.add("good");
      imcInfo.classList.add("good");
      break;
    case "Sobrepeso":
      imcNumber.classList.add("low");
      imcInfo.classList.add("low");
      break;
    case "Obesidade":
      imcNumber.classList.add("medium");
      imcInfo.classList.add("medium");
      break;
    case "Obesidade grave":
      imcNumber.classList.add("high");
      imcInfo.classList.add("high");
      break;
  }

  // Alterna a interface exibindo a tela de resultados
  showOrHideResults();
});

// Evento de clique no botão limpar: reseta todos os campos
clearBtn.addEventListener("click", (e) => {
  e.preventDefault();
  cleanInputs();
});

// Evento de clique no botão voltar: limpa os dados e retorna à tela de formulário
backBtn.addEventListener("click", () => {
  cleanInputs();
  showOrHideResults();
});