// ==========================================================================
// Newsletter & Alternância de Tema (Light / Dark Theme) em JavaScript
// ==========================================================================

// 1. Seleção dos Elementos do DOM
// Seleciona o elemento raiz do documento HTML (tag <html>) onde os atributos CSS globais são aplicados
const root = document.documentElement;

// Seleciona o botão de alternância de tema pelo ID
const btn = document.getElementById("btnTema");

// Seleciona o elemento span do rodapé onde o ano atual será renderizado
const ano = document.getElementById("ano");

// 2. Preenchimento Automático do Ano Atual no Rodapé
// Obtém o ano do sistema com new Date().getFullYear() e injeta como texto
ano.textContent = new Date().getFullYear();

// 3. Gerenciamento do Tema Light / Dark
// Escuta o evento de clique no botão de alternar tema
btn.addEventListener("click", () => {
    // Verifica se o elemento raiz já possui o atributo data-tema="escuro"
    const escuro = root.getAttribute("data-tema") === 'escuro';

    // Se já estiver escuro, remove o atributo para voltar ao tema claro padrão
    if (escuro) {
        root.removeAttribute("data-tema");
    } else {
        // Se estiver claro, adiciona o atributo data-tema="escuro" ativando as variáveis do dark mode
        root.setAttribute("data-tema", "escuro");
    }
});