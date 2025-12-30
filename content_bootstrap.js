// content_bootstrap.js — Botão imortal + posição 100% fixa + drag suave + minimizados persistentes

function criarJanela() {
  if (window.EXT.janelasAtivas.size >= window.EXT.MAX_JANELAS) {
    alert(window.EXT.LANG.alertMaxJanelas);
    return;
  }

  let numeroFixo = 1;
  while (window.EXT.janelasAtivas.has(numeroFixo)) {
    numeroFixo++;
  }

  const janela = window.EXT.createTicketWindow(numeroFixo);
  window.EXT.janelasAtivas.set(numeroFixo, janela);
  window.EXT.attachTicketHandlers(janela, numeroFixo);
}

// ==================== BOTÃO LANCADOR + ÍCONE DRAG AO LADO ====================
let botaoLancador = null;
let dragIcon = null;
let containerMinimizados = null;
let isDragging = false;
let offsetX = 0;
let offsetY = 0;
let posLoaded = false; // flag para evitar recriação antes de carregar posição

function criarBotaoLancador() {
  // Evita recriação múltipla durante carregamento de posição
  if (posLoaded && document.getElementById('btn-lancador-final')) return;

  // Remove versões antigas
  if (botaoLancador && botaoLancador.parentNode) botaoLancador.remove();
  if (containerMinimizados && containerMinimizados.parentNode) containerMinimizados.remove();

  // Botão principal (tamanho 149x33px)
  botaoLancador = window.EXT.createElement('button', {
    id: 'btn-lancador-final',
    textContent: window.EXT.LANG.btnLancador,
    style: 'position:fixed;width:149px;height:33px;background: #1565c0;color:white;border:none;border-radius:6px;font-size:14px;font-weight:600;box-shadow:0 8px 25px rgba(21,109,192,0.4);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;z-index:999999;'
  });

  // Ícone de drag (dentro do botão, ao lado direito)
  dragIcon = window.EXT.createElement('span', {
    textContent: '↔',
    style: 'margin-left:8px;cursor:move;font-size:18px;user-select:none;opacity:0.9;flex-shrink:0;align-self:center;'
  });

  botaoLancador.appendChild(dragIcon);

  // Clique no botão (exceto no ícone) abre janela
  botaoLancador.onclick = (e) => {
    if (e.target === dragIcon || dragIcon.contains(e.target)) {
      return;
    }
    if (window.EXT.isAuthenticated()) {
      criarJanela();
    } else {
      window.EXT.showLoginPopup(criarJanela);
    }
  };

  // Container de minimizados
  containerMinimizados = window.EXT.createElement('div', { id: 'minimizados-container' });
  containerMinimizados.style.cssText = 'position:fixed;z-index:999998;max-width:220px;display:flex;flex-direction:column;gap:2px;';

  // Adiciona ao body
  document.body.appendChild(botaoLancador);
  document.body.appendChild(containerMinimizados);

  window.EXT.setMinimizadosContainer(containerMinimizados);

  // Posição padrão (direita inferior)
  botaoLancador.style.right = '20px';
  botaoLancador.style.bottom = '20px';

  containerMinimizados.style.right = '20px';
  containerMinimizados.style.bottom = '60px';

  // Carrega posição salva (única vez)
  chrome.storage.local.get('botaoPos', (result) => {
    if (result.botaoPos) {
      botaoLancador.style.left = result.botaoPos.left;
      botaoLancador.style.top = result.botaoPos.top;
      botaoLancador.style.right = 'auto';
      botaoLancador.style.bottom = 'auto';

      containerMinimizados.style.left = result.botaoPos.left;
      containerMinimizados.style.top = `${parseFloat(result.botaoPos.top) + 40}px`;
      containerMinimizados.style.right = 'auto';
      containerMinimizados.style.bottom = 'auto';
    }
    posLoaded = true; // marca como carregado
  });

  // ==================== DRAG AND DROP (apenas no ícone) ====================
  dragIcon.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDragging = true;
    const rect = botaoLancador.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    botaoLancador.style.transition = 'none';
    containerMinimizados.style.transition = 'none';
    botaoLancador.style.boxShadow = '0 12px 35px rgba(21,109,192,0.6)';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const newLeft = e.clientX - offsetX;
    const newTop = e.clientY - offsetY;

    botaoLancador.style.left = `${newLeft}px`;
    botaoLancador.style.top = `${newTop}px`;
    botaoLancador.style.right = 'auto';
    botaoLancador.style.bottom = 'auto';

    containerMinimizados.style.left = `${newLeft}px`;
    containerMinimizados.style.top = `${newTop + 40}px`;
    containerMinimizados.style.right = 'auto';
    containerMinimizados.style.bottom = 'auto';
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      botaoLancador.style.transition = 'all 0.2s';
      containerMinimizados.style.transition = 'all 0.2s';
      botaoLancador.style.boxShadow = '0 8px 25px rgba(21,109,192,0.4)';

      chrome.storage.local.set({
        botaoPos: {
          left: botaoLancador.style.left,
          top: botaoLancador.style.top
        }
      });
    }
  });

  // === REATIVA JANELAS MINIMIZADAS SALVAS ===
  window.EXT.janelasAtivas.forEach((janela, numero) => {
    if (janela.style.display === 'none') {
      const miniBtn = document.querySelector(`[data-janela-id="janela-erp-${numero}"]`);
      if (!miniBtn) {
        const rede = janela.querySelector(`#janela-erp-${numero}-rede`)?.value.trim() || '';
        const loja = janela.querySelector(`#janela-erp-${numero}-loja`)?.value.trim() || '';
        const miniText = (rede && loja) ? `${rede} - ${loja}` : `Chamado #${numero}`;

        const newMiniBtn = window.EXT.createElement('div', {
          dataset: { janelaId: `janela-erp-${numero}` },
          innerHTML: `<span>${miniText}</span><span style="font-size:16px;">↑</span>`,
          style: 'width:100%;background: #0e4d92;color:white;padding:5px 12px;margin:4px 0;border-radius:2px;font-size:12px;font-weight:500;cursor:pointer;display:flex;align-items:center;justify-content:space-between;box-shadow:0 2px 6px rgba(0,0,0,.15);'
        });

        newMiniBtn.onclick = () => {
          newMiniBtn.remove();
          janela.style.display = '';
          janela.style.top = '50%';
          janela.style.left = '50%';
          janela.style.transform = 'translate(-50%,-50%)';
        };

        containerMinimizados.appendChild(newMiniBtn);
      }
    }
  });
}

// Observer robusto (só recria se realmente necessário)
const observer = new MutationObserver(() => {
  if (!document.getElementById('btn-lancador-final')) {
    criarBotaoLancador();
  }
});

observer.observe(document.body, { childList: true, subtree: true });

window.addEventListener('load', criarBotaoLancador);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    setTimeout(criarBotaoLancador, 500);
  }
});

setTimeout(criarBotaoLancador, 1000);

// ==================== MENU NATIVO DO CHROME ====================
let selectedCustomerText = '';

document.addEventListener('mouseup', () => {
  const sel = window.getSelection().toString().trim();
  selectedCustomerText = (sel && sel.length > 2 && sel.length < 80) ? sel : '';

  chrome.runtime.sendMessage({
    action: 'atualizarSelecao',
    texto: selectedCustomerText
  });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'inserirNoCampoCliente') {
    let visibleId = null;
    for (let i = 1; i <= window.EXT.MAX_JANELAS; i++) {
      const w = document.getElementById(`janela-erp-${i}`);
      if (w && w.style.display !== 'none') {
        visibleId = `janela-erp-${i}`;
        break;
      }
    }
    if (!visibleId && window.EXT.janelasAtivas.size > 0) {
      const last = Math.max(...window.EXT.janelasAtivas.keys());
      visibleId = `janela-erp-${last}`;
    }
    if (visibleId) {
      const input = document.getElementById(`${visibleId}-nome-cliente`);
      if (input) {
        input.value = request.texto;
        input.focus();
      }
    }
  }
});