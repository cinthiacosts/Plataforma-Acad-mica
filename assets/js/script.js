const alunos = [
  "Alex Farias Bentes",
  "Andrei Silva dos Santos",
  "Angel Luis Rodriguez Vizcaino",
  "Arnaldo William Reis Trindade",
  "Breno Ferreira Ribeiro",
  "Carlos Gabriel Teixeira Nahmias Costa",
  "Claudio Matheus Mendes Gaia",
  "Daiene Ramires de Oliveira",
  "Daniel Castro Amurim",
  "Daniela Tatiane da Silva e Silva",
  "Emanuel Pinheiro da Cunha",
  "Flavia Tainara Fonseca da Cruz",
  "Gabriel Ferreira de Menezes",
  "Gabriel Ribeiro da Silva",
  "Hevelyn Oliveira das Chagas",
  "Henrique Paiva Araújo",
  "Hyago Juan Melo de Lima",
  "Isaac Aquino Guedes",
  "Jackeline Gonzaga Fioravante",
  "Janssen Josué Colares Braga",
  "Jefferson Costa da Silva",
  "Jhonata Brito Almeida",
  "Joao Victor da Silva Pequeno",
  "Joao Vitor Guterres da Silva",
  "Cinthia Raquel Ferreira da Costa"
];

const professores = [
  { nome: "Prof. Jackson Silva", disciplina: "Estrutura de Dados" },
  { nome: "Prof. Érico Borgonove", disciplina: "Programação Web Back-End" },
  { nome: "Profa. Maria Manfredo", disciplina: "Redes de Computadores" },
  { nome: "Prof. Francisco Neto", disciplina: "Projeto de Banco de Dados" },
  { nome: "Profa. Déborah Sisco", disciplina: "Projeto de Sistemas" },
  { nome: "Prof. Comunicação e Expressão", disciplina: "Comunicação e Expressão" },
  { nome: "Prof. Metodologia Científica", disciplina: "Metodologia Científica" },
  { nome: "Prof. Matemática Aplicada", disciplina: "Matemática Aplicada à Computação" }
];

let currentAluno = null;
let currentProfessor = null;

let avisos = [
  {
    titulo: "Apresentação Interdisciplinar",
    texto: "A apresentação será realizada no dia 05/05. Todos os integrantes devem participar da demonstração.",
    destino: "turma",
    aluno: null,
    professor: "Prof. Jackson Silva",
    data: new Date().toLocaleString("pt-BR")
  },
  {
    titulo: "Entrega de atividade",
    texto: "Enviar atividade de Redes de Computadores até amanhã às 23:59.",
    destino: "turma",
    aluno: null,
    professor: "Profa. Maria Manfredo",
    data: new Date().toLocaleString("pt-BR")
  }
];

let tarefas = [
  {
    titulo: "Lista de Exercícios 1",
    tipo: "Atividade",
    materia: "Estrutura de Dados",
    descricao: "Resolver os exercícios sobre vetores e matrizes.",
    prazo: "2026-04-25T23:59",
    professor: "Prof. Jackson Silva"
  },
  {
    titulo: "Trabalho de Back-End",
    tipo: "Trabalho",
    materia: "Programação Web Back-End",
    descricao: "Desenvolver uma tela de login responsiva com HTML, CSS e JavaScript.",
    prazo: "2026-04-27T22:00",
    professor: "Prof. Érico Borgonove"
  },
  {
    titulo: "Prova Bimestral",
    tipo: "Prova",
    materia: "Redes de Computadores",
    descricao: "Conteúdo: modelos de rede, topologias e protocolos.",
    prazo: "2026-04-22T19:00",
    professor: "Profa. Maria Manfredo"
  }
];

let mensagens = [
  {
    aluno: "Cinthia Raquel Ferreira da Costa",
    professor: "Prof. Jackson Silva",
    mensagem: "Professor, queria confirmar a data da apresentação.",
    horario: new Date().toLocaleString("pt-BR")
  }
];

document.addEventListener("DOMContentLoaded", () => {
  preencherSelects();
  atualizarEstatisticasHome();
  toggleAvisoDestino();
  renderTudo();
  iniciarLoading();
  addChatMessage("chatAlunoMensagens", "Olá. Sou o assistente acadêmico. Posso ajudar com estudos, tarefas e apresentação.", "bot");
  addChatMessage("chatProfessorMensagens", "Olá, professor. Posso ajudar com avisos, tarefas, mensagens e demonstração da plataforma.", "bot");
  ativarEnterNosChats();
});

function iniciarLoading() {
  const loading = document.getElementById("loadingScreen");
  setTimeout(() => {
    loading.classList.add("hide");
  }, 1800);
}

function ativarEnterNosChats() {
  const alunoInput = document.getElementById("chatAlunoInput");
  const professorInput = document.getElementById("chatProfessorInput");

  if (alunoInput) {
    alunoInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") enviarChatAluno();
    });
  }

  if (professorInput) {
    professorInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") enviarChatProfessor();
    });
  }
}

function preencherSelects() {
  const alunoSelect = document.getElementById("alunoSelect");
  const professorSelect = document.getElementById("professorSelect");
  const destinatarioProfessor = document.getElementById("destinatarioProfessor");
  const alunoDestinoAviso = document.getElementById("alunoDestinoAviso");
  const materiaTarefa = document.getElementById("materiaTarefa");

  if (alunoSelect) {
    alunoSelect.innerHTML = alunos.map(nome => `<option value="${nome}">${nome}</option>`).join("");
  }

  if (professorSelect) {
    professorSelect.innerHTML = professores.map(p => `<option value="${p.nome}">${p.nome} - ${p.disciplina}</option>`).join("");
  }

  if (destinatarioProfessor) {
    destinatarioProfessor.innerHTML = professores.map(p => `<option value="${p.nome}">${p.nome} - ${p.disciplina}</option>`).join("");
  }

  if (alunoDestinoAviso) {
    alunoDestinoAviso.innerHTML = alunos.map(nome => `<option value="${nome}">${nome}</option>`).join("");
  }

  if (materiaTarefa && professores.length > 0) {
    materiaTarefa.value = professores[0].disciplina;
  }
}

function atualizarEstatisticasHome() {
  const statAlunos = document.getElementById("statAlunos");
  const statProf = document.getElementById("statProf");

  if (statAlunos) statAlunos.textContent = alunos.length;
  if (statProf) statProf.textContent = professores.length;
}

function showLogin(tipo) {
  document.getElementById("loginAlunoCard").classList.add("hidden");
  document.getElementById("loginProfessorCard").classList.add("hidden");

  if (tipo === "aluno") {
    document.getElementById("loginAlunoCard").classList.remove("hidden");
  } else {
    document.getElementById("loginProfessorCard").classList.remove("hidden");
  }
}

function backHome() {
  document.getElementById("loginAlunoCard").classList.add("hidden");
  document.getElementById("loginProfessorCard").classList.add("hidden");
}

function loginAluno() {
  const nome = document.getElementById("alunoSelect").value;
  const senha = document.getElementById("alunoSenha").value;

  if (senha !== "123456") {
    alert("Senha inválida. Use a senha demonstrativa: 123456");
    return;
  }

  currentAluno = nome;
  currentProfessor = null;

  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("professorDashboard").classList.add("hidden");
  document.getElementById("alunoDashboard").classList.remove("hidden");

  document.getElementById("alunoNomeSidebar").textContent = nome;
  document.getElementById("alunoCursoSidebar").textContent = "ADS • 3º período";
  document.getElementById("alunoSaudacao").textContent = `Bem-vindo(a), ${nome}. Aqui você acompanha avisos, tarefas e mensagens.`;

  ativarPrimeiraAbaAluno();
  renderAluno();
}

function loginProfessor() {
  const nome = document.getElementById("professorSelect").value;
  const senha = document.getElementById("professorSenha").value;

  if (senha !== "123456") {
    alert("Senha inválida. Use a senha demonstrativa: 123456");
    return;
  }

  const professor = professores.find(p => p.nome === nome);

  currentProfessor = professor;
  currentAluno = null;

  document.getElementById("homeScreen").classList.add("hidden");
  document.getElementById("alunoDashboard").classList.add("hidden");
  document.getElementById("professorDashboard").classList.remove("hidden");

  document.getElementById("professorNomeSidebar").textContent = professor.nome;
  document.getElementById("professorDisciplinaSidebar").textContent = professor.disciplina;
  document.getElementById("professorSaudacao").textContent = `Bem-vindo(a), ${professor.nome}. Gerencie sua turma, avisos e atividades.`;

  const materiaInput = document.getElementById("materiaTarefa");
  if (materiaInput) materiaInput.value = professor.disciplina;

  ativarPrimeiraAbaProfessor();
  renderProfessor();
}

function logout() {
  currentAluno = null;
  currentProfessor = null;

  document.getElementById("homeScreen").classList.remove("hidden");
  document.getElementById("alunoDashboard").classList.add("hidden");
  document.getElementById("professorDashboard").classList.add("hidden");
  backHome();
}

function ativarPrimeiraAbaAluno() {
  document.querySelectorAll(".aluno-section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById("alunoInicio").classList.remove("hidden");

  document.querySelectorAll("#alunoSidebar .nav-btn").forEach((btn, index) => {
    btn.classList.remove("active");
    if (index === 0) btn.classList.add("active");
  });
}

function ativarPrimeiraAbaProfessor() {
  document.querySelectorAll(".prof-section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById("professorInicio").classList.remove("hidden");

  document.querySelectorAll("#professorSidebar .nav-btn").forEach((btn, index) => {
    btn.classList.remove("active");
    if (index === 0) btn.classList.add("active");
  });
}

function showAlunoSection(sectionId, btn) {
  document.querySelectorAll(".aluno-section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(sectionId).classList.remove("hidden");
  document.querySelectorAll("#alunoSidebar .nav-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  const sidebar = document.getElementById("alunoSidebar");
  if (window.innerWidth <= 1024 && sidebar) sidebar.classList.remove("open");
}

function showProfessorSection(sectionId, btn) {
  document.querySelectorAll(".prof-section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(sectionId).classList.remove("hidden");
  document.querySelectorAll("#professorSidebar .nav-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  const sidebar = document.getElementById("professorSidebar");
  if (window.innerWidth <= 1024 && sidebar) sidebar.classList.remove("open");
}

function toggleSidebar(id) {
  const sidebar = document.getElementById(id);
  if (sidebar) sidebar.classList.toggle("open");
}

document.addEventListener("click", function (e) {
  const alunoSidebar = document.getElementById("alunoSidebar");
  const professorSidebar = document.getElementById("professorSidebar");
  const menuButtons = document.querySelectorAll(".menu-btn");
  const clicouMenu = [...menuButtons].some(btn => btn.contains(e.target));

  if (!clicouMenu) {
    if (alunoSidebar && alunoSidebar.classList.contains("open") && !alunoSidebar.contains(e.target)) {
      alunoSidebar.classList.remove("open");
    }
    if (professorSidebar && professorSidebar.classList.contains("open") && !professorSidebar.contains(e.target)) {
      professorSidebar.classList.remove("open");
    }
  }
});

function toggleAvisoDestino() {
  const tipo = document.getElementById("tipoAviso");
  const box = document.getElementById("destinoAlunoBox");
  if (!tipo || !box) return;

  if (tipo.value === "individual") {
    box.classList.remove("hidden");
  } else {
    box.classList.add("hidden");
  }
}

function enviarAvisoProfessor() {
  if (!currentProfessor) return;

  const tipo = document.getElementById("tipoAviso").value;
  const aluno = document.getElementById("alunoDestinoAviso").value;
  const titulo = document.getElementById("tituloAviso").value.trim();
  const texto = document.getElementById("textoAviso").value.trim();

  if (!titulo || !texto) {
    alert("Preencha o título e o conteúdo do aviso.");
    return;
  }

  avisos.unshift({
    titulo,
    texto,
    destino: tipo,
    aluno: tipo === "individual" ? aluno : null,
    professor: currentProfessor.nome,
    data: new Date().toLocaleString("pt-BR")
  });

  document.getElementById("tituloAviso").value = "";
  document.getElementById("textoAviso").value = "";
  renderTudo();
  alert("Aviso enviado com sucesso.");
}

function cadastrarTarefaProfessor() {
  if (!currentProfessor) return;

  const titulo = document.getElementById("tituloTarefa").value.trim();
  const tipo = document.getElementById("tipoTarefa").value;
  const materia = document.getElementById("materiaTarefa").value.trim();
  const descricao = document.getElementById("descricaoTarefa").value.trim();
  const prazo = document.getElementById("prazoTarefa").value;

  if (!titulo || !materia || !descricao || !prazo) {
    alert("Preencha todos os campos da atividade.");
    return;
  }

  tarefas.unshift({
    titulo,
    tipo,
    materia,
    descricao,
    prazo,
    professor: currentProfessor.nome
  });

  document.getElementById("tituloTarefa").value = "";
  document.getElementById("descricaoTarefa").value = "";
  document.getElementById("prazoTarefa").value = "";
  renderTudo();
  alert("Atividade publicada com sucesso.");
}

function enviarMensagemAluno() {
  if (!currentAluno) return;

  const professor = document.getElementById("destinatarioProfessor").value;
  const texto = document.getElementById("mensagemAlunoTexto").value.trim();

  if (!texto) {
    alert("Digite uma mensagem.");
    return;
  }

  mensagens.unshift({
    aluno: currentAluno,
    professor,
    mensagem: texto,
    horario: new Date().toLocaleString("pt-BR")
  });

  document.getElementById("mensagemAlunoTexto").value = "";
  renderTudo();
  alert("Mensagem enviada.");
}

function renderTudo() {
  renderAluno();
  renderProfessor();
}

function renderAluno() {
  renderAlunoKPIs();
  renderTarefasAluno();
  renderAvisosAluno();
  renderMensagensAluno();
  renderColegasAluno();
}

function renderProfessor() {
  renderProfessorKPIs();
  renderAvisosProfessor();
  renderTarefasProfessor();
  renderMensagensProfessor();
  renderTurmaProfessor();
}

function renderAlunoKPIs() {
  const kpiAlunoTarefas = document.getElementById("kpiAlunoTarefas");
  const kpiAlunoAvisos = document.getElementById("kpiAlunoAvisos");
  const kpiAlunoProfessores = document.getElementById("kpiAlunoProfessores");

  if (kpiAlunoTarefas) kpiAlunoTarefas.textContent = tarefas.length;
  const avisosAluno = getAvisosDoAluno();
  if (kpiAlunoAvisos) kpiAlunoAvisos.textContent = avisosAluno.length;
  if (kpiAlunoProfessores) kpiAlunoProfessores.textContent = professores.length;
}

function renderProfessorKPIs() {
  const kpiProfTarefas = document.getElementById("kpiProfTarefas");
  const kpiProfAvisos = document.getElementById("kpiProfAvisos");
  const kpiProfMensagens = document.getElementById("kpiProfMensagens");

  if (!currentProfessor) {
    if (kpiProfTarefas) kpiProfTarefas.textContent = "0";
    if (kpiProfAvisos) kpiProfAvisos.textContent = "0";
    if (kpiProfMensagens) kpiProfMensagens.textContent = "0";
    return;
  }

  const tarefasProf = tarefas.filter(t => t.professor === currentProfessor.nome);
  const avisosProf = avisos.filter(a => a.professor === currentProfessor.nome);
  const mensagensProf = mensagens.filter(m => m.professor === currentProfessor.nome);

  kpiProfTarefas.textContent = tarefasProf.length;
  kpiProfAvisos.textContent = avisosProf.length;
  kpiProfMensagens.textContent = mensagensProf.length;
}

function getAvisosDoAluno() {
  if (!currentAluno) return [];
  return avisos.filter(a => a.destino === "turma" || a.aluno === currentAluno);
}

function renderTarefasAluno() {
  const resumo = document.getElementById("listaTarefasResumo");
  const completa = document.getElementById("listaTarefasCompleta");
  if (!resumo || !completa) return;

  const resumoItems = tarefas.slice(0, 3);
  resumo.innerHTML = resumoItems.length
    ? resumoItems.map(t => cardTarefa(t)).join("")
    : `<div class="list-item"><p>Nenhuma tarefa cadastrada no momento.</p></div>`;

  completa.innerHTML = tarefas.length
    ? tarefas.map(t => cardTarefa(t)).join("")
    : `<div class="list-item"><p>Nenhuma tarefa cadastrada no momento.</p></div>`;
}

function renderAvisosAluno() {
  const resumo = document.getElementById("listaAvisosResumo");
  const completa = document.getElementById("listaAvisosCompleta");
  if (!resumo || !completa) return;

  const avisosAluno = getAvisosDoAluno();
  const resumoItems = avisosAluno.slice(0, 3);

  resumo.innerHTML = resumoItems.length
    ? resumoItems.map(a => cardAviso(a)).join("")
    : `<div class="list-item"><p>Nenhum aviso recebido.</p></div>`;

  completa.innerHTML = avisosAluno.length
    ? avisosAluno.map(a => cardAviso(a)).join("")
    : `<div class="list-item"><p>Nenhum aviso recebido.</p></div>`;
}

function renderMensagensAluno() {
  const historico = document.getElementById("historicoMensagensAluno");
  if (!historico || !currentAluno) return;

  const minhasMensagens = mensagens.filter(m => m.aluno === currentAluno);
  historico.innerHTML = minhasMensagens.length
    ? minhasMensagens.map(m => `
      <div class="list-item">
        <h4>${m.professor}</h4>
        <p>${m.mensagem}</p>
        <small>${m.horario}</small>
      </div>
    `).join("")
    : `<div class="list-item"><p>Você ainda não enviou mensagens.</p></div>`;
}

function renderColegasAluno() {
  const lista = document.getElementById("listaColegas");
  if (!lista) return;

  lista.innerHTML = alunos.map(nome => `
    <div class="list-item">
      <h4>${nome}</h4>
      <p>Aluno matriculado na turma de demonstração.</p>
    </div>
  `).join("");
}

function renderAvisosProfessor() {
  const resumo = document.getElementById("listaAvisosProfessorResumo");
  const historico = document.getElementById("historicoAvisosProfessor");
  if (!resumo || !historico) return;

  if (!currentProfessor) {
    resumo.innerHTML = `<div class="list-item"><p>Faça login como professor para visualizar os avisos.</p></div>`;
    historico.innerHTML = `<div class="list-item"><p>Faça login como professor para visualizar o histórico.</p></div>`;
    return;
  }

  const avisosProf = avisos.filter(a => a.professor === currentProfessor.nome);
  const resumoItems = avisosProf.slice(0, 3);

  resumo.innerHTML = resumoItems.length
    ? resumoItems.map(a => cardAvisoProfessor(a)).join("")
    : `<div class="list-item"><p>Nenhum aviso enviado por você ainda.</p></div>`;

  historico.innerHTML = avisosProf.length
    ? avisosProf.map(a => cardAvisoProfessor(a)).join("")
    : `<div class="list-item"><p>Nenhum aviso enviado por você ainda.</p></div>`;
}

function renderTarefasProfessor() {
  const historico = document.getElementById("historicoTarefasProfessor");
  if (!historico) return;

  if (!currentProfessor) {
    historico.innerHTML = `<div class="list-item"><p>Faça login como professor para visualizar as atividades.</p></div>`;
    return;
  }

  const tarefasProf = tarefas.filter(t => t.professor === currentProfessor.nome);
  historico.innerHTML = tarefasProf.length
    ? tarefasProf.map(t => cardTarefa(t)).join("")
    : `<div class="list-item"><p>Você ainda não publicou atividades.</p></div>`;
}

function renderMensagensProfessor() {
  const resumo = document.getElementById("listaMensagensProfessorResumo");
  const tabela = document.getElementById("tabelaMensagensProfessor");
  if (!resumo || !tabela) return;

  if (!currentProfessor) {
    resumo.innerHTML = `<div class="list-item"><p>Faça login como professor para visualizar mensagens.</p></div>`;
    tabela.innerHTML = `<tr><td colspan="4">Faça login como professor para visualizar mensagens.</td></tr>`;
    return;
  }

  const mensagensProf = mensagens.filter(m => m.professor === currentProfessor.nome);
  const resumoItems = mensagensProf.slice(0, 3);

  resumo.innerHTML = resumoItems.length
    ? resumoItems.map(m => `
      <div class="list-item">
        <h4>${m.aluno}</h4>
        <p>${m.mensagem}</p>
        <small>${m.horario}</small>
      </div>
    `).join("")
    : `<div class="list-item"><p>Nenhuma mensagem recebida ainda.</p></div>`;

  tabela.innerHTML = mensagensProf.length
    ? mensagensProf.map(m => `
      <tr>
        <td>${m.aluno}</td>
        <td>${m.professor}</td>
        <td>${m.mensagem}</td>
        <td>${m.horario}</td>
      </tr>
    `).join("")
    : `<tr><td colspan="4">Nenhuma mensagem recebida ainda.</td></tr>`;
}

function renderTurmaProfessor() {
  const lista = document.getElementById("listaTurmaProfessor");
  if (!lista) return;

  lista.innerHTML = alunos.map(nome => `
    <div class="list-item">
      <h4>${nome}</h4>
      <p>Aluno cadastrado na turma de demonstração.</p>
    </div>
  `).join("");
}

function cardTarefa(t) {
  return `
    <div class="list-item">
      <h4>${t.titulo}</h4>
      <p><strong>Tipo:</strong> ${t.tipo}</p>
      <p><strong>Disciplina:</strong> ${t.materia}</p>
      <p>${t.descricao}</p>
      <small><strong>Prazo:</strong> ${formatarDataHora(t.prazo)} • <strong>Professor:</strong> ${t.professor}</small>
    </div>
  `;
}

function cardAviso(a) {
  const destinoTexto = a.destino === "turma" ? "Turma toda" : `Aluno: ${a.aluno}`;
  return `
    <div class="list-item">
      <h4>${a.titulo}</h4>
      <p>${a.texto}</p>
      <small><strong>Destino:</strong> ${destinoTexto} • <strong>Enviado por:</strong> ${a.professor} • <strong>Data:</strong> ${a.data}</small>
    </div>
  `;
}

function cardAvisoProfessor(a) {
  const destinoTexto = a.destino === "turma" ? "Turma toda" : `Aluno específico: ${a.aluno}`;
  return `
    <div class="list-item">
      <h4>${a.titulo}</h4>
      <p>${a.texto}</p>
      <small><strong>Destino:</strong> ${destinoTexto} • <strong>Data:</strong> ${a.data}</small>
    </div>
  `;
}

function formatarDataHora(valor) {
  if (!valor) return "-";
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return valor;
  return data.toLocaleString("pt-BR");
}

function addChatMessage(containerId, texto, tipo = "bot") {
  const container = document.getElementById(containerId);
  if (!container) return;

  const div = document.createElement("div");
  div.className = `chat-bubble ${tipo === "user" ? "chat-user" : "chat-bot"}`;
  div.textContent = texto;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function enviarChatAluno() {
  const input = document.getElementById("chatAlunoInput");
  if (!input) return;

  const texto = input.value.trim();
  if (!texto) return;

  addChatMessage("chatAlunoMensagens", texto, "user");
  const resposta = responderChatAluno(texto);

  setTimeout(() => {
    addChatMessage("chatAlunoMensagens", resposta, "bot");
  }, 350);

  input.value = "";
}

function enviarChatProfessor() {
  const input = document.getElementById("chatProfessorInput");
  if (!input) return;

  const texto = input.value.trim();
  if (!texto) return;

  addChatMessage("chatProfessorMensagens", texto, "user");
  const resposta = responderChatProfessor(texto);

  setTimeout(() => {
    addChatMessage("chatProfessorMensagens", resposta, "bot");
  }, 350);

  input.value = "";
}

function responderChatAluno(texto) {
  const t = texto.toLowerCase();

  if (t.includes("redes")) {
    return "Para Redes de Computadores, revise modelos de rede, topologias, protocolos e conceitos básicos de comunicação.";
  }

  if (t.includes("prova")) {
    return "As provas e avaliações aparecem na aba Tarefas e Prazos. Confira as datas e organize sua revisão com antecedência.";
  }

  if (t.includes("atividade") || t.includes("trabalho") || t.includes("tarefas")) {
    return `No momento existem ${tarefas.length} atividades cadastradas na plataforma. Veja os detalhes na aba Tarefas.`;
  }

  if (t.includes("aviso")) {
    const quantidade = currentAluno ? getAvisosDoAluno().length : 0;
    return `Você possui ${quantidade} avisos disponíveis no seu painel. Abra a aba Avisos Recebidos para ver todos.`;
  }

  if (t.includes("apresentação")) {
    return "Na apresentação, destaque login separado para aluno e professor, envio de avisos, cadastro de tarefas, mensagens internas e chatbot de apoio.";
  }

  if (t.includes("organização") || t.includes("estudar")) {
    return "Uma boa estratégia é separar por disciplina, priorizar os prazos mais próximos e revisar diariamente os avisos e tarefas.";
  }

  return "Posso ajudar com estudos, tarefas, avisos, apresentação do sistema e organização acadêmica.";
}

function responderChatProfessor(texto) {
  const t = texto.toLowerCase();

  if (t.includes("quantas tarefas") || t.includes("tarefas")) {
    const qtd = currentProfessor ? tarefas.filter(x => x.professor === currentProfessor.nome).length : 0;
    return `Você possui ${qtd} atividades cadastradas na sua área.`;
  }

  if (t.includes("quantos avisos") || t.includes("avisos")) {
    const qtd = currentProfessor ? avisos.filter(x => x.professor === currentProfessor.nome).length : 0;
    return `Você enviou ${qtd} avisos até agora.`;
  }

  if (t.includes("mensagens")) {
    const qtd = currentProfessor ? mensagens.filter(x => x.professor === currentProfessor.nome).length : 0;
    return `Há ${qtd} mensagens recebidas de alunos na sua área.`;
  }

  if (t.includes("turma")) {
    return `A turma de demonstração possui ${alunos.length} alunos cadastrados.`;
  }

  if (t.includes("apresentação") || t.includes("demo")) {
    return "Na demonstração, mostre primeiro o login, depois o envio de avisos, cadastro de atividades, visualização da turma, mensagens dos alunos e o chatbot.";
  }

  return "Posso informar dados sobre tarefas, avisos, mensagens, turma e orientar a demonstração do sistema.";
}
