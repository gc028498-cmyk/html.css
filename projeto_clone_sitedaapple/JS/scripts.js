// ==========================================================================
// Seletor Interativo de Cores do iPhone 13 Pro (Vanilla JavaScript)
// ==========================================================================

// 1. Seleciona todos os botões/amostras de cor (elementos <li> dentro de #image-picker)
const buttons = document.querySelectorAll("#image-picker li");

// Seleciona a imagem principal do produto que terá o atributo 'src' alterado dinamicamente
const image = document.querySelector("#product-image");

// 2. Itera sobre cada botão de cor adicionando o evento de clique
buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        // Passo 1: Remove a classe 'selected' de todos os botões para desmarcá-los
        buttons.forEach((item) => {
            item.classList.remove("selected");
        });

        // Passo 2: Identifica o botão clicado (e.currentTarget) e adiciona a classe 'selected'
        const button = e.currentTarget;
        button.classList.add("selected");

        // Passo 3: Obtém o identificador da cor a partir do atributo 'id' (ex: "green", "silver", "blue")
        const id = button.getAttribute("id");

        // Adiciona a classe 'changing' para aplicar um efeito suave de fade/opacidade reduzida
        image.classList.add("changing");

        // Atualiza o caminho da imagem no atributo 'src' correspondente à cor selecionada
        image.setAttribute("src", `img/iphone_${id}.jpg`);

        // Após 200 milissegundos, remove a classe 'changing' restaurando a opacidade total com transição
        setTimeout(() => {
            image.classList.remove("changing");
        }, 200);
    });
});