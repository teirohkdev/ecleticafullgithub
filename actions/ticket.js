// actions/ticket.js — Lógica completa da janela + retrocompatibilidade analistaId

function attachTicketHandlers(janela, numeroFixo) {
  const id = janela.id;

  // Atualiza nome do analista
  window.EXT.updateAnalistaDisplay(id);

  // Dark mode toggle
  window.EXT.createDarkToggle(janela, id);

  // Drag
  window.EXT.enableDrag(janela);

  // Inputs principais
  const inputRede = document.getElementById(`${id}-rede`);
  const inputLoja = document.getElementById(`${id}-loja`);
  const inputCnpj = document.getElementById(`${id}-cnpj`);
  const inputNomeLoja = document.getElementById(`${id}-nome-loja`);
  const inputNomeCliente = document.getElementById(`${id}-nome-cliente`);

  // ==================== AUTOFILL ====================
  inputNomeLoja.addEventListener('change', () => {
    const loja = window.EXT.buscarLoja('', '', '', inputNomeLoja.value.trim());
    if (loja) {
      inputRede.value = loja.rede;
      inputLoja.value = loja.loja;
      inputCnpj.value = loja.cnpj;
    }
  });

  inputLoja.addEventListener('keydown', e => {
    if (e.key === 'Enter' && inputRede.value && inputLoja.value) {
      const loja = window.EXT.buscarLoja(inputRede.value, inputLoja.value);
      if (loja) {
        inputNomeLoja.value = loja.nome;
        inputCnpj.value = loja.cnpj;
      }
    }
  });

  inputCnpj.addEventListener('keydown', e => {
    if (e.key === 'Enter' && inputCnpj.value) {
      const loja = window.EXT.buscarLoja('', '', inputCnpj.value);
      if (loja) {
        inputRede.value = loja.rede;
        inputLoja.value = loja.loja;
        inputNomeLoja.value = loja.nome;
      }
    }
  });

  // ==================== MINIMIZE ====================
  janela.querySelector('.btn-min').onclick = () => {
    const rede = inputRede.value.trim();
    const loja = inputLoja.value.trim();
    const miniText = (rede && loja) ? `${rede} - ${loja}` : `Chamado #${numeroFixo}`;

    janela.style.display = 'none';

    const miniBtn = window.EXT.createElement('div', {
      dataset: { janelaId: id },
      innerHTML: `<span>${miniText}</span><span style="font-size:16px;">↑</span>`,
      style: 'width:100%;background:#0e4d92;color:white;padding:8px 12px;margin:4px 0;border-radius:6px;font-size:12px;font-weight:500;cursor:pointer;display:flex;align-items:center;justify-content:space-between;box-shadow:0 2px 6px rgba(0,0,0,.15);'
    });

    miniBtn.onclick = () => {
      miniBtn.remove();
      janela.style.display = '';
      janela.style.top = '50%';
      janela.style.left = '50%';
      janela.style.transform = 'translate(-50%,-50%)';
    };

    window.EXT.minimizadosContainer().appendChild(miniBtn);
  };

  // ==================== CLOSE ====================
  janela.querySelector('.btn-close').onclick = () => {
    document.querySelector(`[data-janela-id="${id}"]`)?.remove();
    janela.remove();
    window.EXT.janelasAtivas.delete(numeroFixo);
  };

  // ==================== SAVE ====================
  janela.querySelector('.btn-enviar').onclick = async () => {
    if (!window.EXT.validateRequired(id)) {
      alert('Preencha todos os campos obrigatórios (em vermelho)');
      return;
    }

    // Dados do analista
    const analistaEmail = sessionStorage.getItem('analistaEmail');
    const analistaNome = analistaEmail ? analistaEmail.split('@')[0] : 'Analista';
    const analistaId = window.EXT.getAnalistaId(analistaEmail) || 'desconhecido';

    const dados = {
      rede: inputRede.value.trim().toUpperCase(),
      loja: inputLoja.value.trim().toUpperCase(),
      cnpj: inputCnpj.value.trim(),
      nomeLoja: inputNomeLoja.value.trim(),
      nomeCliente: inputNomeCliente.value.trim(),
      motivoContato: document.getElementById(`${id}-motivo-contato`).value.trim(),
      oQueFoiFeito: document.getElementById(`${id}-o-que-foi-feito`).value.trim(),
      categoria: document.getElementById(`${id}-cat`).value || "Não informado",
      subcategoria: document.getElementById(`${id}-subcat`).value || "Não informado",
      status: document.getElementById(`${id}-status`).value || "Não informado",
      plataforma: document.getElementById(`${id}-plataforma`).value || "Não informado",
      analista: analistaNome,
      analistaId: analistaId,
      criadoEm: new Date().toISOString(),
    };

      try {
        const response = await fetch('https://ecleticalancer.vercel.app/api/chamados', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dados)
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Erro na API: ${response.status} - ${errorText}`);
        }

        const result = await response.json();
        console.log('Chamado salvo no Neon', result);

        // Limpa draft após gravação
        const clearDraft = () => {
          const keyPrefix = 'draft_motivo_oque_';
          const rede = inputRede.value.trim().toUpperCase();
          const loja = inputLoja.value.trim().toUpperCase();
          const key = `${keyPrefix}${rede}_${loja}`;
          chrome.storage.local.remove(key);
        };
        clearDraft();

        // Fecha janela
        janela.querySelector('.btn-close').click();

        // Atualiza contadores
        await window.EXT.atualizarContadoresAtendimentos();

        // Popup de sucesso com protocolo correto
        const protocolo = result.protocolo || result.codigo || `ID ${result.chamadoId}`;
        const popup = window.EXT.createElement('div', {
          innerHTML: `CHAMADO GRAVADO!<br><strong>${protocolo}</strong>`,
          style: 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#2e7d32;color:white;padding:30px 60px;border-radius:15px;font-size:20px;font-weight:bold;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.5);z-index:9999999;'
        });
        const closeBtn = window.EXT.createElement('button', {
          textContent: '×',
          style: 'position:absolute;top:10px;right:15px;background:none;border:none;color:white;font-size:30px;cursor:pointer;'
        });
        closeBtn.onclick = () => popup.remove();
        popup.appendChild(closeBtn);
        document.body.appendChild(popup);
        setTimeout(() => popup.remove(), 3000);

      } catch (err) {
        console.error('Erro ao gravar:', err);
        alert('Erro ao gravar chamado.\nDados copiados para clipboard.');
        navigator.clipboard.writeText(JSON.stringify(dados, null, 2));
      }
  };

  // ==================== ATUALIZA CONTADORES AO ABRIR JANELA ====================
  window.EXT.atualizarContadoresAtendimentos().catch(() => {});
}

// Exporta globalmente
window.EXT = window.EXT || {};
window.EXT.attachTicketHandlers = attachTicketHandlers;