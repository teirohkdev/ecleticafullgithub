// utils/cache.js — Gerenciamento simples e seguro de cache via sessionStorage

// Recupera analistaEmail do sessionStorage (usado em múltiplos lugares)
function getAnalistaEmail() {
  const email = sessionStorage.getItem('analistaEmail');
  return email ? email.split('@')[0] : 'Carregando...';
}

// Atualiza o elemento de analista na janela
function updateAnalistaDisplay(janelaId) {
  const el = document.getElementById(`${janelaId}-analista`);
  if (el) {
    el.textContent = `Analista: ${getAnalistaEmail()}`;
  }
}

// Verifica se está autenticado
function isAuthenticated() {
  return !!sessionStorage.getItem('authToken');
}

// Exporta para uso global nos outros módulos
window.EXT = window.EXT || {};
window.EXT.getAnalistaEmail = getAnalistaEmail;
window.EXT.updateAnalistaDisplay = updateAnalistaDisplay;
window.EXT.isAuthenticated = isAuthenticated;

// Funções auxiliares para sessionStorage (caso precise expandir no futuro)
window.EXT.sessionSet = (key, value) => sessionStorage.setItem(key, value);
window.EXT.sessionGet = (key) => sessionStorage.getItem(key);
window.EXT.sessionRemove = (key) => sessionStorage.removeItem(key);