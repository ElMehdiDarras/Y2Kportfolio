/* ============================================
   Y2K RETRO PORTFOLIO — script.js v4.0
   Language dropdown, CV modal, music player,
   project modals
   ============================================ */

// ---- LANGUAGE SELECTOR (Injected via JS) ----
function changeLanguage(lang) {
  localStorage.setItem('language', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.tagName === 'OPTION') return;
    el.textContent = (lang === 'fr' && el.dataset.fr) ? el.dataset.fr : el.dataset.en;
  });
}

window.addEventListener('load', () => {
  // Inject the language selector into the page
  const wrapper = document.createElement('div');
  wrapper.className = 'language-selector';
  wrapper.innerHTML = '<select id="lang-dropdown"><option value="en"> English</option><option value="fr"> Français</option></select>';
  document.body.prepend(wrapper);

  const savedLang = localStorage.getItem('language') || 'en';
  const dropdown = document.getElementById('lang-dropdown');
  if (dropdown) {
    dropdown.value = savedLang;
    dropdown.addEventListener('change', (e) => changeLanguage(e.target.value));
  }
  changeLanguage(savedLang);
});

// ---- CV MODAL ----
document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.getElementById('cv-trigger');
  const backdrop = document.getElementById('cv-modal-backdrop');
  if (!trigger || !backdrop) return;

  trigger.addEventListener('click', e => {
    e.preventDefault();
    backdrop.classList.add('active');
  });

  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) backdrop.classList.remove('active');
  });

  const closeBtn = backdrop.querySelector('.close-btn');
  if (closeBtn) closeBtn.addEventListener('click', () => backdrop.classList.remove('active'));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') backdrop.classList.remove('active');
  });
});

// ---- MUSIC PLAYER ----
document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('player-audio');
  if (!audio) return;

  const playBtn = document.getElementById('play-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const stopBtn = document.getElementById('stop-btn');
  const rewindBtn = document.getElementById('rewind-btn');
  const forwardBtn = document.getElementById('forward-btn');
  const nowPlaying = document.getElementById('now-playing');
  const timeDisplay = document.getElementById('time-display');

  function fmt(sec) {
    if (isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function updateTime() {
    if (timeDisplay) {
      timeDisplay.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
    }
  }

  audio.addEventListener('loadedmetadata', updateTime);
  audio.addEventListener('timeupdate', updateTime);

  if (playBtn) playBtn.addEventListener('click', () => {
    audio.play();
  });

  if (pauseBtn) pauseBtn.addEventListener('click', () => {
    audio.pause();
  });

  if (stopBtn) stopBtn.addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
    updateTime();
  });

  if (rewindBtn) rewindBtn.addEventListener('click', () => {
    audio.currentTime = Math.max(0, audio.currentTime - 10);
  });

  if (forwardBtn) forwardBtn.addEventListener('click', () => {
    audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10);
  });
});

// ---- PROJECT MODALS ----
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(event) {
  if (event && event.target.classList.contains('modal')) {
    event.target.classList.remove('active');
    document.body.style.overflow = 'auto';
  } else if (!event) {
    document.querySelectorAll('.modal.active').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = 'auto';
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.active').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = 'auto';
  }
});
