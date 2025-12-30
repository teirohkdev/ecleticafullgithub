// engine.js — Centraliza constantes, estados, mapeamento de analistaId e contadores com períodos corretos

// ================================================
// ================== LANGUAGE CONFIG ==============
// ================================================
const LANG = {
  ticketTitle: "Chamado #",

  labelRede: "Rede",
  labelLoja: "Loja",
  labelCnpj: "CNPJ",

  labelNomeLoja: "Nome da loja",
  labelNomeCliente: "Nome do cliente",
  labelMotivoContato: "Motivo do contato",
  labelOqueFoiFeito: "O que foi feito",

  filtersTitle: "Filtros",
  labelCategoria: "Categoria",
  labelSubcategoria: "Sub Categoria",
  labelMotivo: "Motivo",
  labelStatus: "Status",
  labelPlataforma: "Plataforma",

  btnGravar: "SALVAR CHAMADO",
  btnGravado: "SALVO!",
  btnLancador: "LANCADOR",

  atendHoje: "HOJE",
  atendSemana: "SEMANA",
  atendMes: "MÊS",

  analistaLoading: "Analista: Carregando...",
  analistaLabel: "Analista:",

  alertMaxJanelas: "Máximo de 4 janelas atingido",
  alertLoginRequired: "Login necessário primeiro",
  alertErroGravar: "Erro ao salvar no Firebase.\nDados copiados para a área de transferência.",
  alertLoginErro: "Erro de login: ",

  menuAdicionarCliente: "Adicionar ao chamado",
};

// ================================================
// ================ LOCAL STORE DATABASE ===========
// ================================================
const lojasDB = {
  "1234500123": { rede: "12345", loja: "00123", cnpj: "12.345.678/0001-23", nome: "LOJA CENTRO SÃO PAULO" },
  "9876500543": { rede: "98765", loja: "00543", cnpj: "98.765.432/0001-54", nome: "LOJA SHOPPING MORUMBI" },
  "1111100001": { rede: "11111", loja: "00001", cnpj: "11.111.111/0001-00", nome: "LOJA MANAUS PLAZA" },
  "5555500002": { rede: "55555", loja: "00002", cnpj: "55.555.555/0001-22", nome: "LOJA RIO SUL" },
};

const listaNomesLojas = Object.values(lojasDB).map(l => l.nome);

// ================================================
// ================== ESTADOS GLOBAIS ==============
// ================================================
const MAX_JANELAS = 4;
const janelasAtivas = new Map();
let minimizadosContainer = null;

// ================================================
// =============== MAPEAMENTO ANALISTA ID ==========
// ================================================
const ANALISTA_MAP = {
  'adeildo@ecletica.com.br': '6904d943b9bb985bb8b81692',
  'alef@ecletica.com.br': '6904e81ad00b9b501e435393',
  'allan.silva@ecletica.com.br': '6904f49932688f331d89ac7f',
  'amom.soares@ecletica.com.br': '690614b43c7a13ec30acc91c',
  'andre.silva@ecletica.com.br': '6904df49df67f161392c82ac',
  'edlaine.silva@ecletica.com.br': '6904deafb8d902c5c6a9056c',
  'erick@ecletica.com.br': '6908db2fca66dc304bd4903f',
  'felipe@ecletica.com.br': '6904df0ce95b51b4fd744deb',
  'filipe.aguiar@ecletica.com.br': '6909efeb69e87c52bce99c86',
  'francisco.alecrim@ecletica.com.br': '6904db808bafedb3583b83bb',
  'francisco.montenegro@ecletica.com.br': '69063039c89283b0cedad827',
  'gabriel.congui@ecletica.com.br': '6904df09b8d902c5c6a90859',
  'guilherme.alecrim@ecletica.com.br': '6904fb7b8210a81413c4f0d9',
  'guilherme.azevedo@ecletica.com.br': '6908d24fde7b25b745f49b49',
  'guilherme@ecletica.com.br': '690893a3a3ab5b245e916e8e',
  'helen.rodrigues@ecletica.com.br': '69089718c290110657bf4466',
  'igor.oliveira@ecletica.com.br': '6904e913df67f161392cdd38',
  'isac.santos@ecletica.com.br': '6905fbda3a12fa75d3e0b711',
  'joao.dantas@ecletica.com.br': '6904df1f03bce76f7556504e',
  'leandro.araujo@ecletica.com.br': '69063124620c51228f90bfce',
  'lucas.ponce@ecletica.com.br': '690899d18df4e03043ad5ae5',
  'lucas@ecletica.com.br': '6904deae65b44134fd401ab8',
  'luiz.guilherme@ecletica.com.br': '6908d1d5c1ef43ccda365071',
  'marianne@ecletica.com.br': '6904def382af5254ecdd6ffe',
  'matheus.henrique@ecletica.com.br': '6904eed503bce76f7556ea9f',
  'paula.matos@ecletica.com.br': '6904df9d4244f4133090e4e8',
  'suellen.gaston@ecletica.com.br': '6904ded70622744072fb0e42',
  'talisson.silva@ecletica.com.br': '6905092465b44134fd41d4f1'
};

// ================================================
// =============== FUNÇÃO AUXILIAR BUSCAR LOJA =====
// ================================================
function buscarLoja(rede = '', loja = '', cnpj = '', nome = '') {
  if (!rede && !loja && !cnpj && !nome) return null;

  if (rede && loja) {
    const key = rede.padStart(5, '0').slice(0, 5) + loja.padStart(5, '0').slice(0, 5);
    if (lojasDB[key]) return lojasDB[key];
  }

  if (cnpj) {
    const clean = cnpj.replace(/\D/g, '');
    const found = Object.values(lojasDB).find(l => l.cnpj.replace(/\D/g, '') === clean);
    if (found) return found;
  }

  if (nome) {
    const found = Object.values(lojasDB).find(l => l.nome.toLowerCase() === nome.toLowerCase());
    if (found) return found;
  }

  return null;
}

// ================================================
// ============ CONTADORES DE ATENDIMENTO ==========
// ================================================
async function atualizarContadoresAtendimentos() {
  const analistaEmail = sessionStorage.getItem('analistaEmail');
  if (!analistaEmail) return;

  const analistaId = window.EXT.getAnalistaId(analistaEmail);
  if (!analistaId) return;

  const token = sessionStorage.getItem('firestoreToken');

  const now = new Date();

  // HOJE: início do dia atual (00:00:00 local)
  const hojeInicio = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();

  // SEMANA: início de 7 dias atrás
  const semanaInicio = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString();

  // MÊS: início de 30 dias atrás
  const mesInicio = new Date(now.getTime() - 29 * 24 * 60 * 60 * 1000).toISOString();

  const contar = async (timestampInicio) => {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage(
        { action: 'contarChamados', analistaId, timestampInicio, token },
        (response) => {
          resolve(response?.count || 0);
        }
      );
    });
  };

  const [hoje, semana, mes] = await Promise.all([
    contar(hojeInicio),
    contar(semanaInicio),
    contar(mesInicio)
  ]);

  // Atualiza todos os contadores nas janelas abertas
  document.querySelectorAll('[id$="-atend-hoje"]').forEach(el => el.textContent = hoje);
  document.querySelectorAll('[id$="-atend-semana"]').forEach(el => el.textContent = semana);
  document.querySelectorAll('[id$="-atend-mes"]').forEach(el => el.textContent = mes);
}

// ================================================
// =============== EXPORTS GLOBAIS =================
// ================================================
window.EXT = window.EXT || {};
window.EXT.LANG = LANG;
window.EXT.lojasDB = lojasDB;
window.EXT.listaNomesLojas = listaNomesLojas;
window.EXT.MAX_JANELAS = MAX_JANELAS;
window.EXT.janelasAtivas = janelasAtivas;
window.EXT.minimizadosContainer = () => minimizadosContainer;
window.EXT.setMinimizadosContainer = (container) => { minimizadosContainer = container; };
window.EXT.buscarLoja = buscarLoja;
window.EXT.ANALISTA_MAP = ANALISTA_MAP;
window.EXT.getAnalistaId = (email) => {
  if (!email) return null;
  return ANALISTA_MAP[email.toLowerCase()] || null;
};
window.EXT.atualizarContadoresAtendimentos = atualizarContadoresAtendimentos;