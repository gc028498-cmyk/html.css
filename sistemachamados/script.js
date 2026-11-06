// ===== PASSO 1: pegando elementos da página =====
const tabelaChamados = document.getElementById("tabela-chamados");
const form = document.getElementById("form-chamado");
const inputTitulo = document.getElementById("titulo");
const inputDescricao = document.getElementById("descricao");
const inputSolicitante = document.getElementById("solicitante");
const selectPrioridade = document.getElementById("prioridade");
const selectCategoria = document.getElementById("categoria");

// ===== PASSO 2: "banco de dados" =====
let chamados = JSON.parse(localStorage.getItem("chamados")) || [];

// ===== PASSO 3: salvar =====
function salvarChamados() {
  localStorage.setItem("chamados", JSON.stringify(chamados));
}

// ===== PASSO 4: gerar número =====
function gerarNumero() {
  if (chamados.length === 0) {
    return 1;
  }
  const ultimo = chamados[chamados.length - 1];
  return ultimo.numero + 1;
}

// ===== PASSO 5: desenhar a tabela =====
function renderizarChamados() {
  tabelaChamados.innerHTML = "";

  chamados.forEach(function (chamado) {
    const linha = document.createElement("tr");

    linha.innerHTML = `
      <td>${chamado.numero}</td>
      <td>${chamado.titulo}</td>
      <td>${chamado.solicitante}</td>
      <td>${chamado.categoria}</td>
      <td>${chamado.prioridade}</td>
      <td>${chamado.status}</td>
      <td>${chamado.responsavel}</td>
      <td>${chamado.dataAbertura}</td>
    `;

    tabelaChamados.appendChild(linha);
  });
}

// ===== PASSO 6: evento do formulário =====
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const novoChamado = {
    numero: gerarNumero(),
    titulo: inputTitulo.value,
    descricao: inputDescricao.value,
    solicitante: inputSolicitante.value,
    prioridade: selectPrioridade.value,
    categoria: selectCategoria.value,
    status: "Aberto",
    responsavel: "Não atribuído",
    dataAbertura: new Date().toLocaleDateString("pt-BR")
  };

  chamados.push(novoChamado);
  salvarChamados();
  renderizarChamados();
  form.reset();
});

// ===== PASSO 7: ao abrir a página, mostrar o que já existe =====
renderizarChamados();

