# 🌐 Projetos de Desenvolvimento Web — HTML5, CSS3 & JavaScript

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Ollama_AI-000000?style=for-the-badge&logo=ollama&logoColor=white" alt="Ollama AI" />
  <img src="https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge" alt="Status" />
</p>

Este repositório reúne um conjunto completo e diversificado de **projetos práticos de desenvolvimento Front-end**, abrangendo desde os alicerces fundamentais da web (marcação semântica, acessibilidade e design responsivo) até aplicações avançadas com **consumo de APIs REST**, integração com **banco de dados em tempo real (Firebase)** e **assistente inteligente com IA local (Ollama/Gemma)**.

---

## 📌 Sumário

- [Visão Geral dos Projetos](#-visão-geral-dos-projetos)
- [Detalhamento dos Projetos](#-detalhamento-dos-projetos)
  - [1. Livro de Tarefas & Dashboard com IA (Planner)](#1-livro-de-tarefas--dashboard-com-ia-planner)
  - [2. CriptoTracker — Cotações ao Vivo](#2-criptotracker--cotações-ao-vivo)
  - [3. hDC Host — Landing Page de Hospedagem Web](#3-hdc-host--landing-page-de-hospedagem-web)
  - [4. Clone da Tela de Login do Instagram](#4-clone-da-tela-de-login-do-instagram)
  - [5. Blog de Aventuras — HTML5 Semântico & SEO](#5-blog-de-aventuras--html5-semântico--seo)
  - [6. Formulário de Venda de Veículos](#6-formulário-de-venda-de-veículos)
  - [7. Newsletter com Alternância de Tema (Dark/Light)](#7-newsletter-com-alternância-de-tema-darklight)
  - [8. Página de Login com Alternância de Senha](#8-página-de-login-com-alternância-de-senha)
  - [9. Catálogo / Bula de Medicamentos](#9-catálogo--bula-de-medicamentos)
  - [10. Fundamentos e Noções Essenciais de HTML](#10-fundamentos-e-noções-essenciais-de-html)
- [Como Executar os Projetos](#-como-executar-os-projetos)
- [Estrutura do Repositório](#-estrutura-do-repositório)
- [Autor e Contato](#-autor)

---

## 📊 Visão Geral dos Projetos

| Projeto | Diretório | Nível | Tecnologias Principais | Foco / Destaque |
| :--- | :--- | :---: | :--- | :--- |
| **Livro de Tarefas & IA** | `planner/` | Avançado | HTML5, CSS3, JS Vanilla, Firebase, Ollama AI, Lucide | CRUD Firebase, Dashboard, Calendário & Chatbot |
| **CriptoTracker** | `ferramentadebuscadecripto/` | Intermediário | HTML5, CSS3, JS ES6+, CoinGecko REST API | Cotações em tempo real, busca reativa & auto-refresh |
| **hDC Host** | `hdc_host/` | Intermediário | HTML5, CSS3 (Grid/Flex), FontAwesome 6 | Landing page comercial, tabela de planos & conversão |
| **Clone Instagram Web** | `clone_insta/` | Intermediário | HTML5, CSS3, Flexbox | UI Clone com fidelidade visual de design |
| **Blog de Aventuras** | `blog_projeto_html_semantico/` | Fundamental | HTML5 Semântico, CSS3 | Estruturação semântica, SEO & acessibilidade |
| **Formulário de Veículos** | `form_project/` | Intermediário | HTML5 Forms, CSS3 | Formulário avançado com múltiplos inputs & validação |
| **Newsletter Dark/Light** | `hospedar_site/` | Intermediário | HTML5, CSS3 (Vars), JS Vanilla | Troca dinâmica de tema (`data-tema`) & conversão |
| **Login com Toggle de Senha**| `loginsenha/` | Básico/Interm. | HTML5, CSS3, JS Vanilla | Experiência do usuário (UX) & acessibilidade ARIA |
| **Catálogo de Medicamentos** | `nocoesbasicasessenciais/` | Básico | HTML5, CSS3 | Layout em cards informativos e categorização |
| **Fundamentos de HTML** | `basico.html/` | Básico | HTML5 Puro | Metatags, hierarquia tipográfica e estrutura base |

---

## 🚀 Detalhamento dos Projetos

---

### 1. Livro de Tarefas & Dashboard com IA (Planner)
> 📂 **Diretório:** `planner/`

Aplicação web completa de alta produtividade (SPA) para gerenciamento diário de tarefas e planejamento de rotinas, equipada com persistência em nuvem e assistente conversacional alimentado por Inteligência Artificial local.

* **Funcionalidades Principais:**
  * **CRUD Completo em Tempo Real:** Criação, leitura, atualização e exclusão de tarefas integradas ao **Firebase Realtime Database** via requisições REST assíncronas.
  * **Dashboard de Produtividade Interativo:**
    * Indicadores visuais de métricas: Total de Tarefas, Pendentes e Concluídas.
    * Barra de progresso dinâmica calculando a taxa percentual de conclusão em tempo real.
    * Cards interativos que funcionam como atalhos para filtragem rápida.
  * **Sistema de Filtros Multicritério:** Filtragem instantânea por status (*Todas, Pendentes, Concluídas*) e por nível de prioridade (*Alta, Média, Baixa*), com contadores atualizados em tempo real.
  * **Calendário Mensal Dinâmico:**
    * Navegação entre meses e anos.
    * Identificação visual de dias com tarefas programadas.
    * Seleção de dia com exibição detalhada de compromissos daquela data.
  * **Assistente Inteligente Flutuante (Ollama Chatbot):**
    * Chatbot integrado à API do **Ollama** utilizando o modelo `gemma4`.
    * Histórico persistido localmente (`localStorage`) com opção de limpeza.
    * Respostas renderizadas em tempo real para tirar dúvidas e auxiliar na rotina.
  * **Alternância de Tema (Dark / Light Mode):**
    * Suporte a temas claro e escuro com persistência de preferência no `localStorage`.
    * Detecção automática da preferência do sistema operacional (`prefers-color-scheme`).
  * **Design & Tipografia Premium:** Uso de fontes Google Fonts (*Fraunces*, *JetBrains Mono*, *Inter*) e ícones vetoriais modernos com a biblioteca **Lucide Icons**.
* **Tecnologias:**
  * **HTML5** & **CSS3 Avançado** (CSS Grid, Flexbox, Custom Properties/Variáveis CSS, Efeitos Glassmorphism, Microinterações).
  * **JavaScript Vanilla (ES6+)** (`async/await`, `fetch` API, manipulação de DOM, gerenciamento de estado, `localStorage`).
  * **Firebase Realtime Database REST API**.
  * **Ollama REST API** (integração local com LLM).
* **Aplicações no Mercado:**
  * Plataformas de gerenciamento de projetos e tarefas (estilo Notion, Trello ou Todoist).
  * Dashboards operacionais corporativos com métricas de desempenho em tempo real.
  * Aplicações web modernas potencializadas por recursos de IA Generativa.

---

### 2. CriptoTracker — Cotações ao Vivo
> 📂 **Diretório:** `ferramentadebuscadecripto/`

Aplicação financeira interativa voltada para o monitoramento contínuo das principais criptomoedas do mercado global, consumindo dados em tempo real de uma API REST pública.

* **Funcionalidades Principais:**
  * **Consumo de API REST Externa:** Requisições assíncronas para a API CoinGecko obtendo os dados das 50 maiores criptomoedas por valor de mercado.
  * **Busca e Filtro em Tempo Real:** Filtragem instantânea e reativa por nome ou símbolo (ex.: *Bitcoin*, *BTC*, *Ethereum*, *ETH*) conforme a digitação.
  * **Atualização Programada & Sob Demanda:** Auto-refresh configurado a cada 60 segundos via `setInterval` com botão para atualização manual imediata.
  * **Formatação Monetária Internacional:** Tratamento numérico em Dólares (`USD`), cálculo de variação percentual nas últimas 24h com badges dinâmicos (verde para alta, vermelho para baixa), volume transacionado e Market Cap abreviados em Bilhões e Trilhões.
  * **Experiência de Usuário e Feedback:** *Loading spinner* estilizado durante requisições e exibição amigável de mensagens em caso de indisponibilidade de rede.
* **Tecnologias:**
  * **HTML5** & **CSS3** (CSS Grid, Flexbox, Animações, Google Fonts: *Space Grotesk* e *Space Mono*).
  * **JavaScript (ES6+)** (`fetch` API, Promises, `async/await`, `toLocaleString`, manipulação dinâmica de elementos).
* **Aplicações no Mercado:**
  * Dashboards e terminais de investimentos para corretoras ou investidores individuais.
  * Módulos de cotação para portais de notícias de finanças e Web3.

---

### 3. hDC Host — Landing Page de Hospedagem Web
> 📂 **Diretório:** `hdc_host/`

Landing page institucional e comercial completa para uma empresa fictícia de infraestrutura em nuvem e hospedagem de sites, desenvolvida com forte foco em taxas de conversão e clareza de proposta de valor.

* **Funcionalidades Principais:**
  * **Hero Section de Alto Impacto:** Apresentação visual dos diferenciais da empresa acompanhada por call-to-action (CTA).
  * **Grade de Benefícios:** Apresentação de pilares essenciais (Segurança, Performance e Suporte Especializado 24/7) utilizando ícones da biblioteca FontAwesome 6.
  * **Tabela Comparativa de Planos:** Grade de ofertas (*Básico, Dedicado, Dedicado Plus, Cloud*) com destaque cromático no plano recomendado.
  * **Verificador de Domínios:** Seção de pesquisa para consulta de disponibilidade de registros web.
  * **Formulário de Contato e Captação:** Seção para recebimento de leads e solicitação de propostas personalizadas.
* **Tecnologias:**
  * **HTML5**, **CSS3** (Flexbox, CSS Grid, Efeitos Hover, Transições suaves) e **FontAwesome 6**.
* **Aplicações no Mercado:**
  * Sites institucionais de empresas SaaS, agências digitais e provedores de hospedagem/servidores.

---

### 4. Clone da Tela de Login do Instagram
> 📂 **Diretório:** `clone_insta/`

Reprodução fiel da interface web de autenticação do Instagram, exercitando precisão visual (*pixel-perfect*), alinhamentos complexos e identidade visual corporativa.

* **Funcionalidades Principais:**
  * **Interface Fiel:** Composição idêntica ao design oficial do Instagram Web, contendo logotipo, inputs de formulário estilizados e botão de ação.
  * **Fluxo de Autenticação Visual:** Botão de login integrado via Facebook, divisor textual "OU", links de recuperação de senha e link para criação de nova conta.
  * **Download de Aplicativo:** Badges visuais oficiais redirecionando para as lojas App Store e Google Play.
  * **Rodapé Institucional:** Links com diretrizes da Meta, termos de serviço, opções de idioma e créditos de copyright.
* **Tecnologias:**
  * **HTML5** e **CSS3** (Flexbox, Posicionamento Relativo/Absoluto, Box-Shadow e tipografia nativa do sistema).
* **Aplicações no Mercado:**
  * Telas de autenticação (Sign In/Sign Up) para sistemas web, intranet e redes sociais.
  * Exercício avançado de replicação de UI/UX e fidelidade a design systems (Figma/Adobe XD).

---

### 5. Blog de Aventuras — HTML5 Semântico & SEO
> 📂 **Diretório:** `blog_projeto_html_semantico/`

Projeto de blog de viagens estruturado sob as diretrizes mais rigorosas de semântica web, acessibilidade digital e otimização para motores de busca (SEO).

* **Funcionalidades Principais:**
  * **Arquitetura Semântica Pura:** Emprego consistente das tags semânticas do padrão HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<section>`, `<footer>`).
  * **Feed de Publicações:** Listagem de artigos contendo imagens de capa, títulos dinâmicos, resumos de conteúdo e metadados de autoria/data.
  * **Sidebar Interativa:** Campo de busca, lista categorizada de tópicos e nuvem de tags de navegação rápida.
  * **Distribuição Visual em Colunas:** Layout harmonioso separando a área de leitura e o menu lateral auxiliar.
* **Tecnologias:**
  * **HTML5 Semântico** e **CSS3** (Organização de containers, espaçamentos, tipografia fluida e estilização de links).
* **Aplicações no Mercado:**
  * Portais de notícias, blogs de conteúdo editorial e páginas institucionais com meta de ranqueamento no Google.

---

### 6. Formulário de Venda de Veículos
> 📂 **Diretório:** `form_project/`

Formulário completo e robusto voltado para o cadastro e anúncio de automóveis em plataformas de classificados e concessionárias digitais.

* **Funcionalidades Principais:**
  * **Entrada de Dados Abrangente:** Campos de texto, numéricos e datas para título do anúncio, preço de venda, descrição detalhada, marca, modelo, quilometragem e ano/data de aquisição.
  * **Seleção de Transmissão:** Botões de rádio (*radio buttons*) para escolha exclusiva entre câmbio manual ou automático.
  * **Lista de Acessórios e Opcionais:** Seleção múltipla via *checkboxes* (Airbag, Alarme, Ar Condicionado, Câmera de Ré, Assistente de Pista, Sensor de Estacionamento, Conectividade Bluetooth, Bancos de Couro).
  * **Upload de Imagens:** Entrada para envio de múltiplas fotos restrita por extensão a arquivos de imagem (`.png`, `.jpg`, `.jpeg`).
  * **Validação Nativa HTML5:** Emprego de regras como `required`, `minlength`, `maxlength` e tipagens específicas de input para validação no lado do cliente sem dependências externas.
* **Tecnologias:**
  * **HTML5 Form Controls** e **CSS3** (Estilização de caixas de entrada, estados de foco, botões de submissão e agrupamento com `fieldset` e `legend`).
* **Aplicações no Mercado:**
  * Portais automotivos, plataformas de e-commerce e sistemas ERP de cadastro de estoques.

---

### 7. Newsletter com Alternância de Tema (Dark/Light)
> 📂 **Diretório:** `hospedar_site/`

Página de captura (*lead magnet*) moderna para assinatura de newsletter com suporte completo a alternância de paleta de cores.

* **Funcionalidades Principais:**
  * **Dark / Light Mode Toggle:** Mecanismo dinâmico de troca de tema manipulando atributos customizados no elemento raiz (`data-tema="dark"` / `data-tema="light"`) acoplado a variáveis CSS (*Custom Properties*).
  * **Ano Vigente Dinâmico:** Script em JavaScript que preenche automaticamente o ano atual nos direitos autorais através de `new Date().getFullYear()`.
  * **Design Focado em Conversão:** Layout enxuto, limpo e direto, enfatizando a proposta de valor e a política de "Sem Spam".
* **Tecnologias:**
  * **HTML5**, **CSS3** (Variáveis CSS / Temas) e **JavaScript Vanilla**.
* **Aplicações no Mercado:**
  * Páginas de lançamento de produtos, captura de leads em campanhas de marketing digital e sites centrados em conforto visual.

---

### 8. Página de Login com Alternância de Senha
> 📂 **Diretório:** `loginsenha/`

Interface de autenticação projetada com foco em experiência do usuário (UX), acessibilidade e prevenção de erros durante a digitação de credenciais.

* **Funcionalidades Principais:**
  * **Revelação Dinâmica de Senha:** Botão interativo que alterna instantaneamente o atributo do campo entre `type="password"` (caracteres mascarados) e `type="text"` (texto visível), sincronizado com ícones indicativos (👁️ / 🙈).
  * **Acessibilidade Digital (A11y):** Atualização dinâmica de atributos `aria-label` para correta leitura por leitores de tela.
  * **Manutenção de Sessão:** Opção de checkbox "Lembrar de mim" e layout centralizado com imagem de plano de fundo e estética profissional.
* **Tecnologias:**
  * **HTML5**, **CSS3** e **JavaScript Vanilla** (Tratamento de eventos e manipulação de propriedades de elementos).
* **Aplicações no Mercado:**
  * Portais corporativos, sistemas administrativos (CMS/ERP) e fluxos de login em aplicações web.

---

### 9. Catálogo / Bula de Medicamentos
> 📂 **Diretório:** `nocoesbasicasessenciais/`

Vitrine digital e informativa com apresentação de medicamentos, dosagens e orientações terapêuticas em grade de cartões.

* **Funcionalidades Principais:**
  * **Cards Informativos de Produtos:** Apresentação visual contendo fotografia da embalagem, badge de categoria (ex.: *Analgésico*), nome comercial, finalidade do tratamento e botão de chamada para ação ("Ver bula").
  * **Header e Navegação Institucional:** Cabeçalho com logotipo da marca e links de acesso rápido.
* **Tecnologias:**
  * **HTML5** e **CSS3** (Estrutura de cards, flexbox, badges e tipografia legível).
* **Aplicações no Mercado:**
  * E-commerces farmacêuticos, diretórios de saúde e catálogos online de produtos hospitalares.

---

### 10. Fundamentos e Noções Essenciais de HTML
> 📂 **Diretório:** `basico.html/`

Projeto de referência prática para compreensão e consolidação da base de qualquer projeto de desenvolvimento web.

* **Funcionalidades Principais:**
  * Estruturação fundamental de documentos (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`).
  * Inclusão e configuração de metatags essenciais (`charset`, `viewport`, `description`, `keywords`, `author`).
  * Aplicação prática da hierarquia de títulos (`<h1>` a `<h6>`), quebras e estilização básica de texto e parágrafos.
* **Tecnologias:**
  * **HTML5**.
* **Aplicações no Mercado:**
  * Base fundamental para criação de qualquer aplicação ou página web em conformidade com os padrões do W3C.

---

## 💻 Como Executar os Projetos

Por serem construídos com **tecnologias puras da web (Vanilla HTML, CSS e JavaScript)**, os projetos não necessitam de instalação de gerenciadores de pacotes (`npm`, `yarn`) nem compilação de código.

### Opção 1: Execução com Servidor Local (Recomendado)

O uso de um servidor local é altamente recomendado, principalmente para os projetos que realizam requisições assíncronas via `fetch` (**CriptoTracker** e **Planner**), evitando bloqueios de CORS:

1. Clone o repositório na sua máquina:
   ```bash
   git clone https://github.com/gc028498-cmyk/html.css.git
   ```
2. Abra a pasta do repositório no seu editor de código preferido (como o **VS Code**).
3. Instale a extensão **Live Server** (caso ainda não possua).
4. Clique com o botão direito sobre o arquivo `.html` do projeto que deseja executar (ex.: `planner/index.html` ou `ferramentadebuscadecripto/cripto.html`) e escolha **"Open with Live Server"**.
5. O navegador abrirá automaticamente o projeto no endereço local (geralmente `http://127.0.0.1:5500`).

### Opção 2: Abertura Direta no Navegador

Para os projetos estáticos que não exigem chamadas de API externas:
1. Navegue até a pasta do projeto desejado no seu explorador de arquivos.
2. Dê um duplo clique no arquivo `index.html` correspondente para visualizá-lo em qualquer navegador moderno (Chrome, Edge, Firefox, Brave, Safari).

> 💡 **Nota sobre o Chatbot com IA no Planner (`planner/`):**
> O assistente de inteligência artificial utiliza a API local do [Ollama](https://ollama.ai/) com o modelo `gemma4`. Para utilizá-lo com um modelo local:
> 1. Certifique-se de que o Ollama esteja rodando na sua máquina: `ollama run gemma4`
> 2. Se necessário, ajuste a constante `OLLAMA_API_URL` em [planner/script.js](file:///c:/Users/gc028/Desktop/Pasta%20de%20trabalho%20ads/projetos_html_css_js_api/planner/script.js) para apontar para o seu endpoint local (`http://localhost:11434/api/chat`).

---

## 📁 Estrutura do Repositório

```plaintext
├── basico.html/                   # 10. Fundamentos de marcação HTML e metatags
│   └── index.html
├── blog_projeto_html_semantico/   # 5. Blog de Aventuras com HTML5 Semântico e SEO
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   └── index.html
├── clone_insta/                   # 4. Clone da interface web de Login do Instagram
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   └── index.html
├── ferramentadebuscadecripto/     # 2. CriptoTracker com CoinGecko REST API em tempo real
│   ├── cripto.css
│   ├── cripto.html
│   └── cripto.js
├── form_project/                  # 6. Formulário avançado para venda e anúncio de veículos
│   ├── index.html
│   └── style.css
├── hdc_host/                      # 3. Landing page comercial da hDC Host com planos e serviços
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   └── index.html
├── hospedar_site/                 # 7. Newsletter com alternância de tema Dark/Light
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── loginsenha/                    # 8. Login corporativo com alternância dinâmica de senha
│   ├── imagem-fundo.png
│   ├── imagem-fundo1.png
│   ├── index.html
│   └── style.css
├── nocoesbasicasessenciais/       # 9. Catálogo e vitrine de medicamentos em cards
│   ├── ache.png
│   ├── dorflex.png
│   ├── novalgina.jpeg
│   ├── paracetamol.png
│   ├── index.html
│   └── style.css
├── planner/                       # 1. Livro de Tarefas: CRUD Firebase, Dashboard & Chatbot IA
│   ├── index.html
│   ├── script.js
│   └── style.css
└── README.md                      # Documentação completa do repositório
```

---

## 👨‍💻 Autor

Desenvolvido com dedicação por **Gabriel Carvalho**.

* **GitHub:** [@gc028498-cmyk](https://github.com/gc028498-cmyk)
* **LinkedIn:** [Gabriel Carvalho de Oliveira](https://www.linkedin.com/in/gabriel-carvalho-de-oliveira-36394016a/)

---

<p align="center">
  ⭐ Se este repositório te ajudou ou serviu de inspiração, deixe uma estrela no projeto!
</p>
<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Firebase_RTDB-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Ollama_AI-000000?style=for-the-badge&logo=ollama&logoColor=white" alt="Ollama AI" />
  <img src="https://img.shields.io/badge/LocalStorage-336791?style=for-the-badge&logo=html5&logoColor=white" alt="LocalStorage" />
  <img src="https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge" alt="Status" />
</p>

Este repositório reúne um acervo abrangente de **17 projetos práticos de desenvolvimento Front-end**, construídos com tecnologias puras da web (**Vanilla HTML5, CSS3 e JavaScript Moderno**). O portfólio abrange desde fundamentos da linguagem, acessibilidade e estruturação semântica até aplicações web completas com **consumo de APIs REST públicas**, persistência de dados em **banco de dados em tempo real (Firebase)** e **LocalStorage**, **Programação Orientada a Objetos (POO)** e integração com **assistente inteligente com IA local (Ollama/Gemma)**.

Todos os códigos contam com **comentários didáticos linha a linha** explicando o que cada instrução é e para que serve, servindo como material de referência, estudo e portfólio profissional para o GitHub.

---

## 📌 Sumário

- [Visão Geral dos Projetos](#-visão-geral-dos-projetos)
- [Detalhamento Individual dos Projetos](#-detalhamento-individual-dos-projetos)
  - [1. Livro de Tarefas & Dashboard com IA (Planner)](#1-livro-de-tarefas--dashboard-com-ia-planner)
  - [2. CriptoTracker — Cotações de Criptomoedas ao Vivo](#2-criptotracker--cotações-de-criptomoedas-ao-vivo)
  - [3. DevNotes — Bloco de Notas com LocalStorage & CSV](#3-devnotes--bloco-de-notas-com-localstorage--csv)
  - [4. Gerador de Box Shadow CSS (POO)](#4-gerador-de-box-shadow-css-poo)
  - [5. Calculadora de IMC com Classificação OMS](#5-calculadora-de-imc-com-classificação-oms)
  - [6. Gerador de Senhas Seguras Customizáveis](#6-gerador-de-senhas-seguras-customizáveis)
  - [7. Gerador de QR Code com API Externa](#7-gerador-de-qr-code-com-api-externa)
  - [8. Gerador de Tabuada Interativa](#8-gerador-de-tabuada-interativa)
  - [9. Clone da Página do iPhone 13 Pro (Apple)](#9-clone-da-página-do-iphone-13-pro-apple)
  - [10. Clone da Tela de Login do Instagram](#10-clone-da-tela-de-login-do-instagram)
  - [11. hDC Host — Landing Page de Hospedagem Web](#11-hdc-host--landing-page-de-hospedagem-web)
  - [12. Blog de Aventuras — HTML5 Semântico & SEO](#12-blog-de-aventuras--html5-semântico--seo)
  - [13. Formulário Avançado de Venda de Veículos](#13-formulário-avançado-de-venda-de-veículos)
  - [14. Newsletter com Alternância de Tema (Dark/Light)](#14-newsletter-com-alternância-de-tema-darklight)
  - [15. Página de Login com Revelação Dinâmica de Senha](#15-página-de-login-com-revelação-dinâmica-de-senha)
  - [16. Catálogo e Bula de Medicamentos](#16-catálogo-e-bula-de-medicamentos)
  - [17. Fundamentos Essenciais de HTML5](#17-fundamentos-essenciais-de-html5)
- [Como Executar os Projetos](#-como-executar-os-projetos)
- [Estrutura do Repositório](#-estrutura-do-repositório)
- [Autor e Contato](#-autor)

---

## 📊 Visão Geral dos Projetos

| # | Projeto | Diretório | Nível | Tecnologias Principais | Foco / Destaque |
| :-: | :--- | :--- | :---: | :--- | :--- |
| **01** | **Livro de Tarefas & IA** | `planner/` | Avançado | HTML5, CSS3, JS Vanilla, Firebase RTDB, Ollama AI, Lucide | CRUD Firebase, Dashboard, Calendário & Chatbot |
| **02** | **CriptoTracker** | `ferramentadebuscadecripto/` | Intermediário | HTML5, CSS3, JS ES6+, CoinGecko REST API | Cotações em tempo real, busca reativa & auto-refresh |
| **03** | **DevNotes** | `devnotes/` | Intermediário | HTML5, CSS3, JS Vanilla, LocalStorage, Bootstrap Icons | Post-its, fixação de notas, busca & exportação CSV |
| **04** | **Box Shadow Generator** | `box-shadow-generator/` | Intermediário | HTML5, CSS3, JS ES6 (Classes/POO), Clipboard API | Sliders em tempo real, preview e cópia de regras CSS |
| **05** | **Calculadora de IMC** | `calculadora_imc/` | Intermediário | HTML5, CSS3, JS Vanilla, RegEx, DOM Dinâmico | Cálculo OMS, tabela de classificação e transições de tela |
| **06** | **Gerador de Senhas** | `gerador_de_senha/` | Intermediário | HTML5, CSS3, JS Vanilla, Clipboard API | Algoritmo aleatório ASCII, filtros e cópia em 1 clique |
| **07** | **Gerador de QR Code** | `arquivos/` | Intermediário | HTML5, CSS3, JS Vanilla, QRServer API | Consumo de API, validação e animação de expansão |
| **08** | **Tabuada Interativa** | `tabuada/` | Básico/Interm. | HTML5, CSS3, JS Vanilla, DOMParser | Multiplicação customizável e injeção com DOMParser |
| **09** | **Clone Apple iPhone** | `projeto_clone_sitedaapple/` | Intermediário | HTML5, CSS3, JS Vanilla, Transições CSS | Showcase de produto, seletor de cores e fade dinâmico |
| **10** | **Clone Instagram Web** | `clone_insta/` | Intermediário | HTML5, CSS3, Flexbox | UI Clone pixel-perfect com responsividade completa |
| **11** | **hDC Host** | `hdc_host/` | Intermediário | HTML5, CSS3 (Grid/Flex), FontAwesome 6 | Landing page comercial, tabela de planos & domínio |
| **12** | **Blog de Aventuras** | `blog_projeto_html_semantico/` | Fundamental | HTML5 Semântico, CSS3 | Estruturação semântica, SEO & acessibilidade |
| **13** | **Formulário de Veículos** | `form_project/` | Intermediário | HTML5 Forms, CSS3 | Formulário avançado com múltiplos inputs & validação |
| **14** | **Newsletter Dark/Light** | `hospedar_site/` | Intermediário | HTML5, CSS3 (Vars), JS Vanilla | Troca dinâmica de tema (`data-tema`) & conversão |
| **15** | **Login com Toggle Senha** | `loginsenha/` | Básico/Interm. | HTML5, CSS3, JS Vanilla | UX de visualização de senha, acessibilidade ARIA |
| **16** | **Catálogo Medicamentos** | `nocoesbasicasessenciais/` | Básico | HTML5, CSS3 | Layout em cards informativos e categorização |
| **17** | **Fundamentos de HTML** | `basico.html/` | Básico | HTML5 Puro | Metatags, hierarquia tipográfica e estrutura base |

---

## 🚀 Detalhamento Individual dos Projetos

---

### 1. Livro de Tarefas & Dashboard com IA (Planner)
> 📂 **Diretório:** `planner/`

Aplicação web completa de alta produtividade (Single Page Application) para gerenciamento diário de tarefas e planejamento de rotinas, equipada com persistência em nuvem e assistente conversacional alimentado por Inteligência Artificial local.

* **Funcionalidades Principais:**
  * **CRUD Completo em Tempo Real:** Criação, leitura, atualização e exclusão de tarefas integradas ao **Firebase Realtime Database** via requisições REST assíncronas (`fetch` com `GET`, `POST`, `PUT` e `DELETE`).
  * **Dashboard de Produtividade Interativo:**
    * Métricas de Total de Tarefas, Tarefas Pendentes e Tarefas Concluídas.
    * Barra de progresso dinâmica calculando a taxa percentual de conclusão em tempo real.
    * Cards interativos que funcionam como atalhos para filtragem rápida.
  * **Sistema de Filtros Multicritério:** Filtragem instantânea por status (*Todas, Pendentes, Concluídas*) e por nível de prioridade (*Alta, Média, Baixa*), com contadores atualizados em tempo real.
  * **Busca e Ordenação:** Barra de pesquisa em tempo real por título/descrição e ordenação por data, prioridade ou ordem alfabética.
  * **Calendário Mensal Dinâmico:**
    * Navegação entre meses e anos com botão de retorno rápido à data de hoje.
    * Identificação visual de dias com tarefas programadas.
    * Seleção de dia com exibição detalhada de compromissos daquela data específica.
  * **Assistente Inteligente Flutuante (Ollama Chatbot):**
    * Chatbot integrado à API do **Ollama** utilizando o modelo `gemma4`.
    * Histórico persistido localmente (`localStorage`) com opção de limpeza.
    * Painel retrátil de configurações de URL da API e modelo, com teste de conexão integrado.
    * Chips de ações rápidas (prompts prontos para resumo diário, urgências e planejamento).
  * **Alternância de Tema (Dark / Light Mode):** Suporte completo a temas com variáveis CSS e persistência no `localStorage`.
  * **Design & Tipografia Premium:** Fontes *Fraunces*, *JetBrains Mono*, *Inter* e ícones com **Lucide Icons**.
* **Tecnologias:** HTML5, CSS3 (Grid, Flexbox, Custom Properties, Glassmorphism), JavaScript ES6+ (`async/await`, `fetch`, `localStorage`), Firebase RTDB REST API, Ollama REST API.

---

### 2. CriptoTracker — Cotações de Criptomoedas ao Vivo
> 📂 **Diretório:** `ferramentadebuscadecripto/`

Dashboard financeiro moderno voltado para o monitoramento contínuo das principais criptomoedas do mercado global, consumindo dados em tempo real da API pública do CoinGecko.

* **Funcionalidades Principais:**
  * **Consumo de API REST Externa:** Requisições assíncronas para a API CoinGecko obtendo as 50 maiores criptomoedas por valor de mercado em Dólares (`USD`).
  * **Busca e Filtro em Tempo Real:** Filtragem instantânea e reativa por nome ou símbolo (ex.: *Bitcoin*, *BTC*, *Ethereum*, *ETH*) conforme a digitação.
  * **Atualização Programada & Sob Demanda:** Auto-refresh configurado a cada 60 segundos via `setInterval` com botão para atualização manual e ícone animado com rotação 360°.
  * **Formatação Numérica Internacional:** Tratamento com `toLocaleString` para moedas e valores acima de 1 dólar, suporte a micro-preços com 6 casas decimais, badges cromáticos de variação percentual 24h (verde para alta, vermelho para baixa) e formatação com sufixos `B` (Bilhões) e `T` (Trilhões) para Market Cap e Volume.
  * **Feedback Visual de Estado:** Spinner de carregamento e tratamento elegante de erros de conexão ou rate-limit.
* **Tecnologias:** HTML5, CSS3 (CSS Grid responsivo sem media queries, Variáveis CSS, Animações `@keyframes`, Fontes *Space Grotesk* e *Space Mono*), JavaScript ES6+ (`async/await`, `fetch`, manipulação de templates).

---

### 3. DevNotes — Bloco de Notas com LocalStorage & CSV
> 📂 **Diretório:** `devnotes/`

Gerenciador de anotações rápidas inspirado em post-its com suporte a persistência local, busca inteligente em tempo real e exportação de dados para planilha.

* **Funcionalidades Principais:**
  * **Persistência Completa no LocalStorage:** Criação, edição e exclusão de notas salvas no navegador em formato JSON.
  * **Sistema de Fixação de Notas (Pinning):** Notas fixadas recebem destaque visual cromático e são ordenadas automaticamente para o topo da grade.
  * **Edição em Tempo Real:** Conteúdo editável com salvamento dinâmico a cada digitação (`keyup`).
  * **Duplicação de Notas:** Clonagem rápida de anotações com um único clique.
  * **Busca Instantânea:** Filtro reativo por texto em tempo real.
  * **Exportação para Planilha CSV:** Geração e download programático de arquivo `.csv` codificado em UTF-8 com todas as notas salvas.
* **Tecnologias:** HTML5, CSS3 (CSS Grid com `auto-fill`, Dark Mode), JavaScript ES6+ (`localStorage`, JSON parsing, Blob/Data URI para download), Bootstrap Icons.

---

### 4. Gerador de Box Shadow CSS (POO)
> 📂 **Diretório:** `box-shadow-generator/`

Ferramenta visual de auxílio a desenvolvedores para criação, ajuste fino e exportação de sombras CSS (`box-shadow`), arquitetada sob o paradigma de **Programação Orientada a Objetos com Classes ES6**.

* **Funcionalidades Principais:**
  * **Sliders Interativos:** Controle deslizante para deslocamento horizontal (`X`), deslocamento vertical (`Y`), raio de desfoque (`blur`), raio de espalhamento (`spread`), cor em formato hexadecimal e opacidade decimal (`alpha`).
  * **Sombra Interna (Inset):** Checkbox para alternar entre sombra externa projetada e sombra interna.
  * **Sincronização Bidirecional:** Os valores dos sliders são espelhados instantaneamente em campos de texto de referência.
  * **Pré-visualização em Tempo Real:** Renderização imediata da sombra no elemento `#box`.
  * **Geração de Regras com Compatibilidade:** Emissão das propriedades padrão W3C (`box-shadow`), `-webkit-box-shadow` e `-moz-box-shadow`.
  * **Cópia para o Clipboard em 1 Clique:** Integração com a API `navigator.clipboard` com feedback visual temporário de confirmação.
* **Tecnologias:** HTML5, CSS3, JavaScript ES6 (Classes, Construtor, Métodos, Manipulação de Strings e Bitwise para conversão HEX para RGB).

---

### 5. Calculadora de IMC com Classificação OMS
> 📂 **Diretório:** `calculadora_imc/`

Aplicação de saúde e bem-estar para cálculo preciso do Índice de Massa Corporal (IMC) com diagnóstico clínico baseado nos parâmetros oficiais da Organização Mundial da Saúde (OMS).

* **Funcionalidades Principais:**
  * **Higienização de Entrada em Tempo Real:** Expressão regular (`RegEx`) que bloqueia letras e caracteres especiais nos campos de peso e altura, aceitando apenas dígitos e vírgula.
  * **Conversão Automática de Formatos:** Substituição de vírgula decimal para ponto flutuante compatível com a aritmética do JavaScript.
  * **Cálculo da Fórmula de Quetelet:** Aplicação da fórmula $IMC = \frac{\text{peso}}{\text{altura}^2}$ com arredondamento em uma casa decimal (`toFixed(1)`).
  * **Tabela de Classificações Dinâmica:** Geração e injeção dinâmica no DOM da tabela comparativa com todas as faixas (Magreza, Normal, Sobrepeso, Obesidade e Obesidade Grave).
  * **Cores Semânticas de Risco:** Aplicação de classes de destaque visual conforme a gravidade da situação (Verde para normal, Amarelo para atenção, Laranja para obesidade e Vermelho para obesidade grave).
  * **Transição entre Telas:** Alternância fluida entre o formulário de cálculo e o painel de resultados via classe utilitária `.hide`.
* **Tecnologias:** HTML5, CSS3, JavaScript Vanilla, Expressões Regulares (RegEx), Manipulação Dinâmica do DOM.

---

### 6. Gerador de Senhas Seguras Customizáveis
> 📂 **Diretório:** `gerador_de_senha/`

Ferramenta de segurança digital que gera senhas aleatórias e criptograficamente robustas para proteger contas e sistemas de acessos não autorizados.

* **Funcionalidades Principais:**
  * **Configuração Customizável de Tamanho:** Definição da quantidade de caracteres desejada para a senha.
  * **Seleção de Conjuntos de Caracteres:** Checkboxes independentes para inclusão de letras minúsculas (`a-z`), maiúsculas (`A-Z`), números (`0-9`) e caracteres especiais/símbolos (`!@#$%^&*...`).
  * **Algoritmo de Sorteio ASCII:** Uso de `String.fromCharCode` e geradores randômicos ponderados para balancear os tipos de caracteres.
  * **Painel Retrátil:** Seção de opções que pode ser exibida ou ocultada sob demanda para manter a interface limpa.
  * **Cópia Instantânea:** Botão integrado com a API Clipboard para copiar a senha gerada com feedback temporário.
* **Tecnologias:** HTML5, CSS3 (Gradientes lineares, sombras profundas, tipografia Montserrat), JavaScript Vanilla (`String.fromCharCode`, Clipboard API, eventos de formulário).

---

### 7. Gerador de QR Code com API Externa
> 📂 **Diretório:** `arquivos/`

Aplicação web que gera códigos QR (Quick Response) dinâmicos a partir de qualquer texto ou URL inserido pelo usuário, consumindo a API REST pública do QRServer.

* **Funcionalidades Principais:**
  * **Consumo de API de QR Code:** Integração com o endpoint `https://api.qrserver.com/v1/create-qr-code/` parametrizado com tamanho (`150x150`) e codificação segura de URI.
  * **Feedback de Carregamento:** Alteração do texto do botão para "Gerando código QR..." enquanto a imagem é processada.
  * **Evento de Load e Animação:** Escuta do evento de carregamento da imagem (`load`) para expandir suavemente a altura do cartão (de 260px para 500px) e aplicar efeito fade-in no código.
  * **Disparo Duplo:** Permite gerar o código clicando no botão ou simplesmente pressionando a tecla `Enter`.
  * **Reset Automático:** Limpa o QR Code e restaura as dimensões do cartão caso o usuário apague o texto do campo de entrada.
* **Tecnologias:** HTML5, CSS3 (Transições suaves, Flexbox, tipografia Roboto), JavaScript Vanilla (Event Listeners de teclado e mouse, manipulação de atributos e classes).

---

### 8. Gerador de Tabuada Interativa
> 📂 **Diretório:** `tabuada/`

Aplicação educacional interativa voltada para a aprendizagem e consulta rápida de operações aritméticas de multiplicação.

* **Funcionalidades Principais:**
  * **Multiplicando e Multiplicador Customizáveis:** O usuário informa o número base que deseja calcular e até qual limite a tabuada deve ir (ex.: tabuada do 7 até 20).
  * **Construção Dinâmica com DOMParser:** Conversão programática de templates literais em nós reais da árvore DOM usando a interface nativa `DOMParser`.
  * **Layout em Tabela Matemática:** Exibição elegante em linhas de cálculo contendo a operação à esquerda e o produto em destaque colorido à direita.
  * **Prevenção de Recarregamento:** Tratamento de evento `submit` com `e.preventDefault()` e validação contra entradas vazias ou inválidas.
* **Tecnologias:** HTML5, CSS3 (Fundo em degradê vibrante, Flexbox), JavaScript Vanilla (`DOMParser`, Laços `for`, manipulação de elementos).

---

### 9. Clone da Página do iPhone 13 Pro (Apple)
> 📂 **Diretório:** `projeto_clone_sitedaapple/`

Showcase de produto eletrônico reproduzindo fielmente o design minimalista, a tipografia e as microinterações da página oficial do iPhone 13 Pro da Apple Brasil.

* **Funcionalidades Principais:**
  * **Fidelidade Visual Apple:** Composição com header escuro translúcido (`backdrop-filter: blur`), sub-navbar de produto fixa e faixa promocional institucional (Ribbon).
  * **Seletor Interativo de Cores (Color Swatches):** Amostras circulares representando as 5 cores oficiais do modelo: *Verde-alpino*, *Prateado*, *Dourado*, *Grafite* e *Azul-Sierra*.
  * **Troca Dinâmica de Imagem com Transição Suave:** Ao clicar em uma cor, o script altera o atributo `src` da imagem do produto e aciona a classe `.changing` criando uma transição de opacidade suave (fade).
  * **Anel de Foco Ativo:** A cor selecionada recebe um anel de destaque azul com `outline-offset`.
  * **Responsividade Completa:** Menu recolhido em dispositivos móveis priorizando a visualização do produto e o botão de compra rápida.
* **Tecnologias:** HTML5, CSS3 (Flexbox, Backdrop Filter, Transições de opacidade, Vetor SVG oficial), JavaScript Vanilla (Seleção de múltiplos nós, eventos e manipulação de atributos).

---

### 10. Clone da Tela de Login do Instagram
> 📂 **Diretório:** `clone_insta/`

Reprodução em alta fidelidade da interface web de autenticação do Instagram, exercitando proporções exatas, alinhamentos complexos e fidelidade a diretrizes de design corporativo.

* **Funcionalidades Principais:**
  * **Layout Duplo Desktop:** Coluna esquerda com os mockups oficiais de smartphone e coluna direita com o cartão de login e cadastro.
  * **Formulário Padronizado:** Campos com visual autêntico do Instagram, botão de login azul, divisor horizontal "OU" e autenticação social via Facebook.
  * **Área de Download:** Badges oficiais para download na Apple Store e no Google Play.
  * **Rodapé Institucional:** Links com as diretrizes e políticas da Meta e aviso de copyright.
  * **Adaptação Mobile:** Ocultação automática dos mockups de smartphone em telas pequenas, convertendo a página em layout fluido de tela cheia.
* **Tecnologias:** HTML5, CSS3 (Flexbox, Posicionamento Relativo/Absoluto, Media Queries).

---

### 11. hDC Host — Landing Page de Hospedagem Web
> 📂 **Diretório:** `hdc_host/`

Landing page institucional e comercial completa para uma empresa fictícia de infraestrutura em nuvem e hospedagem de sites, desenvolvida com forte apelo visual para conversão de vendas.

* **Funcionalidades Principais:**
  * **Hero Section com Imagem de Fundo:** Título imponente, slogan e sombra de texto sobreposta à imagem de servidores.
  * **Grade de Benefícios e Serviços:** Pilares de Segurança, Performance e Suporte 24/7 com ícones destacados da biblioteca FontAwesome 6.
  * **Tabela Comparativa de Planos:** Quatro planos de assinatura (*Básico, Dedicado, Dedicado Plus, Cloud*) com medalhões circulares de preço e destaque visual no plano recomendado.
  * **Consulta de Domínios:** Seção de pesquisa para verificação de registros de endereços web.
  * **Formulário de Contato Comercial:** Campos para captação de leads e envio de propostas.
* **Tecnologias:** HTML5, CSS3 (Flexbox, Grid, Media Queries para notebooks, tablets e smartphones), FontAwesome 6.

---

### 12. Blog de Aventuras — HTML5 Semântico & SEO
> 📂 **Diretório:** `blog_projeto_html_semantico/`

Projeto editorial de blog de viagens e ecoturismo estruturado sob as diretrizes mais rigorosas de semântica web e boas práticas para mecanismos de busca (SEO).

* **Funcionalidades Principais:**
  * **Estrutura Semântica Rigorosa:** Uso exclusivo de tags semânticas padrão (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<section>`, `<footer>`).
  * **Feed de Postagens:** Artigos com imagens ilustrativas, títulos de impacto, resumos de texto, identificação de autoria e links de chamada ("Ler mais").
  * **Barra Lateral Completa (Sidebar):** Formulário de pesquisa interna, lista de categorias temáticas e nuvem de tags em formato de pílulas.
  * **Layout em Duas Colunas:** Divisão proporcional harmônica (3 partes para artigos e 1 parte para barra lateral) com empilhamento automático em telas móveis.
* **Tecnologias:** HTML5 Semântico, CSS3 (Flexbox, Layout responsivo, tipografia serifada Georgia).

---

### 13. Formulário Avançado de Venda de Veículos
> 📂 **Diretório:** `form_project/`

Formulário complexo para anúncio de veículos em portais de classificados automotivos, exercitando diversos tipos de entradas de dados e validações nativas.

* **Funcionalidades Principais:**
  * **Variedade de Controles de Formulário:** Campos textuais, numéricos, datas com seletor de calendário nativo, áreas de texto multilinha e botões de rádio para transmissão (*Manual* ou *Automático*).
  * **Seleção Múltipla de Opcionais:** Lista estruturada de checkboxes (Airbag, Alarme, Ar Condicionado, Câmera de Ré, Assistente de Pista, Keyless, Central Multimídia, Bancos de Couro).
  * **Upload de Imagens:** Input do tipo arquivo com suporte à seleção múltipla (`multiple`) e restrição de formatos (`image/png, image/jpeg`).
  * **Design Elevado (Card Flutuante):** Estilo inspirado no Google Forms, com faixa de topo colorida, aba indicativa e cartão centralizado com sombra suave.
* **Tecnologias:** HTML5 Form Controls, CSS3 (Estilização de inputs, pseudo-classes de foco e hover, layout responsivo).

---

### 14. Newsletter com Alternância de Tema (Dark/Light)
> 📂 **Diretório:** `hospedar_site/`

Página de captura de e-mails para newsletter com sistema de alternância entre tema claro e escuro implementado via variáveis CSS nativas.

* **Funcionalidades Principais:**
  * **Dark / Light Mode Toggle:** Mecanismo reativo acionado por botão que aplica ou remove o atributo `data-tema="escuro"` no elemento raiz `<html>`, alternando instantaneamente as variáveis CSS de cor de fundo, textos e bordas.
  * **Ano Automático no Rodapé:** Preenchimento dinâmico do ano vigente via JavaScript (`new Date().getFullYear()`).
  * **Design Minimalista:** Cartão focado em conversão e garantia de privacidade ("Sem Spam").
* **Tecnologias:** HTML5, CSS3 (Variáveis CSS / Custom Properties, Grid, Transições de cor), JavaScript Vanilla (Manipulação de atributos de DOM).

---

### 15. Página de Login com Revelação Dinâmica de Senha
> 📂 **Diretório:** `loginsenha/`

Tela de autenticação projetada com foco em usabilidade (UX), acessibilidade digital e prevenção de erros na digitação de credenciais.

* **Funcionalidades Principais:**
  * **Toggle de Visibilidade de Senha:** Botão interativo com ícone do olho que alterna instantaneamente o atributo do campo entre `type="password"` (oculto) e `type="text"` (visível), com troca dinâmica de emoji (👁️ / 🙈).
  * **Acessibilidade Digital (A11y):** Atualização dinâmica do atributo `aria-label` para leitores de tela ("Mostrar senha" / "Esconder senha").
  * **Estética Visual Atraente:** Fundo com imagem temática, cartão centralizado com cantos arredondados de 30px e botão com degradê em tons de azul e relevo tridimensional.
* **Tecnologias:** HTML5, CSS3 (Flexbox, Linear Gradient, Efeitos de relevo 3D), JavaScript Vanilla (Eventos de clique e manipulação de atributos).

---

### 16. Catálogo e Bula de Medicamentos
> 📂 **Diretório:** `nocoesbasicasessenciais/`

Vitrine digital informativa com catálogo de medicamentos, dosagens e orientações terapêuticas em grade de cartões.

* **Funcionalidades Principais:**
  * **Cards Informativos de Produtos:** Fotografia da embalagem, badge de categoria terapêutica (ex.: *Analgésico e Antitérmico*), nome comercial, indicação médica e botão de acesso à bula.
  * **Barra de Navegação Sticky:** Menu fixo no topo com logotipo e links institucionais.
  * **Layout Flexível em Grid:** Organização adaptável que se ajusta automaticamente à resolução da tela.
* **Tecnologias:** HTML5, CSS3 (Flexbox, Badges, Sombras suaves e efeitos hover de elevação).

---

### 17. Fundamentos Essenciais de HTML5
> 📂 **Diretório:** `basico.html/`

Projeto didático de referência fundamental para compreensão e consolidação das regras estruturais do padrão W3C para desenvolvimento web.

* **Funcionalidades Principais:**
  * **Estrutura Base de Documento:** Declaração `<!DOCTYPE html>`, tag raiz `<html>` com idioma, `<head>` e `<body>`.
  * **Metatags Fundamentais:** Codificação de caracteres `UTF-8`, configuração de `viewport` para responsividade, metatags de `description`, `keywords` e `author` para indexação em motores de busca (SEO).
  * **Hierarquia Tipográfica:** Emprego semântico correto dos níveis de títulos de `<h1>` a `<h6>` e formatação de parágrafos.
* **Tecnologias:** HTML5 Puro em conformidade com as diretrizes do W3C.

---

## 💻 Como Executar os Projetos

Por serem construídos com **tecnologias puras da web (Vanilla HTML, CSS e JavaScript)**, os projetos não dependem de gerenciadores de pacotes (`npm`, `yarn`) nem de ferramentas de compilação/build.

### Opção 1: Execução com Servidor Local (Recomendado)

O uso de um servidor local é altamente recomendado, principalmente para os projetos que realizam requisições assíncronas via `fetch` (**Planner**, **CriptoTracker** e **Gerador de QR Code**), evitando restrições de CORS:

1. Clone o repositório na sua máquina:
   ```bash
   git clone https://github.com/gc028498-cmyk/html.css.git
   ```
2. Abra a pasta do repositório no seu editor de código preferido (como o **VS Code**).
3. Instale a extensão **Live Server** no VS Code.
4. Clique com o botão direito sobre o arquivo `.html` do projeto desejado (ex.: `planner/index.html` ou `box-shadow-generator/index.html`) e selecione **"Open with Live Server"**.
5. O navegador abrirá automaticamente o projeto no endereço local (geralmente `http://127.0.0.1:5500`).

### Opção 2: Abertura Direta no Navegador

Para os projetos que não exigem chamadas de API externas:
1. Navegue até a pasta do projeto no explorador de arquivos do seu sistema operacional.
2. Dê um duplo clique no arquivo `index.html` correspondente para abri-lo diretamente em qualquer navegador moderno (Chrome, Edge, Firefox, Brave, Safari).

> 💡 **Nota sobre o Chatbot com IA no Planner (`planner/`):**
> O assistente de inteligência artificial utiliza a API local do [Ollama](https://ollama.ai/) com o modelo `gemma4`. Para testá-lo com seu modelo local:
> 1. Certifique-se de que o Ollama esteja em execução: `ollama run gemma4`
> 2. No próprio chat do Planner, clique no ícone de engrenagem ⚙️ para configurar a URL do servidor (padrão: `http://localhost:11434/api/chat` ou seu IP local) e testar a conexão com 1 clique.

---

## 📁 Estrutura do Repositório

```plaintext
├── arquivos/                      # 07. Gerador de QR Code com QRServer API
│   ├── css/style.css
│   ├── img/qrcode.gif
│   ├── js/scripts.js
│   └── index.html
├── basico.html/                   # 17. Fundamentos de marcação HTML e metatags
│   └── index.html
├── blog_projeto_html_semantico/   # 12. Blog de Aventuras com HTML5 Semântico e SEO
│   ├── css/styles.css
│   ├── img/
│   └── index.html
├── box-shadow-generator/          # 04. Gerador de Box Shadow CSS em POO com Clipboard API
│   ├── css/styles.css
│   ├── js/scripts.js
│   └── index.html
├── calculadora_imc/               # 05. Calculadora de IMC com Classificações da OMS
│   ├── css/styles.css
│   ├── js/scripts.js
│   └── index.html
├── clone_insta/                   # 10. Clone da interface web de Login do Instagram
│   ├── css/styles.css
│   ├── img/
│   └── index.html
├── devnotes/                      # 03. DevNotes: Bloco de Notas com LocalStorage & CSV
│   ├── css/styles.css
│   ├── js/scripts.js
│   └── index.html
├── ferramentadebuscadecripto/     # 02. CriptoTracker com CoinGecko REST API em tempo real
│   ├── cripto.css
│   ├── cripto.html
│   └── cripto.js
├── form_project/                  # 13. Formulário avançado para venda e anúncio de veículos
│   ├── index.html
│   └── style.css
├── gerador_de_senha/              # 06. Gerador de Senhas Seguras Customizáveis
│   ├── css/styles.css
│   ├── img/bg-form.jpg
│   ├── js/scripts.js
│   └── index.html
├── hdc_host/                      # 11. Landing page comercial da hDC Host com planos e serviços
│   ├── css/styles.css
│   ├── img/
│   └── index.html
├── hospedar_site/                 # 14. Newsletter com alternância de tema Dark/Light
│   ├── css/styles.css
│   ├── js/app.js
│   └── index.html
├── loginsenha/                    # 15. Login corporativo com alternância dinâmica de senha
│   ├── imagem-fundo.png
│   ├── imagem-fundo1.png
│   ├── index.html
│   └── style.css
├── nocoesbasicasessenciais/       # 16. Catálogo e vitrine de medicamentos em cards
│   ├── ache.png
│   ├── dorflex.png
│   ├── novalgina.jpeg
│   ├── paracetamol.png
│   ├── index.html
│   └── style.css
├── planner/                       # 01. Livro de Tarefas: CRUD Firebase, Dashboard & Chatbot IA
│   ├── index.html
│   ├── script.js
│   └── style.css
├── projeto_clone_sitedaapple/     # 09. Clone da página Apple iPhone 13 Pro com seletor de cores
│   ├── CSS/styles.css
│   ├── JS/scripts.js
│   ├── img/
│   └── index.html
├── tabuada/                       # 08. Gerador interativo de tabuada com DOMParser
│   ├── css/styles.css
│   ├── js/scripts.js
│   └── index.html
└── README.md                      # Documentação técnica completa do repositório
```

---

## 👨‍💻 Autor

Desenvolvido com dedicação por **Gabriel Carvalho**.

* **GitHub:** [@gc028498-cmyk](https://github.com/gc028498-cmyk)
* **LinkedIn:** [Gabriel Carvalho de Oliveira](https://www.linkedin.com/in/gabriel-carvalho-de-oliveira-36394016a/)

---

<p align="center">
  ⭐ Se este repositório te ajudou nos seus estudos ou serviu de inspiração, deixe uma estrela no projeto!
</p>
