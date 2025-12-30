// background.js — Gravação + Contagem precisa com runQuery (compatível e funcional)

const PROJECT_ID = "lancadorchamados";
const COLLECTION = "chamados";
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // ==================== GRAVAÇÃO ====================
  if (request.action === 'gravarChamado') {
    (async () => {
      try {
        const body = {
          fields: Object.fromEntries(
            Object.entries(request.dados).map(([key, value]) => [
              key,
              { stringValue: value.toString() }
            ])
          )
        };

        const url = `${BASE_URL}/${COLLECTION}`;

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });

        if (!response.ok) {
          const errorText = await response.text();
          sendResponse({ success: false, error: errorText });
          return;
        }

        sendResponse({ success: true });
      } catch (err) {
        sendResponse({ success: false, error: err.message });
      }
    })();

    return true;
  }

  // ==================== CONTAGEM (via API Vercel/Neon) ====================
  if (request.action === 'contarChamados') {
    (async () => {
      try {
        const { analistaId, timestampInicio } = request;

        const response = await fetch('https://ecleticalancer.vercel.app/api/contadores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            analistaId: analistaId || 'desconhecido',
            timestampInicio: timestampInicio
          })
        });

        if (!response.ok) {
          console.error('Erro na API de contagem:', response.status, await response.text());
          sendResponse({ count: 0 });
          return;
        }

        const { count } = await response.json();
        console.log('Contagem retornada:', count);

        sendResponse({ count: count || 0 });
      } catch (err) {
        console.error('Exceção na contagem:', err);
        sendResponse({ count: 0 });
      }
    })();

    return true; // mantém canal aberto para resposta assíncrona
  }
});