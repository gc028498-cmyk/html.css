// ==========================================================================
// Gerador de Senhas Seguras Customizáveis com Vanilla JavaScript
// ==========================================================================

// ==========================================================================
// 1. Seleção de Elementos do DOM
// ==========================================================================

// Botão que dispara a função de criação da senha
const generatePasswordButton = document.querySelector("#generate-password");

// Contêiner onde a senha gerada e o botão de cópia são exibidos
const generatedPasswordElement = document.querySelector("#generated-password");

// Botão/link de texto para abrir ou fechar o painel de opções de senha
const openCloseGeneratorButton = document.querySelector(
  "#open-generate-password"
);

// Contêiner das opções de customização da senha (checkboxes e tamanho)
const generatePasswordContainer = document.querySelector("#generate-options");

// Campo numérico para definir o comprimento da senha (quantidade de caracteres)
const lengthInput = document.querySelector("#length");

// Checkboxes de seleção de tipos de caracteres
const lettersInput = document.querySelector("#letters");
const numbersInput = document.querySelector("#numbers");
const symbolsInput = document.querySelector("#symbols");

// Botão para copiar a senha gerada para a área de transferência
const copyPasswordButton = document.querySelector("#copy-password");

// ==========================================================================
// 2. Funções Geradoras de Caracteres Aleatórios
// ==========================================================================

// Retorna uma letra minúscula aleatória entre 'a' (código 97) e 'z' (código 122)
const getLetterLowerCase = () => {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
};

// Retorna uma letra maiúscula aleatória entre 'A' (código 65) e 'Z' (código 90)
const getLetterUpperCase = () => {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
};

// Retorna um dígito numérico aleatório entre 0 e 9
const getNumber = () => {
  return Math.floor(Math.random() * 10).toString();
};

// Retorna um símbolo/caractere especial aleatório da lista predefinida
const getSymbol = () => {
  const symbols = "(){}[]=<>/,.!@#$%^&*_-+?";
  return symbols[Math.floor(Math.random() * symbols.length)];
};

// ==========================================================================
// 3. Algoritmo Principal de Geração de Senha
// ==========================================================================
const generatePassword = (
  getLetterLowerCase,
  getLetterUpperCase,
  getNumber,
  getSymbol
) => {
  // Inicializa a string que acumulará os caracteres da senha
  let password = "";

  // Lê a quantidade desejada de caracteres informada pelo usuário (padrão: 10)
  const passwordLength = +lengthInput.value || 10;

  // Array que armazenará apenas as funções geradoras selecionadas pelo usuário
  const generators = [];

  // Se o checkbox de letras estiver marcado, adiciona geradores de minúsculas e maiúsculas
  if (lettersInput.checked) {
    generators.push(getLetterLowerCase, getLetterUpperCase);
  }

  // Se o checkbox de números estiver marcado, adiciona o gerador de números
  if (numbersInput.checked) {
    generators.push(getNumber);
  }

  // Se o checkbox de símbolos estiver marcado, adiciona o gerador de caracteres especiais
  if (symbolsInput.checked) {
    generators.push(getSymbol);
  }

  // Caso nenhum tipo de caractere tenha sido selecionado, aborta a execução
  if (generators.length === 0) {
    return;
  }

  // Laço que itera gerando blocos de caracteres até atingir ou ultrapassar o tamanho solicitado
  for (let i = 0; i < passwordLength; i = i + generators.length) {
    // Para cada gerador ativo, sorteia um caractere aleatório da lista de geradores
    generators.forEach(() => {
      const randomValue =
        generators[Math.floor(Math.random() * generators.length)]();

      password += randomValue;
    });
  }

  // Trunca a senha gerada exatamente para o tamanho requisitado pelo usuário
  password = password.slice(0, passwordLength);

  // Exibe o painel de exibição da senha na tela (remove display: none)
  generatedPasswordElement.style.display = "block";
  // Injeta o texto da senha gerada na tag <h4>
  generatedPasswordElement.querySelector("h4").innerText = password;
};

// ==========================================================================
// 4. Registro dos Eventos da Interface
// ==========================================================================

// Evento de clique para gerar a senha customizada
generatePasswordButton.addEventListener("click", (e) => {
  // Previne o envio do formulário
  e.preventDefault();

  // Executa o gerador passando as 4 funções de caracteres
  generatePassword(
    getLetterLowerCase,
    getLetterUpperCase,
    getNumber,
    getSymbol
  );
});

// Evento de alternância (abrir/fechar) do painel retrátil de opções
openCloseGeneratorButton.addEventListener("click", () => {
  // Alterna a classe 'hide' que esconde ou mostra a caixinha de opções
  generatePasswordContainer.classList.toggle("hide");
});

// Evento para copiar a senha para a área de transferência usando a API Clipboard
copyPasswordButton.addEventListener("click", (e) => {
  // Previne qualquer ação padrão do botão
  e.preventDefault();

  // Obtém o texto da senha exibido no H4
  const password = generatedPasswordElement.querySelector("h4").innerText;

  // Escreve na área de transferência do sistema operacional
  navigator.clipboard.writeText(password).then(() => {
    // Altera o rótulo do botão para feedback visual ao usuário
    copyPasswordButton.innerText = "Senha copiada com sucesso!";

    // Restaura o texto original "Copiar" após 1.5 segundos (1500ms)
    setTimeout(() => {
      copyPasswordButton.innerText = "Copiar";
    }, 1500);
  });
});
