/**
 * auth-header.js — MindSync
 * Drop this script at the bottom of EVERY page's <body>.
 * It reads the session from localStorage and swaps the
 * Login / Sign Up buttons with a user avatar + dropdown.
 *
 * Usage:  <script src="auth-header.js"></script>
 */

(function () {
  const session = JSON.parse(localStorage.getItem('ms_session') || 'null');

  // Expire check
  if (session && session.expires && Date.now() > session.expires) {
    localStorage.removeItem('ms_session');
    return;
  }

  if (!session) return; // not logged in — keep default buttons

  // Find the auth-buttons group inside .nav
  const authButtons = document.querySelector('.auth-buttons');
  if (!authButtons) return;

  const initials = session.avatar || (session.name ? session.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '?');
  const firstName = session.name ? session.name.split(' ')[0] : 'You';

  // Inject styles once
  if (!document.getElementById('ah-style')) {
    const style = document.createElement('style');
    style.id = 'ah-style';
    style.textContent = `
      .ah-wrap { position: relative; display: flex; align-items: center; gap: 12px; }
      .ah-greeting { font-size: 0.88rem; color: #555; font-weight: 500; }
      .ah-avatar-btn {
        width: 40px; height: 40px; border-radius: 50%;
        background: linear-gradient(135deg, #8e6bff, #c36bc4);
        color: white; font-weight: 700; font-size: 0.8rem;
        border: none; cursor: pointer; display: flex;
        align-items: center; justify-content: center;
        transition: 0.2s; box-shadow: 0 3px 10px rgba(142,107,255,0.3);
      }
      .ah-avatar-btn:hover { transform: scale(1.06); }
      .ah-dropdown {
        position: absolute; top: 52px; right: 0;
        background: white; border-radius: 16px;
        border: 1px solid rgba(0,0,0,0.08);
        box-shadow: 0 12px 40px rgba(0,0,0,0.12);
        min-width: 220px; overflow: hidden;
        opacity: 0; pointer-events: none;
        transform: translateY(8px);
        transition: opacity 0.2s, transform 0.2s;
        z-index: 999;
      }
      .ah-dropdown.open { opacity: 1; pointer-events: all; transform: translateY(0); }
      .ah-dd-header {
        padding: 18px 18px 14px;
        border-bottom: 1px solid rgba(0,0,0,0.06);
      }
      .ah-dd-name { font-weight: 700; font-size: 0.92rem; color: #1e1e2f; margin-bottom: 2px; }
      .ah-dd-email { font-size: 0.78rem; color: #aaa; }
      .ah-dd-item {
        display: flex; align-items: center; gap: 12px;
        padding: 12px 18px; font-size: 0.88rem; color: #444;
        text-decoration: none; cursor: pointer;
        transition: background 0.15s;
        background: none; border: none; width: 100%;
        font-family: 'DM Sans', sans-serif; text-align: left;
      }
      .ah-dd-item:hover { background: #f9f8ff; color: #8e6bff; }
      .ah-dd-item svg { width: 16px; height: 16px; flex-shrink: 0; opacity: 0.6; }
      .ah-dd-divider { height: 1px; background: rgba(0,0,0,0.06); margin: 4px 0; }
      .ah-dd-logout { color: #e05b7f !important; }
      .ah-dd-logout:hover { background: rgba(224,91,127,0.06) !important; }
    `;
    document.head.appendChild(style);
  }

  authButtons.innerHTML = `
    <div class="ah-wrap" id="ahWrap">
      <span class="ah-greeting">Hi, ${firstName}</span>
      <button class="ah-avatar-btn" id="ahAvatarBtn" onclick="toggleAhDropdown()" title="${session.name}">
        ${initials}
      </button>
      <div class="ah-dropdown" id="ahDropdown">
        <div class="ah-dd-header">
          <p class="ah-dd-name">${session.name}</p>
          <p class="ah-dd-email">${session.email}</p>
        </div>
        <a href="journal.html" class="ah-dd-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          My Journal
        </a>
        <a href="quiz.html" class="ah-dd-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Take a Quiz
        </a>
        <a href="personalstories.html" class="ah-dd-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          Community
        </a>
        <div class="ah-dd-divider"></div>
        <button class="ah-dd-item ah-dd-logout" onclick="ahLogout()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          Log Out
        </button>
      </div>
    </div>
  `;

  // Global functions
  window.toggleAhDropdown = function () {
    document.getElementById('ahDropdown').classList.toggle('open');
  };

  window.ahLogout = function () {
    localStorage.removeItem('ms_session');
    localStorage.setItem('ms_just_logged_out', '1');
    window.location.href = 'login.html';
  };

  // Close on outside click
  document.addEventListener('click', function (e) {
    const wrap = document.getElementById('ahWrap');
    if (wrap && !wrap.contains(e.target)) {
      const dd = document.getElementById('ahDropdown');
      if (dd) dd.classList.remove('open');
    }
  });
})();