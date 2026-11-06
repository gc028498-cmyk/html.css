// ==========================================================================
// Gerador de Box Shadow em JavaScript Orientado a Objetos (Classes ES6)
// ==========================================================================

// Definição da classe que gerencia todo o estado e comportamento do gerador de sombras
class BoxShadowGenerator {
  // Construtor: recebe as referências dos elementos HTML (sliders, inputs de texto e áreas de saída)
  constructor(
    horizontal,
    horizontalRef,
    vertical,
    verticalRef,
    blur,
    blurRef,
    spread,
    spreadRef,
    color,
    colorRef,
    opacity,
    opacityRef,
    inset,
    previewBox,
    rule,
    webkitRule,
    mozRule
  ) {
    // Referência ao input range de deslocamento horizontal
    this.horizontal = horizontal;
    // Referência ao input text de deslocamento horizontal
    this.horizontalRef = horizontalRef;
    // Referência ao input range de deslocamento vertical
    this.vertical = vertical;
    // Referência ao input text de deslocamento vertical
    this.verticalRef = verticalRef;
    // Referência ao input range do raio de desfoque (blur)
    this.blur = blur;
    // Referência ao input text do raio de desfoque
    this.blurRef = blurRef;
    // Referência ao input range do espalhamento (spread)
    this.spread = spread;
    // Referência ao input text do espalhamento
    this.spreadRef = spreadRef;
    // Referência ao seletor de cor hexadecimal
    this.color = color;
    // Referência ao input text com o código da cor
    this.colorRef = colorRef;
    // Referência ao input range de opacidade (alpha)
    this.opacity = opacity;
    // Referência ao input text de opacidade
    this.opacityRef = opacityRef;
    // Referência ao checkbox que define se a sombra é interna (inset)
    this.inset = inset;
    // Estado booleano inicial do checkbox inset
    this.insetRef = inset.checked;
    // Referência à caixa de pré-visualização visual (box)
    this.previewBox = previewBox;
    // Referência ao elemento de saída da regra padrão W3C
    this.rule = rule;
    // Referência ao elemento de saída da regra prefixada para WebKit
    this.webkitRule = webkitRule;
    // Referência ao elemento de saída da regra prefixada para Mozilla
    this.mozRule = mozRule;
  }

  // Método de inicialização: sincroniza os valores iniciais dos sliders com os inputs de texto e renderiza a sombra
  initialize() {
    // Sincroniza o valor inicial horizontal
    this.horizontalRef.value = this.horizontal.value;
    // Sincroniza o valor inicial vertical
    this.verticalRef.value = this.vertical.value;
    // Sincroniza o valor inicial do desfoque
    this.blurRef.value = this.blur.value;
    // Sincroniza o valor inicial do espalhamento
    this.spreadRef.value = this.spread.value;
    // Sincroniza o valor inicial da cor hexadecimal
    this.colorRef.value = this.color.value;
    // Sincroniza o valor inicial da opacidade
    this.opacityRef.value = this.opacity.value;

    // Aplica a regra calculada no elemento de preview
    this.applyRule();
    // Exibe o código CSS nos blocos de texto
    this.showRule();
  }

  // Método disparado a cada alteração em qualquer controle da interface
  updateValue(type, value) {
    // Identifica qual propriedade foi alterada e atualiza o campo de referência correspondente
    switch (type) {
      case "horizontal":
        this.horizontalRef.value = value;
        break;
      case "vertical":
        this.verticalRef.value = value;
        break;
      case "spread":
        this.spreadRef.value = value;
        break;
      case "blur":
        this.blurRef.value = value;
        break;
      case "color":
        this.colorRef.value = value;
        break;
      case "opacity":
        this.opacityRef.value = value;
        break;
      case "inset":
        this.insetRef = value;
        break;
    }

    // Recalcula e reaplica a sombra no elemento de preview
    this.applyRule();
    // Atualiza os blocos de texto com as novas regras CSS
    this.showRule();
  }

  // Monta a string da regra CSS box-shadow e a injeta no estilo inline do preview
  applyRule() {
    // Converte a cor hexadecimal para formato RGB numérico (ex: "0, 0, 0")
    const rgbValue = this.hexToRgb(this.colorRef.value);

    // Monta a sintaxe da regra CSS: [inset] [h-offset]px [v-offset]px [blur]px [spread]px rgba(r, g, b, a)
    const shadowRule = `${this.insetRef ? "inset" : ""} ${
      this.horizontalRef.value
    }px ${this.verticalRef.value}px ${this.blurRef.value}px ${
      this.spreadRef.value
    }px rgba(${rgbValue}, ${this.opacityRef.value})`;

    // Aplica a propriedade CSS box-shadow diretamente no estilo do box de preview
    this.previewBox.style.boxShadow = shadowRule;
    // Armazena a regra atual na propriedade da instância para uso posterior
    this.currentRule = shadowRule;
  }

  // Exibe a regra CSS formatada com ponto e vírgula nos elementos da tela
  showRule() {
    // Adiciona o ponto e vírgula final na regra
    const ruleWithSemiColon = `${this.currentRule};`;

    // Atualiza o texto da regra padrão W3C
    this.rule.innerText = ruleWithSemiColon;
    // Atualiza o texto da regra -webkit-
    this.webkitRule.innerText = ruleWithSemiColon;
    // Atualiza o texto da regra -moz-
    this.mozRule.innerText = ruleWithSemiColon;
  }

  // Converte uma cor em formato Hexadecimal (#RRGGBB) para valores RGB separados por vírgula
  hexToRgb(hex) {
    // Converte os pares hexadecimais em inteiros de base 10 usando operação bitwise OR (| 0)
    return `${("0x" + hex[1] + hex[2]) | 0}, ${("0x" + hex[3] + hex[4]) | 0}, ${
      ("0x" + hex[5] + hex[6]) | 0
    }`;
  }
}

// ==========================================================================
// Seleção dos Elementos do DOM
// ==========================================================================

// Slider e campo de referência para o deslocamento horizontal
const horizontal = document.querySelector("#horizontal");
const horizontalRef = document.querySelector("#horizontal-value");

// Slider e campo de referência para o deslocamento vertical
const vertical = document.querySelector("#vertical");
const verticalRef = document.querySelector("#vertical-value");

// Slider e campo de referência para o desfoque (blur)
const blur = document.querySelector("#blur");
const blurRef = document.querySelector("#blur-value");

// Slider e campo de referência para o espalhamento (spread)
const spread = document.querySelector("#spread");
const spreadRef = document.querySelector("#spread-value");

// Caixa de exibição visual da sombra gerada
const previewBox = document.querySelector("#box");

// Input de seleção de cor nativo e campo de referência do código hex
const color = document.querySelector("#color");
const colorRef = document.querySelector("#color-value");

// Slider de opacidade e campo de referência decimal
const opacity = document.querySelector("#opacity");
const opacityRef = document.querySelector("#opacity-value");

// Checkbox para alternar sombra interna
const inset = document.querySelector("#inset");

// Elementos span onde serão impressos os valores das propriedades CSS
const rule = document.querySelector("#rule span");
const webkitRule = document.querySelector("#webkit-rule span");
const mozRule = document.querySelector("#moz-rule span");

// ==========================================================================
// Instanciação e Inicialização da Classe
// ==========================================================================
const boxShadow = new BoxShadowGenerator(
  horizontal,
  horizontalRef,
  vertical,
  verticalRef,
  blur,
  blurRef,
  spread,
  spreadRef,
  color,
  colorRef,
  opacity,
  opacityRef,
  inset,
  previewBox,
  rule,
  webkitRule,
  mozRule
);

// Executa a configuração inicial
boxShadow.initialize();

// ==========================================================================
// Registro de Eventos (Event Listeners de Input em Tempo Real)
// ==========================================================================

// Evento ao arrastar o slider de deslocamento horizontal
horizontal.addEventListener("input", (e) => {
  const value = e.target.value;
  boxShadow.updateValue("horizontal", value);
});

// Evento ao arrastar o slider de deslocamento vertical
vertical.addEventListener("input", (e) => {
  const value = e.target.value;
  boxShadow.updateValue("vertical", value);
});

// Evento ao arrastar o slider de desfoque (blur)
blur.addEventListener("input", (e) => {
  const value = e.target.value;
  boxShadow.updateValue("blur", value);
});

// Evento ao arrastar o slider de espalhamento (spread)
spread.addEventListener("input", (e) => {
  const value = e.target.value;
  boxShadow.updateValue("spread", value);
});

// Evento ao alterar a cor da sombra no seletor
color.addEventListener("input", (e) => {
  const value = e.target.value;
  boxShadow.updateValue("color", value);
});

// Evento ao arrastar o slider de opacidade
opacity.addEventListener("input", (e) => {
  const value = e.target.value;
  boxShadow.updateValue("opacity", value);
});

// Evento ao marcar ou desmarcar o checkbox de sombra interna (inset)
inset.addEventListener("input", (e) => {
  const value = e.target.checked;
  boxShadow.updateValue("inset", value);
});

// ==========================================================================
// Funcionalidade de Cópia para a Área de Transferência (Clipboard API)
// ==========================================================================

// Seleciona o container com o código CSS gerado
const rulesArea = document.querySelector("#rules-area");
// Seleciona o texto explicativo de instrução para o clique
const copyInstructions = document.querySelector("#copy-instructions");

// Adiciona evento de clique no quadro para copiar as regras
rulesArea.addEventListener("click", () => {
  // Limpa quebras de linha em branco extras antes de copiar
  const rules = rulesArea.innerText.replace(/^\s*\n/gm, "");

  // Utiliza a API moderna do navegador navigator.clipboard para gravar o texto
  navigator.clipboard.writeText(rules).then(() => {
    // Dá feedback imediato alterando o texto para sucesso
    copyInstructions.innerText = "Regra copiada com sucesso!";

    // Restaura a mensagem original após 1 segundo (1000ms)
    setTimeout(() => {
      copyInstructions.innerText =
        "Clique no quadro acima para copiar as regras";
    }, 1000);
  });
});
