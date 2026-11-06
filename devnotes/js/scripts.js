// ==========================================================================
// DevNotes - Gerenciador de Notas com Persistência em LocalStorage e CSV
// ==========================================================================

// ==========================================================================
// 1. Seleção de Elementos do DOM
// ==========================================================================

// Contêiner principal onde os cartões de notas serão injetados dinamicamente
const notesContainer = document.querySelector("#notes-container");

// Campo de texto onde o usuário digita a nova anotação
const noteInput = document.querySelector("#note-content");

// Botão com ícone '+' para adicionar uma nova anotação
const addNoteBtn = document.querySelector(".add-note");

// Campo de texto para filtragem/busca de anotações por palavra-chave
const searchInput = document.querySelector("#search-input");

// Botão para disparar o download das notas em formato de planilha CSV
const exportBtn = document.querySelector("#export-notes");

// ==========================================================================
// 2. Funções de Gerenciamento e Manipulação de Estado
// ==========================================================================

// Renderiza todas as notas salvas no LocalStorage na interface gráfica
function showNotes() {
  // Limpa o contêiner para evitar duplicações na renderização
  cleanNotes();

  // Obtém as notas ordenadas e renderiza cada uma
  getNotes().forEach((note) => {
    // Cria o elemento visual HTML da nota
    const noteElement = createNote(note.id, note.content, note.fixed);
    // Adiciona o elemento visual à grade da página
    notesContainer.appendChild(noteElement);
  });
}

// Recupera a lista de notas do LocalStorage e ordena (notas fixadas aparecem primeiro)
function getNotes() {
  // Lê a string JSON do LocalStorage sob a chave 'notes'; se não existir, usa array vazio "[]"
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");

  // Ordena colocando as notas com fixed === true no topo da lista
  const orderedNotes = notes.sort((a, b) => (a.fixed > b.fixed ? -1 : 1));

  // Retorna o array ordenado
  return orderedNotes;
}

// Remove todos os elementos filhos do contêiner de notas
function cleanNotes() {
  // Limpa o conteúdo interno do nó HTML usando replaceChildren
  notesContainer.replaceChildren([]);
}

// Salva o array de notas atualizado no LocalStorage serializado em JSON
function saveNotes(notes) {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Constrói programaticamente a estrutura HTML e vincula os eventos de uma nota
function createNote(id, content, fixed) {
  // Cria o elemento cartão da nota
  const element = document.createElement("div");
  // Adiciona a classe base de estilo
  element.classList.add("note");

  // Cria a área de texto onde o conteúdo da nota é exibido e pode ser editado
  const textarea = document.createElement("textarea");
  // Preenche com o conteúdo da anotação
  textarea.value = content;
  // Define texto instrutivo quando vazio
  textarea.placeholder = "Adicione algum texto...";
  // Adiciona a textarea dentro do cartão
  element.appendChild(textarea);

  // Se a nota estiver fixada, aplica a classe de destaque visual .fixed
  if (fixed) {
    element.classList.add("fixed");
  }

  // Cria o ícone de alfinete (fixar nota)
  const pinIcon = document.createElement("i");
  pinIcon.classList.add(...["bi", "bi-pin"]);
  element.appendChild(pinIcon);

  // Cria o ícone de 'X' (excluir nota)
  const deleteIcon = document.createElement("i");
  deleteIcon.classList.add(...["bi", "bi-x-lg"]);
  element.appendChild(deleteIcon);

  // Cria o ícone de duplicar nota (ícone de arquivo com '+')
  const duplicateIcon = document.createElement("i");
  duplicateIcon.classList.add(...["bi", "bi-file-earmark-plus"]);
  element.appendChild(duplicateIcon);

  // ========================================================================
  // Eventos Internos do Elemento da Nota
  // ========================================================================

  // Atualiza o conteúdo no LocalStorage conforme o usuário digita na textarea
  element.querySelector("textarea").addEventListener("keyup", () => {
    const noteContent = element.querySelector("textarea").value;
    updateNote(id, noteContent);
  });

  // Exclui a nota ao clicar no ícone de fechar (X)
  element.querySelector(".bi-x-lg").addEventListener("click", () => {
    deleteNote(id, element);
  });

  // Alterna o status de fixação (pin) ao clicar no ícone de alfinete
  element.querySelector(".bi-pin").addEventListener("click", () => {
    toggleFixNote(id);
  });

  // Duplica a nota ao clicar no ícone de clone
  element.querySelector(".bi-file-earmark-plus").addEventListener("click", () => {
    copyNote(id);
  });

  // Retorna o elemento completo com eventos prontos
  return element;
}

// Adiciona uma nova anotação criada a partir do formulário
function addNote() {
  // Valida se o usuário digitou algum texto antes de criar a nota
  if (!noteInput.value.trim()) return;

  // Carrega as notas já existentes
  const notes = getNotes();

  // Cria o objeto modelo da nova nota
  const noteObject = {
    id: generateId(),
    content: noteInput.value,
    fixed: false,
  };

  // Cria o elemento visual HTML
  const noteElement = createNote(noteObject.id, noteObject.content, false);

  // Insere a nova nota no topo ou no contêiner
  notesContainer.appendChild(noteElement);

  // Adiciona a nota ao array de estado
  notes.push(noteObject);

  // Salva no LocalStorage
  saveNotes(notes);

  // Limpa o campo de entrada para nova digitação
  noteInput.value = "";
  noteInput.focus();
}

// Gera um identificador numérico aleatório para a nota
function generateId() {
  return Math.floor(Math.random() * 500000);
}

// Atualiza o texto de uma nota existente no LocalStorage
function updateNote(id, newContent) {
  const notes = getNotes();
  const targetNote = notes.filter((note) => note.id === id)[0];

  if (targetNote) {
    targetNote.content = newContent;
    saveNotes(notes);
  }
}

// Exclui uma nota do LocalStorage e remove seu elemento visual da tela
function deleteNote(id, element) {
  // Filtra removendo a nota cujo ID coincide
  const notes = getNotes().filter((note) => note.id !== id);

  // Atualiza o LocalStorage com o array filtrado
  saveNotes(notes);

  // Remove o nó HTML correspondente da árvore DOM
  notesContainer.removeChild(element);
}

// Inverte o estado de fixado (fixed) de uma nota e reordena a lista na tela
function toggleFixNote(id) {
  const notes = getNotes();
  const targetNote = notes.filter((note) => note.id === id)[0];

  if (targetNote) {
    // Inverte o booleano (true vira false, false vira true)
    targetNote.fixed = !targetNote.fixed;

    // Salva a alteração
    saveNotes(notes);

    // Re-renderiza a lista completa já reorganizada
    showNotes();
  }
}

// Filtra as notas exibidas com base no texto digitado no campo de busca
function searchNotes(search) {
  // Filtra as notas que contêm o termo de pesquisa em seu conteúdo (case-insensitive)
  const searchResults = getNotes().filter((note) =>
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  // Se houver texto na busca, renderiza apenas os resultados encontrados
  if (search !== "") {
    cleanNotes();

    searchResults.forEach((note) => {
      const noteElement = createNote(note.id, note.content, note.fixed);
      notesContainer.appendChild(noteElement);
    });

    return;
  }

  // Se a busca estiver vazia, exibe todas as notas normalmente
  cleanNotes();
  showNotes();
}

// Clona o conteúdo de uma nota existente criando uma nova nota com ID exclusivo
function copyNote(id) {
  const notes = getNotes();
  const targetNote = notes.filter((note) => note.id === id)[0];

  if (!targetNote) return;

  // Monta o novo objeto duplicado
  const noteObject = {
    id: generateId(),
    content: targetNote.content,
    fixed: false,
  };

  // Cria e anexa o elemento no DOM
  const noteElement = createNote(noteObject.id, noteObject.content, false);
  notesContainer.appendChild(noteElement);

  // Salva no array e no LocalStorage
  notes.push(noteObject);
  saveNotes(notes);
}

// Exporta todas as notas salvas no LocalStorage em um arquivo CSV baixável
function exportData() {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");

  // Monta a estrutura de linhas do CSV com cabeçalho e dados escapados
  const csvString = [
    ["ID", "Conteudo", "Fixado?"],
    ...notes.map((note) => [
      note.id,
      `"${note.content.replace(/"/g, '""')}"`,
      note.fixed ? "Sim" : "Nao",
    ]),
  ]
    .map((e) => e.join(","))
    .join("\n");

  // Cria um elemento âncora <a> invisível para disparar o download
  const element = document.createElement("a");

  // Define a URI codificada em UTF-8 com os dados do arquivo
  element.href = "data:text/csv;charset=utf-8," + encodeURI(csvString);

  // Configura para abrir em nova guia se necessário
  element.target = "_blank";

  // Nome do arquivo gerado para download
  element.download = "devnotes_export.csv";

  // Simula o clique do usuário para iniciar o download do arquivo
  element.click();
}

// ==========================================================================
// 3. Registro dos Eventos Globais
// ==========================================================================

// Dispara a adição de nota ao clicar no botão '+'
addNoteBtn.addEventListener("click", () => addNote());

// Realiza a filtragem em tempo real conforme o usuário digita na busca
searchInput.addEventListener("keyup", (e) => {
  const search = e.target.value;
  searchNotes(search);
});

// Permite adicionar nota pressionando a tecla 'Enter' dentro do input de nova nota
noteInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addNote();
  }
});

// Dispara o download do arquivo CSV ao clicar no botão 'Exportar CSV'
exportBtn.addEventListener("click", () => {
  exportData();
});

// ==========================================================================
// 4. Inicialização da Aplicação
// ==========================================================================
// Exibe as notas armazenadas assim que a página é carregada
showNotes();
