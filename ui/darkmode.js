// ui/darkmode.js — Versão corrigida: toggle funciona nos dois sentidos + robustez extra

function applyDarkMode(janela, enabled) {
  const content = janela.querySelector('.janela-content');
  if (!content) return;

  if (enabled) {
    janela.style.background = '#1a1a1a';
    content.style.background = '#1e1e1e';
    janela.style.color = '#e0e0e0';

    janela.querySelectorAll('label, h3, small').forEach(el => el.style.color = '#ffffff');

    janela.querySelectorAll('input, textarea, select').forEach(el => {
      el.style.backgroundColor = '#2d2d2d';
      el.style.color = '#ffffff';
      el.style.borderColor = '#555';
    });

    janela.querySelectorAll('[id$="-atend-hoje"], [id$="-atend-semana"], [id$="-atend-mes"]').forEach(el => {
      el.style.backgroundColor = '#2d2d2d';
      el.style.color = '#ffffff';
    });

    // Textos HOJE / SEMANA / MÊS (mais preciso: busca apenas os divs com texto exato)
    janela.querySelectorAll('div').forEach(div => {
      const text = div.textContent.trim();
      if (text === 'HOJE' || text === 'SEMANA' || text === 'MÊS') {
        div.style.color = '#ffffff';
      }
    });

    const header = janela.querySelector('.janela-header');
    if (header) {
      header.style.background = '#242424';
      header.style.color = '#fff';
    }

    // Placeholder escuro (remove anteriores para evitar duplicatas)
    document.querySelectorAll('style[data-dark-placeholder]').forEach(s => s.remove());
    const style = document.createElement('style');
    style.dataset.darkPlaceholder = 'true';
    style.textContent = `
      #${janela.id} input::placeholder,
      #${janela.id} textarea::placeholder {
        color: #aaa !important;
        opacity: 1;
      }
    `;
    document.head.appendChild(style);

  } else {
    // Restaura modo claro de forma mais completa
    janela.style.background = '#FFF';
    content.style.background = '';
    janela.style.color = '';

    // Remove estilos inline aplicados no dark mode
    janela.querySelectorAll('label, h3, small').forEach(el => el.style.color = '');
    janela.querySelectorAll('input, textarea, select').forEach(el => {
      el.style.backgroundColor = '';
      el.style.color = '';
      el.style.borderColor = '';
    });
    janela.querySelectorAll('[id$="-atend-hoje"], [id$="-atend-semana"], [id$="-atend-mes"]').forEach(el => {
      el.style.backgroundColor = '#f0f0f0';
      el.style.color = '';
    });

    // Restaura textos HOJE / SEMANA / MÊS
    janela.querySelectorAll('div').forEach(div => {
      const text = div.textContent.trim();
      if (text === 'HOJE' || text === 'SEMANA' || text === 'MÊS') {
        div.style.color = '';
      }
    });

    const header = janela.querySelector('.janela-header');
    if (header) {
      header.style.background = '';
      header.style.color = '';
    }

    // Remove TODOS os placeholders custom (não só os da janela atual)
    document.querySelectorAll('style[data-dark-placeholder]').forEach(s => s.remove());
  }
}

function createDarkToggle(janela, janelaId) {
  const content = janela.querySelector('.janela-content');
  if (!content) return;

  content.style.position = 'relative';

  const toggle = window.EXT.createElement('div', {
    title: 'Modo escuro',
    style: 'position:absolute;bottom:16px;right:20px;width:52px;height:28px;background:#444;border-radius:50px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.3);transition:background 0.3s;display:flex;align-items:center;padding:0 4px;z-index:999;'
  });

  const ball = window.EXT.createElement('div', {
    style: 'width:22px;height:22px;background:white;border-radius:50%;transition:transform 0.3s;box-shadow:0 2px 4px rgba(0,0,0,0.3);'
  });

  const icon = window.EXT.createElement('span', {
    textContent: '🌙',
    style: 'font-size:14px;margin-left:28px;pointer-events:none;'
  });

  toggle.appendChild(ball);
  toggle.appendChild(icon);
  content.appendChild(toggle);

  // Estado salvo ao carregar
  const savedDark = sessionStorage.getItem(`dark_${janelaId}`) === 'true';
  if (savedDark) {
    applyDarkMode(janela, true);
    ball.style.transform = 'translateX(24px)';
    toggle.style.background = '#1565c0';
    icon.textContent = '☀️';
  }

  // Clique alterna corretamente
  toggle.onclick = () => {
    // Detecta estado atual pela cor de fundo (mais confiável que includes em alguns casos)
    const isCurrentlyDark = janela.style.background === '#1a1a1a' || janela.style.background === 'rgb(26, 26, 26)';
    const newDarkState = !isCurrentlyDark;

    applyDarkMode(janela, newDarkState);
    sessionStorage.setItem(`dark_${janelaId}`, newDarkState);

    // Atualiza visual do toggle
    ball.style.transform = newDarkState ? 'translateX(24px)' : 'translateX(0)';
    toggle.style.background = newDarkState ? '#1565c0' : '#444';
    icon.textContent = newDarkState ? '☀️' : '🌙';
  };
}

// Exporta globalmente
window.EXT = window.EXT || {};
window.EXT.applyDarkMode = applyDarkMode;
window.EXT.createDarkToggle = createDarkToggle;