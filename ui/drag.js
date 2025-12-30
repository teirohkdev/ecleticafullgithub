// ui/drag.js — Sistema de drag (arrastar) completo e suave para as janelas

function enableDrag(janela) {
  const header = janela.querySelector('.janela-header');
  if (!header) return;

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  header.addEventListener('mousedown', (e) => {
    // Ignora cliques em botões (min/close)
    if (e.target.tagName === 'BUTTON') return;

    isDragging = true;
    offsetX = e.clientX - janela.getBoundingClientRect().left;
    offsetY = e.clientY - janela.getBoundingClientRect().top;
    janela.style.transition = 'none';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    janela.style.left = `${e.clientX - offsetX}px`;
    janela.style.top = `${e.clientY - offsetY}px`;
    janela.style.transform = 'none';
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      janela.style.transition = '';
    }
  });
}

// Exporta globalmente
window.EXT = window.EXT || {};
window.EXT.enableDrag = enableDrag;