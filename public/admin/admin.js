(function () {
  'use strict';

  const loginView = document.getElementById('login-view');
  const editorView = document.getElementById('editor-view');
  const loginForm = document.getElementById('login-form');
  const usernameInput = document.getElementById('username');
  const pw = document.getElementById('pw');
  const loginErr = document.getElementById('login-err');
  const kvWarn = document.getElementById('kv-warn');
  const textarea = document.getElementById('content');
  const saveBtn = document.getElementById('save');
  const loadDefaultsBtn = document.getElementById('load-defaults');
  const saveMsg = document.getElementById('save-msg');
  const logoutBtn = document.getElementById('logout');

  let defaults = null;

  async function checkStatus() {
    const r = await fetch('/api/auth/status');
    const d = await r.json();
    if (d.ok) showEditor();
    else showLogin();
    if (!d.kv) kvWarn.hidden = false;
  }

  function showLogin() { loginView.hidden = false; editorView.hidden = true; }
  function showEditor() { loginView.hidden = true; editorView.hidden = false; loadContent(); }

  async function loadContent() {
    const r = await fetch('/api/content');
    const d = await r.json();
    if (d && d.content) {
      textarea.value = JSON.stringify(d.content, null, 2);
    } else {
      // fall back to built-in defaults fetched from a static file if present
      if (!defaults) {
        try {
          const rd = await fetch('/content.default.json');
          if (rd.ok) defaults = await rd.json();
        } catch {}
      }
      textarea.value = defaults ? JSON.stringify(defaults, null, 2) : '{\n  "en": {},\n  "fa": {}\n}';
    }
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginErr.hidden = true;
    const r = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: usernameInput ? usernameInput.value : '', password: pw.value }),
    });
    const d = await r.json();
    if (d && d.ok) { pw.value = ''; showEditor(); }
    else loginErr.hidden = false;
  });

  saveBtn.addEventListener('click', async () => {
    saveMsg.hidden = true;
    let parsed;
    try { parsed = JSON.parse(textarea.value); }
    catch (e) { showMsg('Invalid JSON: ' + e.message, false); return; }
    const r = await fetch('/api/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed),
    });
    const d = await r.json();
    if (r.ok && d && d.ok) showMsg('Saved.', true);
    else showMsg((d && d.error) || 'Save failed.', false);
  });

  loadDefaultsBtn.addEventListener('click', async () => {
    if (!defaults) {
      try {
        const rd = await fetch('/content.default.json');
        if (rd.ok) defaults = await rd.json();
      } catch {}
    }
    if (defaults) textarea.value = JSON.stringify(defaults, null, 2);
  });

  logoutBtn.addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    showLogin();
  });

  function showMsg(text, ok) {
    saveMsg.textContent = text;
    saveMsg.className = 'msg ' + (ok ? 'ok' : 'fail');
    saveMsg.hidden = false;
  }

  checkStatus();
})();
