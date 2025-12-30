// utils/validate.js — Validação centralizada dos campos obrigatórios

function validateRequired(janelaId, fields) {
  let hasError = false;
  const required = fields || [
    'rede',
    'loja',
    'nome-loja',
    'nome-cliente',
    'motivo-contato',
    'o-que-foi-feito',
    'cat',        
    'subcat',     
    'status',     
    'plataforma'   
  ];

  required.forEach(field => {
    const el = document.getElementById(`${janelaId}-${field}`);
    if (el && !el.value.trim()) {
      el.style.borderColor = '#e74c3c';
      el.style.boxShadow = '0 0 8px rgba(231,76,60,0.4)';
      hasError = true;
    } else if (el) {
      el.style.borderColor = '';
      el.style.boxShadow = '';
    }
  });

  return !hasError;
}

// Exporta para uso global
window.EXT = window.EXT || {};
window.EXT.validateRequired = validateRequired;