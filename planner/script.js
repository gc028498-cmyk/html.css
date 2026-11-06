// ==========================================================
// script.js — Vanilla JS (Sem Frameworks)
// CRUD Firebase RTDB + Lucide Icons + Dark Mode +
// Dashboard Interativo + Chatbot Ollama (gemma4)
// ==========================================================

// Configuração do Firebase Realtime Database
const FIREBASE_BASE_URL = 'https://gerenciador-de-tarefas-3b3e2-default-rtdb.firebaseio.com/';
const TASKS_URL = `${FIREBASE_BASE_URL}/tasks.json`;

// Configurações do Chatbot Ollama (Super-IA)
const DEFAULT_OLLAMA_API_URL = 'http://10.136.43.122:11434/api/chat';
const DEFAULT_OLLAMA_MODEL = 'gemma4';
const OLLAMA_URL_STORAGE_KEY = 'planner_ollama_url';
const OLLAMA_MODEL_STORAGE_KEY = 'planner_ollama_model';
const CHAT_STORAGE_KEY = 'planner_chat_history';
const THEME_STORAGE_KEY = 'planner_theme';

function getOllamaUrl() {
  return localStorage.getItem(OLLAMA_URL_STORAGE_KEY) || DEFAULT_OLLAMA_API_URL;
}

function getOllamaModel() {
  return localStorage.getItem(OLLAMA_MODEL_STORAGE_KEY) || DEFAULT_OLLAMA_MODEL;
}

// ----------------------------------------------------------
// 1. Estado da Aplicação
// ----------------------------------------------------------
let tasks = [];
let filtroAtual = 'all'; // 'all' | 'pendentes' | 'concluidas' | 'alta' | 'media' | 'baixa'
let termoBusca = '';
let ordemAtual = 'date-asc'; // 'date-asc' | 'date-desc' | 'priority' | 'alpha'
let chatHistory = [];

// ----------------------------------------------------------
// 2. Referências do DOM
// ----------------------------------------------------------
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const taskTitleInput = document.getElementById('task-title');
const taskDateInput = document.getElementById('task-date');
const taskPriorityInput = document.getElementById('task-priority');
const taskDescInput = document.getElementById('task-desc');

// Barra de Ferramentas de Tarefas
const taskSearchInput = document.getElementById('task-search-input');
const taskSortSelect = document.getElementById('task-sort-select');
const exportTasksBtn = document.getElementById('export-tasks-btn');

const todayLabel = document.getElementById('today-label');
const calendarGrid = document.getElementById('calendar-grid');
const calendarLabel = document.getElementById('calendar-label');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');
const calendarTodayBtn = document.getElementById('calendar-today-btn');
const dayDetail = document.getElementById('day-detail');

// Elementos de Tema
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeIcon = document.getElementById('theme-icon');

// Elementos do Dashboard
const statTotal = document.getElementById('stat-total');
const statPending = document.getElementById('stat-pending');
const statCompleted = document.getElementById('stat-completed');
const statRate = document.getElementById('stat-rate');
const statProgressBar = document.getElementById('stat-progress-bar');
const activeFilterBadge = document.getElementById('active-filter-badge');

const filterCountAll = document.getElementById('filter-count-all');
const filterCountPending = document.getElementById('filter-count-pending');
const filterCountCompleted = document.getElementById('filter-count-completed');
const filterCountAlta = document.getElementById('filter-count-alta');
const filterCountMedia = document.getElementById('filter-count-media');
const filterCountBaixa = document.getElementById('filter-count-baixa');

// Modais e Toasts
const editTaskModal = document.getElementById('edit-task-modal');
const editTaskForm = document.getElementById('edit-task-form');
const editTaskId = document.getElementById('edit-task-id');
const editTaskTitle = document.getElementById('edit-task-title');
const editTaskDate = document.getElementById('edit-task-date');
const editTaskPriority = document.getElementById('edit-task-priority');
const editTaskDesc = document.getElementById('edit-task-desc');
const editModalClose = document.getElementById('edit-modal-close');
const editModalCancel = document.getElementById('edit-modal-cancel');

const confirmModal = document.getElementById('confirm-modal');
const confirmModalTitle = document.getElementById('confirm-modal-title');
const confirmModalMsg = document.getElementById('confirm-modal-msg');
const confirmModalOk = document.getElementById('confirm-modal-ok');
const confirmModalCancel = document.getElementById('confirm-modal-cancel');
const confirmModalClose = document.getElementById('confirm-modal-close');
const toastContainer = document.getElementById('toast-container');

// Elementos do Chatbot
const chatbotWidget = document.getElementById('chatbot-widget');
const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotForm = document.getElementById('chatbot-form');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotCloseBtn = document.getElementById('chatbot-close-btn');
const chatbotClearBtn = document.getElementById('chatbot-clear-btn');
const chatbotSettingsBtn = document.getElementById('chatbot-settings-btn');
const chatbotSettingsClose = document.getElementById('chatbot-settings-close');
const chatbotSettings = document.getElementById('chatbot-settings');
const ollamaUrlInput = document.getElementById('ollama-url-input');
const ollamaModelInput = document.getElementById('ollama-model-input');
const ollamaSettingsSave = document.getElementById('ollama-settings-save');
const ollamaSettingsReset = document.getElementById('ollama-settings-reset');
const chatbotModelBadge = document.getElementById('chatbot-model-badge');
const chatbotQuickChips = document.getElementById('chatbot-quick-chips');

// Calendário
const NOMES_MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const hoje = new Date();
let mesAtual = hoje.getMonth();   // 0 a 11
let anoAtual = hoje.getFullYear();
let dataSelecionada = null;       // string ISO 'YYYY-MM-DD' ou null

// ----------------------------------------------------------
// Helper: Atualização de Ícones Lucide
// ----------------------------------------------------------
function updateLucideIcons() {
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

// ----------------------------------------------------------
// Helper: Sistema de Notificações Toast & Modais
// ----------------------------------------------------------
function showToast(message, type = 'info', duration = 3500) {
  if (!toastContainer) return;

  const icons = {
    success: 'check-circle',
    error: 'alert-circle',
    warning: 'alert-triangle',
    info: 'info'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <i data-lucide="${icons[type] || 'info'}" class="toast__icon"></i>
    <span class="toast__message">${escapeHtml(message)}</span>
    <button type="button" class="toast__close" aria-label="Fechar notificação">
      <i data-lucide="x" style="width: 14px; height: 14px;"></i>
    </button>
  `;

  const closeBtn = toast.querySelector('.toast__close');
  const removeToast = () => {
    toast.classList.add('toast--closing');
    setTimeout(() => toast.remove(), 200);
  };

  closeBtn?.addEventListener('click', removeToast);
  toastContainer.appendChild(toast);
  updateLucideIcons();

  if (duration > 0) {
    setTimeout(() => {
      if (toast.parentElement) removeToast();
    }, duration);
  }
}

function customConfirm(title, message) {
  return new Promise((resolve) => {
    if (!confirmModal) {
      resolve(confirm(message));
      return;
    }

    if (confirmModalTitle) confirmModalTitle.textContent = title;
    if (confirmModalMsg) confirmModalMsg.textContent = message;

    confirmModal.style.display = 'flex';
    confirmModal.setAttribute('aria-hidden', 'false');

    const handleOk = () => { cleanup(); resolve(true); };
    const handleCancel = () => { cleanup(); resolve(false); };

    function cleanup() {
      confirmModal.style.display = 'none';
      confirmModal.setAttribute('aria-hidden', 'true');
      confirmModalOk?.removeEventListener('click', handleOk);
      confirmModalCancel?.removeEventListener('click', handleCancel);
      confirmModalClose?.removeEventListener('click', handleCancel);
    }

    confirmModalOk?.addEventListener('click', handleOk);
    confirmModalCancel?.addEventListener('click', handleCancel);
    confirmModalClose?.addEventListener('click', handleCancel);
  });
}

// ----------------------------------------------------------
// 3. Módulo de Tema (Dark / Light Mode)
// ----------------------------------------------------------
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    // Preferência do sistema operacional
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);

  if (themeIcon) {
    // Se estiver no tema dark, o ícone mostra o sol para voltar ao light
    // Se estiver no light, mostra a lua para alternar ao dark
    themeIcon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    updateLucideIcons();
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
}

// ----------------------------------------------------------
// 4. Módulo de Dashboard Interativo de Tarefas
// ----------------------------------------------------------
function renderDashboard() {
  const total = tasks.length;
  const concluidas = tasks.filter(t => t.concluida).length;
  const pendentes = total - concluidas;
  const taxa = total > 0 ? Math.round((concluidas / total) * 100) : 0;

  const alta = tasks.filter(t => t.prioridade === 'alta').length;
  const media = tasks.filter(t => t.prioridade === 'media').length;
  const baixa = tasks.filter(t => t.prioridade === 'baixa').length;

  if (statTotal) statTotal.textContent = total;
  if (statPending) statPending.textContent = pendentes;
  if (statCompleted) statCompleted.textContent = concluidas;
  if (statRate) statRate.textContent = `${taxa}%`;
  if (statProgressBar) statProgressBar.style.width = `${taxa}%`;

  if (filterCountAll) filterCountAll.textContent = total;
  if (filterCountPending) filterCountPending.textContent = pendentes;
  if (filterCountCompleted) filterCountCompleted.textContent = concluidas;
  if (filterCountAlta) filterCountAlta.textContent = alta;
  if (filterCountMedia) filterCountMedia.textContent = media;
  if (filterCountBaixa) filterCountBaixa.textContent = baixa;

  // Atualiza botões ativos na barra de filtros
  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filtroAtual);
  });

  // Atualiza badge de filtro ativo no painel de tarefas
  if (activeFilterBadge) {
    if (filtroAtual === 'all') {
      activeFilterBadge.style.display = 'none';
      activeFilterBadge.textContent = '';
    } else {
      activeFilterBadge.style.display = 'inline-flex';
      const labels = {
        pendentes: 'Filtro: Pendentes',
        concluidas: 'Filtro: Concluídas',
        alta: 'Prioridade: Alta',
        media: 'Prioridade: Média',
        baixa: 'Prioridade: Baixa'
      };
      activeFilterBadge.textContent = labels[filtroAtual] || `Filtro: ${filtroAtual}`;
    }
  }
}

// Interatividade dos filtros do Dashboard e Pílulas
function initFilterControls() {
  // Pílulas de filtro
  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      filtroAtual = btn.dataset.filter;
      renderTasks();
      renderDashboard();
    });
  });

  // Cards interativos do Dashboard
  document.querySelectorAll('.stat-card[data-filter]').forEach(card => {
    card.addEventListener('click', () => {
      filtroAtual = card.dataset.filter;
      renderTasks();
      renderDashboard();
    });
  });

  // Clicar no badge de filtro limpa o filtro
  if (activeFilterBadge) {
    activeFilterBadge.addEventListener('click', () => {
      filtroAtual = 'all';
      renderTasks();
      renderDashboard();
    });
    activeFilterBadge.style.cursor = 'pointer';
    activeFilterBadge.title = 'Clique para remover o filtro';
  }
}

// ----------------------------------------------------------
// 5. Renderização da Lista de Tarefas
// ----------------------------------------------------------
function getFilteredTasks() {
  let filtered = tasks;

  // 1. Filtro por status ou prioridade
  if (filtroAtual === 'pendentes') {
    filtered = filtered.filter(t => !t.concluida);
  } else if (filtroAtual === 'concluidas') {
    filtered = filtered.filter(t => t.concluida);
  } else if (['alta', 'media', 'baixa'].includes(filtroAtual)) {
    filtered = filtered.filter(t => t.prioridade === filtroAtual);
  }

  // 2. Filtro por busca textual (no título ou na descrição)
  if (termoBusca) {
    const q = termoBusca.toLowerCase();
    filtered = filtered.filter(t =>
      (t.titulo && t.titulo.toLowerCase().includes(q)) ||
      (t.descricao && t.descricao.toLowerCase().includes(q))
    );
  }

  // 3. Ordenação
  const sorted = [...filtered].sort((a, b) => {
    if (ordemAtual === 'date-asc') {
      if (!a.data) return 1;
      if (!b.data) return -1;
      return a.data.localeCompare(b.data);
    }
    if (ordemAtual === 'date-desc') {
      if (!a.data) return 1;
      if (!b.data) return -1;
      return b.data.localeCompare(a.data);
    }
    if (ordemAtual === 'priority') {
      const pWeights = { alta: 3, media: 2, baixa: 1 };
      const diff = (pWeights[b.prioridade] || 0) - (pWeights[a.prioridade] || 0);
      if (diff !== 0) return diff;
      return (a.data || '').localeCompare(b.data || '');
    }
    if (ordemAtual === 'alpha') {
      return (a.titulo || '').localeCompare(b.titulo || '');
    }
    return 0;
  });

  return sorted;
}

function renderTasks() {
  taskList.innerHTML = '';
  const filtered = getFilteredTasks();
  const hojeIso = paraISO(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

  if (filtered.length === 0) {
    const mensagemVazia = tasks.length === 0
      ? 'Nenhuma tarefa registrada ainda.'
      : termoBusca
        ? `Nenhuma tarefa encontrada para "${escapeHtml(termoBusca)}".`
        : 'Nenhuma tarefa corresponde ao filtro selecionado.';
    taskList.innerHTML = `<li class="task-list__empty">${mensagemVazia}</li>`;
    return;
  }

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.concluida ? ' task-item--done' : '');
    li.dataset.id = task.id;

    const isOverdue = !task.concluida && task.data && task.data < hojeIso;
    const hasDesc = Boolean(task.descricao && task.descricao.trim());

    li.innerHTML = `
      <input type="checkbox" class="task-item__checkbox" ${task.concluida ? 'checked' : ''} aria-label="Marcar tarefa como concluída">
      <div class="task-item__body">
        <div class="task-item__title">${escapeHtml(task.titulo)}</div>
        ${hasDesc ? `<div class="task-item__desc collapsed" id="desc-${task.id}">${escapeHtml(task.descricao)}</div>` : ''}
        <div class="task-item__meta">
          <span>${formatDate(task.data)}</span>
          <span class="task-item__priority task-item__priority--${task.prioridade}">${task.prioridade}</span>
          ${isOverdue ? `<span class="task-item__badge--overdue"><i data-lucide="alert-circle" style="width: 11px; height: 11px;"></i> Atrasada</span>` : ''}
          ${hasDesc ? `
            <button type="button" class="task-item__desc-toggle" data-target="desc-${task.id}" title="Exibir/ocultar detalhes">
              <span>Detalhes</span>
              <i data-lucide="chevron-down"></i>
            </button>
          ` : ''}
          <div class="task-item__actions">
            <button type="button" class="task-item__edit" aria-label="Editar tarefa" title="Editar tarefa">
              <i data-lucide="edit-3"></i>
            </button>
            <button type="button" class="task-item__delete" aria-label="Excluir tarefa" title="Excluir tarefa">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateLucideIcons();
}

function formatDate(isoDate) {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ----------------------------------------------------------
// 6. Calendário
// ----------------------------------------------------------
function paraISO(ano, mesIndex, dia) {
  const mm = String(mesIndex + 1).padStart(2, '0');
  const dd = String(dia).padStart(2, '0');
  return `${ano}-${mm}-${dd}`;
}

function renderCalendar() {
  if (!calendarLabel || !calendarGrid) return;

  calendarLabel.textContent = `${NOMES_MESES[mesAtual]} ${anoAtual}`;
  calendarGrid.innerHTML = '';

  const primeiroDiaDaSemana = new Date(anoAtual, mesAtual, 1).getDay(); // 0 (dom) a 6 (sáb)
  const diasNoMes = new Date(anoAtual, mesAtual + 1, 0).getDate();

  const isoHoje = paraISO(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

  // Células vazias antes do dia 1
  for (let i = 0; i < primeiroDiaDaSemana; i++) {
    const vazio = document.createElement('div');
    vazio.className = 'calendar-day calendar-day--muted';
    calendarGrid.appendChild(vazio);
  }

  for (let dia = 1; dia <= diasNoMes; dia++) {
    const isoDia = paraISO(anoAtual, mesAtual, dia);
    const temTarefa = tasks.some(t => t.data === isoDia);

    const celula = document.createElement('div');
    celula.className = 'calendar-day';
    celula.textContent = dia;
    celula.dataset.date = isoDia;

    if (isoDia === isoHoje) celula.classList.add('calendar-day--today');
    if (temTarefa) celula.classList.add('calendar-day--has-task');
    if (isoDia === dataSelecionada) celula.classList.add('calendar-day--selected');

    calendarGrid.appendChild(celula);
  }
}

if (calendarGrid) {
  calendarGrid.addEventListener('click', (e) => {
    const celula = e.target.closest('.calendar-day:not(.calendar-day--muted)');
    if (!celula) return;

    dataSelecionada = celula.dataset.date;
    renderCalendar();
    renderDayDetail();
  });
}

function renderDayDetail() {
  if (!dayDetail) return;

  if (!dataSelecionada) {
    dayDetail.innerHTML = '<p class="calendar-panel__hint">Selecione um dia para ver as tarefas.</p>';
    return;
  }

  const tarefasDoDia = tasks.filter(t => t.data === dataSelecionada);

  if (tarefasDoDia.length === 0) {
    dayDetail.innerHTML = `<p class="calendar-panel__hint">Nenhuma tarefa em ${formatDate(dataSelecionada)}.</p>`;
    return;
  }

  dayDetail.innerHTML = tarefasDoDia
    .map(t => `
      <div class="calendar-day-task-item ${t.concluida ? 'done' : ''}" data-id="${t.id}">
        <input type="checkbox" class="task-item__checkbox" ${t.concluida ? 'checked' : ''} aria-label="Marcar tarefa como concluída">
        <span class="calendar-day-task-title">${escapeHtml(t.titulo)}</span>
        <span class="task-item__priority task-item__priority--${t.prioridade}" style="margin-left: auto;">${t.prioridade}</span>
      </div>
    `)
    .join('');

  dayDetail.querySelectorAll('.task-item__checkbox').forEach(chk => {
    chk.addEventListener('change', (e) => {
      const item = e.target.closest('.calendar-day-task-item');
      if (item) {
        toggleTask(item.dataset.id);
      }
    });
  });
}

if (prevMonthBtn) {
  prevMonthBtn.addEventListener('click', () => {
    mesAtual--;
    if (mesAtual < 0) { mesAtual = 11; anoAtual--; }
    renderCalendar();
  });
}

if (nextMonthBtn) {
  nextMonthBtn.addEventListener('click', () => {
    mesAtual++;
    if (mesAtual > 11) { mesAtual = 0; anoAtual++; }
    renderCalendar();
  });
}

if (calendarTodayBtn) {
  calendarTodayBtn.addEventListener('click', () => {
    mesAtual = hoje.getMonth();
    anoAtual = hoje.getFullYear();
    dataSelecionada = paraISO(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    renderCalendar();
    renderDayDetail();
    showToast('Visualizando o dia de hoje no calendário', 'info', 2000);
  });
}

// ----------------------------------------------------------
// 7. Integração Firebase: Buscar, Criar, Toggle e Excluir
// ----------------------------------------------------------
async function loadTasks() {
  try {
    const response = await fetch(TASKS_URL);
    if (!response.ok) throw new Error('Falha ao buscar tarefas');

    const data = await response.json();

    tasks = data
      ? Object.entries(data).map(([id, campos]) => ({ id, ...campos }))
      : [];

    renderTasks();
    renderDashboard();
    renderCalendar();
    renderDayDetail();
  } catch (err) {
    console.error(err);
    if (taskList) {
      taskList.innerHTML = '<li class="task-list__empty">Não foi possível conectar ao Firebase. Confira a URL no topo do script.js.</li>';
    }
  }
}

async function addTaskDirectly(camposNovaTarefa) {
  try {
    const response = await fetch(TASKS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(camposNovaTarefa)
    });

    if (!response.ok) throw new Error('Falha ao criar tarefa no Firebase');

    const { name: novoId } = await response.json();
    const taskObj = { id: novoId, ...camposNovaTarefa };
    tasks.push(taskObj);

    renderTasks();
    renderDashboard();
    renderCalendar();
    renderDayDetail();
    showToast(`Tarefa "${taskObj.titulo}" adicionada com sucesso!`, 'success');
    return taskObj;
  } catch (err) {
    console.warn('Salvando tarefa localmente (fallback):', err);
    const localId = 'local_' + Date.now();
    const taskObj = { id: localId, ...camposNovaTarefa };
    tasks.push(taskObj);

    renderTasks();
    renderDashboard();
    renderCalendar();
    renderDayDetail();
    showToast(`Tarefa salva localmente!`, 'info');
    return taskObj;
  }
}

if (taskForm) {
  taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const camposNovaTarefa = {
      titulo: taskTitleInput.value.trim(),
      data: taskDateInput.value,
      prioridade: taskPriorityInput.value,
      descricao: taskDescInput.value.trim(),
      concluida: false
    };

    await addTaskDirectly(camposNovaTarefa);
    taskForm.reset();
  });
}

// Interatividade da Lista de Tarefas (Concluir, Exibir Detalhes, Editar, Excluir)
if (taskList) {
  taskList.addEventListener('click', (e) => {
    const li = e.target.closest('.task-item');
    if (!li) return;

    const id = li.dataset.id;

    // 1. Toggle de Conclusão (Checkbox)
    if (e.target.classList.contains('task-item__checkbox')) {
      toggleTask(id);
      return;
    }

    // 2. Acordeão: Alternar visualização da descrição
    const descToggle = e.target.closest('.task-item__desc-toggle');
    if (descToggle) {
      const targetId = descToggle.dataset.target;
      const descEl = document.getElementById(targetId);
      if (descEl) {
        const isCollapsed = descEl.classList.toggle('collapsed');
        descToggle.classList.toggle('open', !isCollapsed);
      }
      return;
    }

    // 3. Botão Editar Tarefa
    const editBtn = e.target.closest('.task-item__edit');
    if (editBtn) {
      openEditModal(id);
      return;
    }

    // 4. Botão Excluir Tarefa
    const deleteBtn = e.target.closest('.task-item__delete');
    if (deleteBtn) {
      deleteTask(id);
      return;
    }
  });
}

async function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const novoValor = !task.concluida;

  try {
    if (!id.startsWith('local_')) {
      const response = await fetch(`${FIREBASE_BASE_URL}/tasks/${id}.json`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concluida: novoValor })
      });

      if (!response.ok) throw new Error('Falha ao atualizar tarefa');
    }

    task.concluida = novoValor;
    renderTasks();
    renderDashboard();
    renderDayDetail();
    showToast(novoValor ? 'Tarefa concluída! Parabéns!' : 'Tarefa reaberta como pendente', 'info', 2000);
  } catch (err) {
    console.error(err);
    task.concluida = novoValor;
    renderTasks();
    renderDashboard();
    renderDayDetail();
    showToast('Atualizado localmente (modo offline)', 'warning');
  }
}

async function deleteTask(id) {
  const task = tasks.find(t => t.id === id);
  const taskTitle = task ? `"${task.titulo}"` : 'esta tarefa';

  const confirmou = await customConfirm('Excluir Tarefa', `Tem certeza de que deseja excluir a tarefa ${taskTitle}?`);
  if (!confirmou) return;

  try {
    if (!id.startsWith('local_')) {
      const response = await fetch(`${FIREBASE_BASE_URL}/tasks/${id}.json`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Falha ao excluir tarefa');
    }

    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
    renderDashboard();
    renderCalendar();
    renderDayDetail();
    showToast('Tarefa excluída!', 'info');
  } catch (err) {
    console.error(err);
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
    renderDashboard();
    renderCalendar();
    renderDayDetail();
    showToast('Tarefa removida localmente', 'warning');
  }
}

// ----------------------------------------------------------
// Módulo de Edição de Tarefas (Modal)
// ----------------------------------------------------------
function openEditModal(id) {
  const task = tasks.find(t => t.id === id);
  if (!task || !editTaskModal) return;

  if (editTaskId) editTaskId.value = task.id;
  if (editTaskTitle) editTaskTitle.value = task.titulo || '';
  if (editTaskDate) editTaskDate.value = task.data || '';
  if (editTaskPriority) editTaskPriority.value = task.prioridade || 'media';
  if (editTaskDesc) editTaskDesc.value = task.descricao || '';

  editTaskModal.style.display = 'flex';
  editTaskModal.setAttribute('aria-hidden', 'false');
  editTaskTitle?.focus();
}

function closeEditModal() {
  if (!editTaskModal) return;
  editTaskModal.style.display = 'none';
  editTaskModal.setAttribute('aria-hidden', 'true');
}

function initEditTaskModal() {
  if (editModalClose) editModalClose.addEventListener('click', closeEditModal);
  if (editModalCancel) editModalCancel.addEventListener('click', closeEditModal);

  // Fecha clicando fora da janela do modal
  if (editTaskModal) {
    editTaskModal.addEventListener('click', (e) => {
      if (e.target === editTaskModal) closeEditModal();
    });
  }

  if (editTaskForm) {
    editTaskForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = editTaskId?.value;
      const task = tasks.find(t => t.id === id);
      if (!task) return;

      const camposAtualizados = {
        titulo: editTaskTitle?.value.trim() || task.titulo,
        data: editTaskDate?.value || task.data,
        prioridade: editTaskPriority?.value || task.prioridade,
        descricao: editTaskDesc?.value.trim() || ''
      };

      try {
        if (!id.startsWith('local_')) {
          const response = await fetch(`${FIREBASE_BASE_URL}/tasks/${id}.json`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(camposAtualizados)
          });
          if (!response.ok) throw new Error('Falha ao atualizar no Firebase');
        }

        Object.assign(task, camposAtualizados);
        closeEditModal();
        renderTasks();
        renderDashboard();
        renderCalendar();
        renderDayDetail();
        showToast('Tarefa atualizada com sucesso!', 'success');
      } catch (err) {
        console.error(err);
        Object.assign(task, camposAtualizados);
        closeEditModal();
        renderTasks();
        renderDashboard();
        renderCalendar();
        renderDayDetail();
        showToast('Atualizado localmente (modo offline)', 'warning');
      }
    });
  }
}

// ----------------------------------------------------------
// Módulo da Barra de Ferramentas (Busca, Ordenação e Backup)
// ----------------------------------------------------------
function initTasksToolbar() {
  if (taskSearchInput) {
    taskSearchInput.addEventListener('input', (e) => {
      termoBusca = e.target.value.trim();
      renderTasks();
    });
  }

  if (taskSortSelect) {
    taskSortSelect.addEventListener('change', (e) => {
      ordemAtual = e.target.value;
      renderTasks();
    });
  }

  if (exportTasksBtn) {
    exportTasksBtn.addEventListener('click', exportTasksJSON);
  }
}

function exportTasksJSON() {
  if (tasks.length === 0) {
    showToast('Nenhuma tarefa para exportar!', 'warning');
    return;
  }

  const hojeIso = paraISO(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(tasks, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `tarefas-backup-${hojeIso}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();

  showToast(`${tasks.length} tarefas exportadas com sucesso!`, 'success');
}

// ----------------------------------------------------------
// 8. Módulo Chatbot Super-IA (Context-Aware & Ações Diretas)
// ----------------------------------------------------------
function initChatbot() {
  loadChatHistory();
  renderChatMessages();
  initChatbotSettings();
  initQuickActionChips();

  if (chatbotToggleBtn) {
    chatbotToggleBtn.addEventListener('click', () => toggleChat());
  }

  if (chatbotCloseBtn) {
    chatbotCloseBtn.addEventListener('click', () => toggleChat(false));
  }

  if (chatbotClearBtn) {
    chatbotClearBtn.addEventListener('click', clearChatHistory);
  }

  if (chatbotForm) {
    chatbotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleChatSubmit();
    });
  }

  // Atualiza badge com o modelo atual
  if (chatbotModelBadge) {
    chatbotModelBadge.textContent = getOllamaModel();
  }
}

function initChatbotSettings() {
  if (chatbotSettingsBtn && chatbotSettings) {
    chatbotSettingsBtn.addEventListener('click', () => {
      const isVisible = chatbotSettings.style.display !== 'none';
      if (!isVisible) {
        if (ollamaUrlInput) ollamaUrlInput.value = getOllamaUrl();
        if (ollamaModelInput) ollamaModelInput.value = getOllamaModel();
        chatbotSettings.style.display = 'flex';
        updateLucideIcons();
      } else {
        chatbotSettings.style.display = 'none';
      }
    });
  }

  if (chatbotSettingsClose && chatbotSettings) {
    chatbotSettingsClose.addEventListener('click', () => {
      chatbotSettings.style.display = 'none';
    });
  }

  if (ollamaSettingsSave) {
    ollamaSettingsSave.addEventListener('click', () => {
      const novaUrl = ollamaUrlInput?.value.trim() || DEFAULT_OLLAMA_API_URL;
      const novoModelo = ollamaModelInput?.value.trim() || DEFAULT_OLLAMA_MODEL;

      localStorage.setItem(OLLAMA_URL_STORAGE_KEY, novaUrl);
      localStorage.setItem(OLLAMA_MODEL_STORAGE_KEY, novoModelo);

      if (chatbotModelBadge) chatbotModelBadge.textContent = novoModelo;
      if (chatbotSettings) chatbotSettings.style.display = 'none';

      // Mensagem visual no chat
      chatHistory.push({
        role: 'assistant',
        content: `⚙️ **Configurações atualizadas com sucesso!**\n- API: \`${novaUrl}\`\n- Modelo: \`${novoModelo}\``,
        timestamp: Date.now()
      });
      saveChatHistory();
      renderChatMessages();
    });
  }

  if (ollamaSettingsReset) {
    ollamaSettingsReset.addEventListener('click', () => {
      localStorage.removeItem(OLLAMA_URL_STORAGE_KEY);
      localStorage.removeItem(OLLAMA_MODEL_STORAGE_KEY);

      if (ollamaUrlInput) ollamaUrlInput.value = DEFAULT_OLLAMA_API_URL;
      if (ollamaModelInput) ollamaModelInput.value = DEFAULT_OLLAMA_MODEL;
      if (chatbotModelBadge) chatbotModelBadge.textContent = DEFAULT_OLLAMA_MODEL;

      showToast('Configurações do Ollama restauradas para o padrão!', 'info');
    });
  }
}

function initQuickActionChips() {
  if (!chatbotQuickChips) return;

  chatbotQuickChips.querySelectorAll('.quick-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const prompt = btn.dataset.prompt;
      if (!prompt) return;

      if (prompt.endsWith(' ')) {
        // Apenas preenche e foca no input para o usuário completar
        if (chatbotInput) {
          chatbotInput.value = prompt;
          chatbotInput.focus();
        }
      } else {
        // Envia a pergunta imediatamente
        if (chatbotInput) {
          chatbotInput.value = prompt;
          handleChatSubmit();
        }
      }
    });
  });
}

function loadChatHistory() {
  try {
    const saved = localStorage.getItem(CHAT_STORAGE_KEY);
    if (saved) {
      chatHistory = JSON.parse(saved);
    } else {
      // Mensagem inicial de acolhimento do assistente
      chatHistory = [
        {
          role: 'assistant',
          content: `Olá! Sou a **Super-IA** integrada ao seu Livro de Tarefas, operando com o modelo local \`${getOllamaModel()}\`.\n\nAgora estou conectada ao seu Planner em tempo real:\n- Sei todas as suas tarefas de hoje e pendências.\n- Posso planejar e priorizar sua rotina.\n- Posso **criar ou concluir tarefas** diretamente se você me pedir em linguagem natural (ex: *"Crie uma tarefa para pagar a conta amanhã"*).\n\nComo posso te ajudar hoje?`,
          timestamp: Date.now()
        }
      ];
      saveChatHistory();
    }
  } catch (e) {
    console.error('Erro ao ler histórico do chat:', e);
    chatHistory = [];
  }
}

function saveChatHistory() {
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatHistory));
  } catch (e) {
    console.error('Erro ao salvar histórico do chat:', e);
  }
}

function toggleChat(forceOpen) {
  if (!chatbotWindow) return;
  const shouldOpen = forceOpen !== undefined ? forceOpen : !chatbotWindow.classList.contains('open');

  chatbotWindow.classList.toggle('open', shouldOpen);
  chatbotWindow.setAttribute('aria-hidden', !shouldOpen);

  if (shouldOpen) {
    chatbotInput?.focus();
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }
}

// Formatador de Markdown seguro para respostas do assistente
function formatAssistantMessage(rawText) {
  if (!rawText) return '';
  // 1. Escapar HTML para segurança XSS
  let safe = escapeHtml(rawText);

  // 2. Negrito: **texto**
  safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // 3. Itálico: *texto* (não duplo)
  safe = safe.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');

  // 4. Código inline: `codigo`
  safe = safe.replace(/`([^`]+)`/g, '<code>$1</code>');

  // 5. Linhas de lista: marcadores com - ou •
  const lines = safe.split('\n');
  let inList = false;
  const processed = [];

  for (let line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      if (!inList) {
        processed.push('<ul>');
        inList = true;
      }
      processed.push(`<li>${trimmed.substring(2)}</li>`);
    } else {
      if (inList) {
        processed.push('</ul>');
        inList = false;
      }
      processed.push(line);
    }
  }
  if (inList) processed.push('</ul>');

  let result = processed.join('\n');
  // Converter quebras de linha em <br> preservando tags <ul>
  result = result.replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
  result = result.replace(/<br>\s*<ul>/g, '<ul>').replace(/<\/ul>\s*<br>/g, '</ul>');

  return result;
}

function renderChatMessages() {
  if (!chatbotMessages) return;
  chatbotMessages.innerHTML = '';

  chatHistory.forEach(msg => {
    const msgEl = document.createElement('div');
    msgEl.className = `chat-msg ${msg.role === 'user' ? 'chat-msg--user' : 'chat-msg--bot'}`;

    if (msg.role === 'user') {
      msgEl.textContent = msg.content;
    } else {
      msgEl.innerHTML = formatAssistantMessage(msg.content);

      // Se houver ação de tarefa executada, anexa o card de confirmação
      if (msg.actionResult) {
        const { type, task } = msg.actionResult;
        if (task) {
          const cardEl = document.createElement('div');
          cardEl.className = 'chat-task-card';

          if (type === 'created') {
            cardEl.innerHTML = `
              <div class="chat-task-card__title">
                <i data-lucide="check-circle" style="width: 14px; height: 14px;"></i>
                <span>Tarefa adicionada ao Planner:</span>
              </div>
              <div style="font-weight: 500; font-size: 0.95rem;">${escapeHtml(task.titulo)}</div>
              <div class="chat-task-card__meta">
                <span><i data-lucide="calendar" style="width: 12px; height: 12px; vertical-align: middle;"></i> ${formatDate(task.data)}</span>
                <span class="chat-task-card__badge chat-task-card__badge--${task.prioridade}">${task.prioridade}</span>
                ${task.descricao ? `<span>• ${escapeHtml(task.descricao)}</span>` : ''}
              </div>
            `;
          } else if (type === 'completed') {
            cardEl.innerHTML = `
              <div class="chat-task-card__title">
                <i data-lucide="check-check" style="width: 14px; height: 14px;"></i>
                <span>Tarefa marcada como concluída:</span>
              </div>
              <div style="font-weight: 500; font-size: 0.95rem; text-decoration: line-through;">${escapeHtml(task.titulo)}</div>
            `;
          }

          msgEl.appendChild(cardEl);
        }
      }
    }

    chatbotMessages.appendChild(msgEl);
  });

  updateLucideIcons();
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// Constrói o contexto em tempo real de tarefas para a Super-IA
function buildAIContextPrompt() {
  const diasSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  const hojeIso = paraISO(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const diaSemana = diasSemana[hoje.getDay()];

  const total = tasks.length;
  const concluidas = tasks.filter(t => t.concluida).length;
  const pendentes = total - concluidas;

  const tasksSummary = tasks.length === 0
    ? 'Nenhuma tarefa cadastrada no momento.'
    : tasks.map(t => {
        const atrasada = (!t.concluida && t.data && t.data < hojeIso) ? ' [ATRASADA]' : '';
        const status = t.concluida ? 'Concluída' : `Pendente${atrasada}`;
        const desc = t.descricao ? ` | Detalhes: "${t.descricao}"` : '';
        return `- [ID: ${t.id}] "${t.titulo}" | Data: ${t.data} (${formatDate(t.data)}) | Prioridade: ${t.prioridade.toUpperCase()} | Status: ${status}${desc}`;
      }).join('\n');

  return {
    role: 'system',
    content: `Você é a Super-IA do aplicativo Livro de Tarefas, um copiloto pessoal de produtividade inteligente integrado diretamente ao planner do usuário.
Você tem acesso completo em tempo real às tarefas e à data atual.

=== DADOS ATUAIS DO SISTEMA ===
Hoje é: ${diaSemana}, ${formatDate(hojeIso)} (Data ISO: ${hojeIso}).
Métricas atuais: ${total} tarefas no total (${pendentes} pendentes, ${concluidas} concluídas).

=== LISTA DE TAREFAS CADASTRADAS NO PLANNER ===
${tasksSummary}

=== SUAS CAPACIDADES E INSTRUÇÕES ===
1. Responda dúvidas sobre a rotina, resuma o dia, analise prioridades e recomende planos de ação práticos para o usuário.
2. Seja sempre direto, acolhedor e motivador em português. Use formatação limpa com marcadores e negrito quando listar tarefas.
3. Se o usuário pedir para CRIAR, AGENDAR ou ADICIONAR uma tarefa (ou se você sugerir uma tarefa e o usuário concordar), você DEVE incluir no final da sua resposta exatamente um bloco de ação estruturado com o formato:
\`\`\`action:create_task
{"titulo": "Título conciso da tarefa", "data": "YYYY-MM-DD", "prioridade": "baixa"|"media"|"alta", "descricao": "Detalhes opcionais"}
\`\`\`
Regras para criação de tarefa:
- Use a data ISO "YYYY-MM-DD". Se o usuário falar "hoje", use "${hojeIso}". Se falar "amanhã", calcule o dia seguinte a "${hojeIso}". Se não especificar a data, use "${hojeIso}".
- A prioridade DEVE ser estritamente "baixa", "media" ou "alta".
- Apenas gere o bloco \`\`\`action:create_task quando o usuário solicitar ou autorizar a criação da tarefa.

4. Se o usuário pedir para CONCLUIR ou MARCAR COMO FEITA uma tarefa existente, identifique o ID da tarefa correspondente na lista e inclua no final:
\`\`\`action:complete_task
{"id": "id_da_tarefa_aqui"}
\`\`\`

5. Além do gerenciamento de tarefas, você pode responder a perguntas gerais, fazer traduções e dar dicas de organização pessoal.`
  };
}

// Processa e executa ações de criação ou conclusão de tarefas emitidas pela IA
async function executeAIActions(rawContent) {
  let displayContent = rawContent;
  let actionResult = null;
  const hojeIso = paraISO(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

  // 1. Ação: create_task
  const createTaskRegex = /```action:create_task\s*(\{[\s\S]*?\})\s*```/i;
  const createMatch = rawContent.match(createTaskRegex);

  if (createMatch) {
    try {
      const taskData = JSON.parse(createMatch[1]);
      if (taskData.titulo) {
        const novaTarefa = {
          titulo: String(taskData.titulo).trim(),
          data: (taskData.data && /^\d{4}-\d{2}-\d{2}$/.test(taskData.data)) ? taskData.data : hojeIso,
          prioridade: ['alta', 'media', 'baixa'].includes(taskData.prioridade?.toLowerCase()) ? taskData.prioridade.toLowerCase() : 'media',
          descricao: taskData.descricao ? String(taskData.descricao).trim() : '',
          concluida: false
        };

        const createdTask = await addTaskDirectly(novaTarefa);
        actionResult = {
          type: 'created',
          task: createdTask
        };
      }
    } catch (e) {
      console.warn('Erro ao processar ação de criação da IA:', e);
    }
    displayContent = displayContent.replace(createTaskRegex, '').trim();
  }

  // 2. Ação: complete_task
  const completeTaskRegex = /```action:complete_task\s*(\{[\s\S]*?\})\s*```/i;
  const completeMatch = displayContent.match(completeTaskRegex);

  if (completeMatch) {
    try {
      const taskData = JSON.parse(completeMatch[1]);
      if (taskData.id) {
        const found = tasks.find(t => t.id === taskData.id);
        if (found && !found.concluida) {
          await toggleTask(found.id);
          actionResult = {
            type: 'completed',
            task: found
          };
        }
      }
    } catch (e) {
      console.warn('Erro ao processar ação de conclusão da IA:', e);
    }
    displayContent = displayContent.replace(completeTaskRegex, '').trim();
  }

  return { displayContent, actionResult };
}

async function handleChatSubmit() {
  const query = chatbotInput.value.trim();
  if (!query) return;

  // 1. Adiciona a mensagem do usuário no histórico local
  const userMsg = {
    role: 'user',
    content: query,
    timestamp: Date.now()
  };
  chatHistory.push(userMsg);
  saveChatHistory();
  renderChatMessages();

  chatbotInput.value = '';

  // 2. Indicador visual de digitação ("digitando...")
  const typingIndicator = document.createElement('div');
  typingIndicator.className = 'chat-typing';
  typingIndicator.id = 'chat-typing';
  typingIndicator.innerHTML = `
    <span class="chat-typing-dot"></span>
    <span class="chat-typing-dot"></span>
    <span class="chat-typing-dot"></span>
  `;
  chatbotMessages.appendChild(typingIndicator);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

  // 3. Monta o contexto em tempo real com as tarefas do Planner
  const systemPrompt = buildAIContextPrompt();

  const messagesPayload = [
    systemPrompt,
    ...chatHistory.slice(-10).map(m => ({ role: m.role, content: m.content }))
  ];

  const targetUrl = getOllamaUrl();
  const targetModel = getOllamaModel();

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: targetModel,
        messages: messagesPayload,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`Erro na resposta do servidor Ollama (${response.status} ${response.statusText})`);
    }

    const data = await response.json();
    const assistantReply = data?.message?.content || 'Não foi possível obter uma resposta do modelo.';

    // Remove o indicador de digitação
    document.getElementById('chat-typing')?.remove();

    // 4. Processa eventuais ações da IA (criação / conclusão de tarefa)
    const { displayContent, actionResult } = await executeAIActions(assistantReply);

    // 5. Adiciona a resposta do assistente ao histórico
    chatHistory.push({
      role: 'assistant',
      content: displayContent,
      actionResult: actionResult,
      timestamp: Date.now()
    });
    saveChatHistory();
    renderChatMessages();

  } catch (error) {
    console.error('Erro ao conectar ao Ollama:', error);
    document.getElementById('chat-typing')?.remove();

    const errorMsg = {
      role: 'assistant',
      content: `⚠️ **Não foi possível se comunicar com o Ollama.**\n\n- Endpoint configurado: \`${targetUrl}\`\n- Modelo: \`${targetModel}\`\n\n**O que verificar:**\n1. O serviço Ollama está rodando na máquina ou container?\n2. O Ollama está aceitando conexões de outras origens (variável \`OLLAMA_ORIGINS="*" \`)?\n3. O modelo \`${targetModel}\` foi baixado (\`ollama pull ${targetModel}\`)?\n\n*Dica: Você pode alterar a URL da API ou o Modelo a qualquer momento clicando no ícone de engrenagem ⚙️ no topo deste chat.*`,
      timestamp: Date.now()
    };
    chatHistory.push(errorMsg);
    saveChatHistory();
    renderChatMessages();
  }
}

async function clearChatHistory() {
  const confirmou = await customConfirm('Limpar Histórico', 'Deseja realmente limpar todo o histórico desta conversa com a Super-IA?');
  if (confirmou) {
    chatHistory = [
      {
        role: 'assistant',
        content: `Histórico reiniciado! Sou sua **Super-IA** do Livro de Tarefas com o modelo \`${getOllamaModel()}\`. Como posso ajudar você agora?`,
        timestamp: Date.now()
      }
    ];
    saveChatHistory();
    renderChatMessages();
    showToast('Histórico da conversa reiniciado', 'info');
  }
}

// ----------------------------------------------------------
// 9. Inicialização da Aplicação
// ----------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Configura data de hoje no header com ícone
  if (todayLabel) {
    todayLabel.innerHTML = `
      <i data-lucide="calendar" class="btn-icon-inside"></i>
      <span>${hoje.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })}</span>
    `;
  }

  initTheme();
  initFilterControls();
  initTasksToolbar();
  initEditTaskModal();
  initChatbot();

  renderCalendar();
  renderDayDetail();
  loadTasks();
  updateLucideIcons();
});

// Fallback se o DOM já tiver carregado antes do script
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  updateLucideIcons();
}