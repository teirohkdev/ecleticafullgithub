// actions/auth.js — Gerencia login, popup e salva token para consultas autenticadas

function showLoginPopup(onSuccess) {
  const overlay = window.EXT.createElement('div', {
    id: 'login-overlay',
    style: 'position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.7);z-index:999999;display:flex;justify-content:center;align-items:center;'
  });

  overlay.innerHTML = `
    <div style="background:white;padding:30px;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.4);width:340px;position:relative;">
      <button id="close-login" style="position:absolute;top:10px;right:15px;background:none;border:none;font-size:28px;cursor:pointer;color:#aaa;">×</button>
      <h2 style="margin:0 0 20px;text-align:center;color:#333;">Login Required</h2>
      <input id="login-email" type="email" placeholder="Email" style="width:100%;padding:12px;margin:10px 0;border:1px solid #ccc;border-radius:8px;font-size:14px;">
      <input id="login-password" type="password" placeholder="Password" style="width:100%;padding:12px;margin:10px 0;border:1px solid #ccc;border-radius:8px;font-size:14px;">
      <button id="btn-login" style="width:100%;padding:14px;background:#1565c0;color:white;border:none;border-radius:8px;font-size:16px;font-weight:bold;cursor:pointer;margin-top:10px;">Login</button>
    </div>
  `;

  document.body.appendChild(overlay);

  const close = () => overlay.remove();

  overlay.addEventListener('click', e => {
    if (e.target === overlay) close();
  });

  overlay.querySelector('#close-login').onclick = close;

  document.addEventListener('keydown', function escHandler(e) {
    if (e.key === 'Escape') close();
  });

  overlay.querySelector('#btn-login').onclick = async () => {
    const email = overlay.querySelector('#login-email').value.trim();
    const password = overlay.querySelector('#login-password').value;

    if (!email || !password) {
      alert('Preencha email e senha');
      return;
    }

    try {
      const res = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyB9kom1-t9XE-kZHq07Jy0lin10-Jh0Q_4', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, returnSecureToken: true })
      });

      const data = await res.json();

      if (data.error) throw new Error(data.error.message);

      // Salva credenciais
      sessionStorage.setItem('authToken', data.idToken);
      sessionStorage.setItem('analistaEmail', email);

      // Token para consultas autenticadas no Firestore (leitura)
      sessionStorage.setItem('firestoreToken', data.idToken);

      close();

      // Atualiza contadores de atendimento
      if (typeof window.EXT.atualizarContadoresAtendimentos === 'function') {
        await window.EXT.atualizarContadoresAtendimentos();
      }

      // Executa callback (abre janela)
      if (typeof onSuccess === 'function') onSuccess();

    } catch (err) {
      alert('Erro de login: ' + err.message);
    }
  };
}

// Exporta globalmente
window.EXT = window.EXT || {};
window.EXT.showLoginPopup = showLoginPopup;