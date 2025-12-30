// ui/renderer.js v1.2

function createTicketWindow(numeroFixo) {
  const id = `janela-erp-${numeroFixo}`;

  const janela = window.EXT.createElement('div', {
    id,
    dataset: { numero: numeroFixo },
    style: `position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:820px;max-width:92vw;background:white;border:1px solid #ddd;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.3);z-index:999999;font-family:system-ui;overflow:hidden;user-select:none;box-sizing:border-box;`
  });

  const { LANG, listaNomesLojas } = window.EXT;

  // === LISTAS COMPLETAS ===
  const categorias = [
    'Aplicativos',
    'Caixa',
    'Central delivery',
    'Cloud',
    'Contato ativo',
    'Contrato',
    'EAD eclética',
    'Equipamentos',
    'ERP',
    'Erros',
    'Falta de comunicação',
    'Fiscal',
    'Instalação',
    'Integração delivery',
    'Integração motoqueiro',
    'Integração pagamentos',
    'Liberação de sistema',
    'Master',
    'Outras áreas',
    'Reinstalação',
    'Totens'
  ].sort();

  const plataformas = ['Chat', 'E-mail', 'Telegram', 'VoIP', 'WhatsApp'].sort();

  const statusList = [
    'Andamento',
    'Cliente não responde',
    'Finalizado com pendências',
    'Resolvido',
    'Transferido'
  ].sort();

  // Subcategorias para "Contrato" (exatos do print, com correção de duplicatas)
  const subcategoriaContrato = [
    'Alteração de licenças',
    'Cancelamento',
    'Desativar módulo'
  ].sort();

  // Subcategorias para "Aplicativos" (exatos do print)
  const subcategoriaAplicativos = [
    'E-Cardápio',
    'E-Garçom',
    'E-Motoboy',
    'Eletica ERP',
    'Fast Fila',
    'Maquina Ifood',
    'Monitor BI',
    'Olga Pay'
  ].sort();

  // Subcategorias para "Caixa"
  const subcategoriaCaixa = [
    'Conf. Ativar/Desativar pagamento',
    'Conf. Display/Monitor',
    'Conf. Impressão',
    'Conf. Tef/Balança',
    'Conf. Operacional',
    'Conf. Cupom fiscal',
    'Conf. Despacho',
    'Conf. Direcionamento de produtos',
    'Conf. Widget Ifood',
    'Conf. Cupons de operação',
    'Op. Abertura de turno',
    'Op. Delivery',
    'Op. Alteração e pedido',
    'Op. Cancelar cupom',
    'Op. Desbloqueio de pedido',
    'Op. Dispositivos móveis',
    'Op. Fast fila',
    'Op. Microterminal',
    'Op. Pendura',
    'Op. Produtos faltantes',
    'Op. Reimpressão de cupom',
    'Op. Sangria',
    'Op. Suprimento',
    'Op. Tef/Pinpad',
    'Op. Fechamento de turno',
    'Op. Submenu fiscais',
    'Op. Venda Balcão',
    'Op. Venda Comanda',
    'Op. Venda Delivery',
    'Op. Venda Encomenda',
    'Op. Venda Identificada',
    'Op. Venda Mesa',
    'Op. Venda Identificada'
  ].sort();

  // Subcategorias para "Central delivery"
  const subcategoriaCentralDelivery = [
    'Direcionar pedidos para Loja',
    'Dúvidas gerais',
    'Erro de Acesso',
    'Erro de Mapa',
    'Erro de Script',
    'Instalação',
    'Reinstalação',
    'Sincronização'
  ].sort();

  // Subcategorias para "Contato ativo"
  const subcategoriaContatoAtivo = [
    'Ajustes',
    'Orientações',
    'Análise Continua',
    'Retorno - Cliente',
    'Retorno - Eclética'
  ].sort();

  // Subcategorias para "Infraestrutura"
  const subcategoriaInfraestrutura = [
    'Computador',
    'Dúvidas gerais',
    'Equipamentos homologados',
    'Rede e internet'
  ].sort();

  // Subcategorias para "Equipamentos"
  const subcategoriaEquipamentos = [
    'AutoChef',
    'Balança',
    'Catraca',
    'Dispositivo Móvel',
    'Gaveta',
    'Impressora de Operação',
    'Leitor de Código de Barras',
    'Microterminal',
    'Pinpad',
    'SmartPOS',
    'Totem de auto-atendimento'
  ].sort();

  // Subcategorias para "ERP"
  const subcategoriaERP = [
    'Cadastro dúvidas',
    'Cadastro erros',
    'Cadastro solicitação',
    'Cadastro configuração',
    'Cadastro sugestão',
    'Comunicação dúvidas',
    'Comunicação erros',
    'Comunicação solicitação',
    'Comunicação configuração',
    'Comunicação sugestão',
    'Estatística dúvidas',
    'Estatística erros',
    'Estatística solicitação',
    'Estatística configuração',
    'Estatística sugestão',
    'Estoque dúvidas',
    'Estoque erros',
    'Estoque solicitação',
    'Estoque configuração',
    'Estoque sugestão',
    'Eventos dúvidas',
    'Eventos erros',
    'Eventos solicitação',
    'Eventos configuração',
    'Eventos sugestão',
    'Financeiro dúvidas',
    'Financeiro erros',
    'Financeiro solicitação',
    'Financeiro configuração',
    'Financeiro sugestão',
    'Relatórios dúvidas',
    'Relatórios erros',
    'Relatórios solicitação',
    'Relatórios configuração',
    'Relatórios sugestão',
    'Utilitários dúvidas',
    'Utilitários erros',
    'Utilitários solicitação',
    'Utilitários configuração',
    'Utilitários sugestão'
  ].sort();

  // Subcategorias para "Erros"
  const subcategoriaErros = [
    'Banco de dados',
    'Crystal Reports',
    'Hardware com falha',
    'IP do servidor ou Cloud',
    'Loja sem internet',
    'Serviço MySQL',
    'Sistema Windows',
    'Atualização eclética',
  ].sort();

  // Subcategorias para "Fiscal"
  const subcategoriaFiscal = [
    'Configuração',
    'Cópia de XML',
    'Sped',
    'Sintegra',
    'PAF',
    'Instabilidade Sefaz',
    'Analise',
    'Certificado',
    'Dispositivo'
  ].sort();

  // Subcategorias para "Instalação"
  const subcategoriaInstalacao = [
    'Inst. Loja estação',
    'Inst. Loja servidor',
    'Inst. Master estação',
    'Inst. Master servidor',
    'Inst. Painel de pedidos',
    'Inst. Outros apps'
  ].sort();

    // Subcategorias para "Integração delivery" (exatos dos prints)
  const subcategoriaIntegracaoDelivery = [
    '99Food',
    'Acorn',
    'Alloy',
    'Alphacode',
    'Anota AI',
    'App da Loja',
    'Cardapio Web',
    'Cheble',
    'Cimoni',
    'Cliente Fiel',
    'Delivery Direto',
    'Dionisio IA',
    'Fast Fila',
    'Go2Go',
    'Goomer GO',
    'Goomer Na Loja',
    'Hubster',
    'iFood',
    'JAXBus',
    'Keeta',
    'Lets Delivery',
    'Menuinu',
    'MeuCardapio.AI',
    'Natural Bot',
    'Neemo',
    'Nerpa',
    'Oby',
    'OnDeef',
    'Onyo',
    'Open Delivery',
    'Oracle (Compasso)',
    'Pedidos 10',
    'Rapipi',
    'Sabores Orgânicos',
    'Site da Loja',
    'Solution 4',
    'UberEats',
    'VoxOPad',
    'Voxline (WhatsApp)',
    'Watiz',
    'Woocommerce',
    'yooga'
  ].sort();

  // Subcategorias para "Integração motoqueiro"
  const subcategoriaIntegracaoMotoqueiro = [
    'Box Delivery',
    'Clube da Entrega',
    'Delivery Center',
    'Delivery Lab',
    'Entrega Facil',
    'Foody Delivery',
    'Husky',
    'Loggi',
    'Motu',
    'Norapido',
    'Pick n Go',
    'Play Delivery',
    'Rapido',
    'Sode (Soldados da Entrega)',
    'Taxi Machine',
    'Uber Direct'
  ].sort();

  // Subcategorias para "Integração pagamentos"
  const subcategoriaIntegracaoPagamentos = [
    'Cielo Lio',
    'Mercado Pago',
    'Shipay'
  ].sort();

  // Subcategorias para "Liberação de sistema"
  const subcategoriaLiberacaoSistema = [
    'Link de pagamento',
    'Loja contrato normal',
    'Loja contrato bloqueado',
    'Master contrato normal',
    'Master contrato bloqueado',
    'Dúvidas sobre liberação'
  ].sort();

  // Subcategorias para "Master"
  const subcategoriaMaster = [
    'Cadastro dúvidas',
    'Cadastro erros',
    'Cadastro sugestões',
    'Cadastro solicitações',
    'Cadastro configurações',
    'Analise de dados',
    'Migrar para individual',
    'Migrar para franquia',
    'Materiais dúvidas',
    'Materiais erros',
    'Materiais sugestões',
    'Materiais solicitações',
    'Materiais configurações',
    'Outros assuntos'
  ].sort();

  // Subcategorias para "Outras áreas"
  const subcategoriaOutrasAreas = [
    'Interno Financeiro',
    'Interno Marketing',
    'Interno Desenvolvimento',
    'Interno Implantação',
    'Interno Qualidade'
  ].sort();

  // Subcategorias para "Reinstalação"
  const subcategoriaReinstalacao = [
    'Reins. Loja estação',
    'Reins. Loja servidor',
    'Reins. Master estação',
    'Reins. Master servidor',
    'Reins. Painel de pedidos',
    'Reins. Outros apps'
  ].sort();

  // Subcategorias para "Totens"
  const subcategoriaTotens = [
    'Abrahão/OiMenu',
    'Cardápio Eletrônico',
    'Chega Já',
    'Get In',
    'Goomer',
    'Goomer Fast',
    'Olga',
    'Promokit QR Code - mesa',
    'Olub',
    'Totem Eclética',
    'Totem iFood',
    'VideoSoft'
  ].sort();

  // Subcategorias para "Falta de comunicação"
  const subcategoriaFaltaComunicacao = [
    'Cliente não responde'
  ].sort();

  // Subcategorias para "Cloud"
  const subcategoriaCloud = [
    'Migrar para cloud',
    'Indisponível',
    'TSPlus',
    'Loja sem conexão',
    'Migrar para local',
    'Turnos offline',
    'Configuração estação web'
  ].sort();

  // === FUNÇÃO CUSTOM DROPDOWN ===
  function initCustomDropdown(inputId, options, maxVisibleItems = 10) {
    const input = document.getElementById(inputId);
    if (!input) return;

    // Remove qualquer dropdown antigo
    const oldDropdowns = input.parentNode.querySelectorAll('div.custom-dropdown');
    oldDropdowns.forEach(el => el.remove());

    const dropdown = window.EXT.createElement('div', {
      className: 'custom-dropdown',
      style: 'position:absolute;left:0;right:0;background:white;border:1px solid #ddd;border-top:none;border-radius:0 0 7px 7px;max-height:220px;overflow-y:auto;box-shadow:0 8px 16px rgba(0,0,0,0.2);z-index:10;display:none;'
    });

    const itemHeight = 38;
    dropdown.style.maxHeight = `${maxVisibleItems * itemHeight + 10}px`;

    const updateOptions = (newOptions, filter = '') => {
      dropdown.innerHTML = '';
      const filtered = newOptions.filter(opt => opt.toLowerCase().includes(filter.toLowerCase()));
      filtered.forEach(opt => {
        const item = window.EXT.createElement('div', {
          textContent: opt,
          style: 'padding:9px 11px;cursor:pointer;'
        });
        item.onclick = () => {
          input.value = opt;
          dropdown.style.display = 'none';
          input.focus();
        };
        dropdown.appendChild(item);
      });
    };

    input.parentNode.style.position = 'relative';
    input.parentNode.appendChild(dropdown);

    input.addEventListener('focus', () => {
      updateOptions(options, input.value);
      dropdown.style.display = 'block';
    });

    input.addEventListener('input', () => {
      updateOptions(options, input.value);
      dropdown.style.display = 'block';
    });

    document.addEventListener('click', e => {
      if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = 'none';
      }
    });

    // Retorna função para atualização externa
    return updateOptions;
  }

  janela.innerHTML = `
    <div class="janela-header" style="background:#f8f9fa;padding:14px 20px;border-bottom:1px solid #eee;cursor:move;display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:15px;box-sizing:border-box;">
      <span>${LANG.ticketTitle}${numeroFixo}</span>
      <div>
        <button class="btn-min" style="background:none;border:none;font-size:20px;cursor:pointer;padding:0 12px;">–</button>
        <button class="btn-close" style="background:none;border:none;font-size:24px;cursor:pointer;color:#d32f2f;padding:0 10px;">×</button>
      </div>
    </div>

    <div class="janela-content" style="padding:20px;box-sizing:border-box;max-height:78vh;overflow-y:auto;overflow-x:hidden;font-family:system-ui,sans-serif;font-size:12px;color:#333;">

      <!-- TOP ROW -->
      <div style="display:flex;justify-content:space-between;align-items:end;margin-bottom:20px;gap:16px;">
        <div style="display:flex;gap:12px;flex:1;">
          <div style="flex:1;">
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelRede}</label>
            <input id="${id}-rede" maxlength="5" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;box-sizing:border-box;text-transform:uppercase;" placeholder="ex: 12345">
          </div>
          <div style="flex:1;">
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelLoja}</label>
            <input id="${id}-loja" maxlength="5" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;box-sizing:border-box;text-transform:uppercase;" placeholder="ex: 00123">
          </div>
          <div style="flex:1.6;">
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelCnpj}</label>
            <input id="${id}-cnpj" maxlength="18" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;box-sizing:border-box;" placeholder="00.000.000/0000-00">
          </div>
        </div>
        <div style="display:flex;gap:14px;align-items:center;font-size:11px;color:#555;white-space:nowrap;flex-shrink:0;">
          <div style="text-align:center;"><div>${LANG.atendHoje}</div><div id="${id}-atend-hoje" style="background:#f0f0f0;padding:5px 12px;border-radius:7px;margin-top:4px;font-weight:600;min-width:40px;">0</div></div>
          <div style="text-align:center;"><div>${LANG.atendSemana}</div><div id="${id}-atend-semana" style="background:#f0f0f0;padding:5px 12px;border-radius:7px;margin-top:4px;font-weight:600;min-width:40px;">0</div></div>
          <div style="text-align:center;"><div>${LANG.atendMes}</div><div id="${id}-atend-mes" style="background:#f0f0f0;padding:5px 12px;border-radius:7px;margin-top:4px;font-weight:600;min-width:40px;">0</div></div>
        </div>
      </div>

      <!-- MAIN GRID -->
      <div style="display:grid;grid-template-columns:1fr 255px;gap:24px;">
        <div style="display:flex;flex-direction:column;gap:16px;min-width:0;">
          <div>
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelNomeLoja}</label>
            <input list="${id}-datalist-lojas" id="${id}-nome-loja" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;box-sizing:border-box;" placeholder="Digite para pesquisar ou selecionar..." autocomplete="off">
            <datalist id="${id}-datalist-lojas">
              ${listaNomesLojas.map(nome => `<option value="${nome}"></option>`).join('')}
            </datalist>
          </div>
          <div>
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelNomeCliente}</label>
            <input id="${id}-nome-cliente" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;box-sizing:border-box;" placeholder="Digite ou selecione na conversa">
          </div>
          <div>
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelMotivoContato}</label>
            <textarea id="${id}-motivo-contato" rows="4" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;resize:vertical;font-size:12px;height:100px;box-sizing:border-box;"></textarea>
          </div>
          <div>
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelOqueFoiFeito}</label>
            <textarea id="${id}-o-que-foi-feito" rows="4" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;resize:vertical;font-size:12px;height:100px;box-sizing:border-box;"></textarea>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:15px;">
          <h3 style="margin:0;font-size:13px;font-weight:bold;color:#333;text-transform:uppercase;letter-spacing:0.6px;">${LANG.filtersTitle}</h3>

          <!-- CATEGORIA -->
          <div style="position:relative;">
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelCategoria}</label>
            <input id="${id}-cat" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;" placeholder="Digite para buscar...">
          </div>

          <!-- SUBCATEGORIA (dependente) -->
          <div style="position:relative;">
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelSubcategoria}</label>
            <input id="${id}-subcat" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;" placeholder="Selecione uma categoria primeiro">
          </div>

          <!-- STATUS -->
          <div style="position:relative;">
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelStatus}</label>
            <input id="${id}-status" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;" placeholder="Digite para buscar...">
          </div>

          <!-- PLATAFORMA -->
          <div style="position:relative;">
            <label style="display:block;margin-bottom:5px;font-weight:600;color:#444;text-transform:uppercase;font-size:11px;">${LANG.labelPlataforma}</label>
            <input id="${id}-plataforma" style="width:100%;padding:9px 11px;border:1px solid #ddd;border-radius:7px;font-size:12px;" placeholder="Digite para buscar...">
          </div>
        </div>
      </div>

      <div style="margin-top:32px;display:flex;justify-content:center;">
        <button class="btn-enviar" style="width:70%;max-width:574px;padding:17px;background:#1565c0;color:white;border:none;border-radius:30px;font-size:15px;font-weight:bold;cursor:pointer;letter-spacing:0.6px;box-sizing:border-box;">
          ${LANG.btnGravar}
        </button>
      </div>

      <div style="text-align:center;margin-top:16px;">
        <small id="${id}-analista" style="color:#777;font-size:10px;">
          Analista: Carregando...
        </small>
      </div>
    </div>
  `;
  document.body.appendChild(janela);

  // Inicializa dropdowns principais
  initCustomDropdown(`${id}-plataforma`, plataformas, 3);
  initCustomDropdown(`${id}-cat`, categorias, 10);
  initCustomDropdown(`${id}-status`, statusList, 10);

  // Subcategoria dependente
  const catInput = document.getElementById(`${id}-cat`);
  const subcatInput = document.getElementById(`${id}-subcat`);

  // Inicializa subcategoria vazia
  initCustomDropdown(`${id}-subcat`, [], 7);

  // Atualiza subcategoria ao mudar categoria
const updateSubcategoria = () => {
    const selectedCat = catInput.value.trim();
    let subcatOptions = [];

    if (selectedCat === 'Aplicativos') {
      subcatOptions = subcategoriaAplicativos;
    } else if (selectedCat === 'Contrato') {
      subcatOptions = subcategoriaContrato;
    } else if (selectedCat === 'Caixa') {
      subcatOptions = subcategoriaCaixa;
    } else if (selectedCat === 'Central delivery') {
      subcatOptions = subcategoriaCentralDelivery;
    } else if (selectedCat === 'Contato ativo') {
      subcatOptions = subcategoriaContatoAtivo;
    } else if (selectedCat === 'Infraestrutura') {
      subcatOptions = subcategoriaInfraestrutura;
    } else if (selectedCat === 'Equipamentos') {
      subcatOptions = subcategoriaEquipamentos;
    } else if (selectedCat === 'ERP') {
      subcatOptions = subcategoriaERP;
    } else if (selectedCat === 'Erros') {
      subcatOptions = subcategoriaErros;
    } else if (selectedCat === 'Fiscal') {
      subcatOptions = subcategoriaFiscal;
    }else if (selectedCat === 'Instalação') {
      subcatOptions = subcategoriaInstalacao;
    }else if (selectedCat === 'Integração delivery') {
      subcatOptions = subcategoriaIntegracaoDelivery;
    }else if (selectedCat === 'Integração motoqueiro') {
      subcatOptions = subcategoriaIntegracaoMotoqueiro;
    } else if (selectedCat === 'Integração pagamentos') {
      subcatOptions = subcategoriaIntegracaoPagamentos;
    }else if (selectedCat === 'Liberação de sistema') {
      subcatOptions = subcategoriaLiberacaoSistema;
    } else if (selectedCat === 'Master') {
      subcatOptions = subcategoriaMaster;
    }else if (selectedCat === 'Outras áreas') {
      subcatOptions = subcategoriaOutrasAreas;
    } else if (selectedCat === 'Reinstalação') {
      subcatOptions = subcategoriaReinstalacao;
    } else if (selectedCat === 'Totens') {
      subcatOptions = subcategoriaTotens;
    }else if (selectedCat === 'Falta de comunicação') {
      subcatOptions = subcategoriaFaltaComunicacao;
    }else if (selectedCat === 'Cloud') {
      subcatOptions = subcategoriaCloud;
    }
    subcatInput.value = '';
    const oldDropdown = subcatInput.parentNode.querySelector('div[style*="position:absolute"]');
    if (oldDropdown) oldDropdown.remove();
    initCustomDropdown(`${id}-subcat`, subcatOptions, 7);
  };

  catInput.addEventListener('input', updateSubcategoria);
  catInput.addEventListener('change', updateSubcategoria);
  catInput.addEventListener('blur', updateSubcategoria);

    // === REGRA RÍGIDA: subcategoria só válida se pertencer à categoria atual ===
  const enforceSubcategoryRule = () => {
    const catInput = document.getElementById(`${id}-cat`);
    const subcatInput = document.getElementById(`${id}-subcat`);

    if (!catInput || !subcatInput) return;

    // Lista de subcategorias válidas por categoria (mapeamento centralizado)
    const validSubcategories = {
      'Aplicativos': subcategoriaAplicativos,
      'Caixa': subcategoriaCaixa,
      'Central delivery': subcategoriaCentralDelivery,
      'Cloud': subcategoriaCloud,
      'Contato ativo': subcategoriaContatoAtivo,
      'Contrato': subcategoriaContrato,
      'Equipamentos': subcategoriaEquipamentos,
      'ERP': subcategoriaERP,
      'Erros': subcategoriaErros,
      'Fiscal': subcategoriaFiscal,
      'Instalação': subcategoriaInstalacao,
      'Integração delivery': subcategoriaIntegracaoDelivery,
      'Integração motoqueiro': subcategoriaIntegracaoMotoqueiro,
      'Integração pagamentos': subcategoriaIntegracaoPagamentos,
      'Liberação de sistema': subcategoriaLiberacaoSistema,
      'Master': subcategoriaMaster,
      'Outras áreas': subcategoriaOutrasAreas,
      'Reinstalação': subcategoriaReinstalacao,
      'Totens': subcategoriaTotens,
      'Falta de comunicação': subcategoriaFaltaComunicacao
    };

    // Função para validar e limpar subcategoria inválida
    const validateSubcategory = () => {
      const currentCat = catInput.value.trim();
      const currentSub = subcatInput.value.trim();

      if (currentSub === '') return; // vazio é permitido

      const allowedSubs = validSubcategories[currentCat] || [];

      if (!allowedSubs.includes(currentSub)) {
        subcatInput.value = '';
        // Opcional: feedback visual sutil
        subcatInput.style.borderColor = '#d32f2f';
        setTimeout(() => { subcatInput.style.borderColor = ''; }, 1500);
      }
    };

    // Valida ao mudar categoria ou subcategoria
    catInput.addEventListener('change', validateSubcategory);
    catInput.addEventListener('blur', validateSubcategory);
    subcatInput.addEventListener('change', validateSubcategory);
    subcatInput.addEventListener('blur', validateSubcategory);
  };

  // Aplica a regra rígida
  enforceSubcategoryRule();

  // === BOTÕES "RECUPERAR" e "RELATÓRIO" (em todas as janelas, sem duplicidade) ===
  const addButtonsToWindow = () => {
    // Container dos filtros da janela atual
    const filtersColumn = janela.querySelector('div[style*="flex-direction:column"]:last-child');
    if (!filtersColumn) return;

    // Evita duplicidade nesta janela específica
    if (filtersColumn.querySelector('.buttons-row-recover-report')) return;

    const buttonsRow = window.EXT.createElement('div', {
      className: 'buttons-row-recover-report',
      style: 'display:flex;gap:10px;margin-top:15px;'
    });

    // === BOTÃO RECUPERAR (draft) ===
    const recoverButton = window.EXT.createElement('button', {
      textContent: 'RECUPERAR',
      style: 'flex:1;padding:10px 16px;background:#bdc3c7;color:#7f8c8d;border:none;border-radius:6px;font-size:13px;font-weight:600;cursor:not-allowed;transition:all 0.3s;'
    });

    const setRecoverInactive = () => {
      recoverButton.style.backgroundColor = '#bdc3c7';
      recoverButton.style.color = '#7f8c8d';
      recoverButton.style.cursor = 'not-allowed';
    };

    const setRecoverActive = () => {
      recoverButton.style.backgroundColor = '#1565c0';
      recoverButton.style.color = 'white';
      recoverButton.style.cursor = 'pointer';
    };

    // === BOTÃO RELATÓRIO ===
    const reportButton = window.EXT.createElement('button', {
      textContent: 'Relatório',
      style: 'flex:1;padding:10px 16px;background:#bdc3c7;color:#7f8c8d;border:none;border-radius:6px;font-size:13px;font-weight:600;cursor:not-allowed;transition:all 0.3s;'
    });

    const setReportInactive = () => {
      reportButton.style.backgroundColor = '#bdc3c7';
      reportButton.style.color = '#7f8c8d';
      reportButton.style.cursor = 'not-allowed';
    };

    // Relatório inativo até implementação
    setReportInactive();
    reportButton.onclick = () => {
      alert('Tela de relatório em desenvolvimento');
    };

    // === DRAFT (Motivo + O que foi feito) ===
    const keyPrefix = 'draft_motivo_oque_';

    const getDraftKey = () => {
      const rede = document.getElementById(`${id}-rede`)?.value.trim().toUpperCase() || '';
      const loja = document.getElementById(`${id}-loja`)?.value.trim().toUpperCase() || '';
      if (!rede || !loja) return null;

      const lojaData = window.EXT.buscarLoja(rede, loja);
      if (!lojaData) return null;

      return `${keyPrefix}${rede}_${loja}`;
    };

    const motivoEl = document.getElementById(`${id}-motivo-contato`);
    const oqueEl = document.getElementById(`${id}-o-que-foi-feito`);

    // Auto-save
    const saveDraft = () => {
      const key = getDraftKey();
      if (!key) return;

      const draft = {
        motivo: motivoEl?.value || '',
        oque: oqueEl?.value || ''
      };

      chrome.storage.local.set({ [key]: draft });
    };

    if (motivoEl) motivoEl.addEventListener('input', saveDraft);
    if (oqueEl) oqueEl.addEventListener('input', saveDraft);

    // Carrega draft ao clicar
    recoverButton.onclick = () => {
      const key = getDraftKey();
      if (!key) return;

      chrome.storage.local.get([key], result => {
        const draft = result[key];
        if (draft) {
          if (motivoEl) motivoEl.value = draft.motivo || '';
          if (oqueEl) oqueEl.value = draft.oque || '';
          chrome.storage.local.remove(key);
          setRecoverInactive();
        }
      });
    };

    // Atualiza botão RECUPERAR
    const checkRecoverButton = () => {
      const key = getDraftKey();
      if (!key) {
        setRecoverInactive();
        return;
      }

      chrome.storage.local.get([key], result => {
        result[key] ? setRecoverActive() : setRecoverInactive();
      });
    };

    // Atualiza ao mudar Rede/Loja
    ['rede', 'loja'].forEach(sufix => {
      const el = document.getElementById(`${id}-${sufix}`);
      if (el) {
        el.addEventListener('change', checkRecoverButton);
        el.addEventListener('input', checkRecoverButton);
      }
    });

    // Monta linha
    buttonsRow.appendChild(recoverButton);
    buttonsRow.appendChild(reportButton);
    filtersColumn.appendChild(buttonsRow);

    // Estado inicial
    setRecoverInactive();
    checkRecoverButton();
  };

  addButtonsToWindow();
  
  // CODIGO PARA TAB + SPACE + ENTER NO DROPDOWN

  return janela;
}

// Exporta globalmente
window.EXT = window.EXT || {};
window.EXT.createTicketWindow = createTicketWindow;