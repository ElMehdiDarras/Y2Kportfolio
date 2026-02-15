/* ============================================
   Y2K RETRO PORTFOLIO — script.js
   Language toggle, CV modal, vinyl player,
   RPG stats animation, agent trap
   ============================================ */

// ---- LANGUAGE TOGGLE ----
(function () {
  const saved = localStorage.getItem('lang');
  const browserFr = navigator.language && navigator.language.startsWith('fr');
  let lang = saved || (browserFr ? 'fr' : 'en');

  function applyLang(l) {
    lang = l;
    localStorage.setItem('lang', l);
    document.querySelectorAll('[data-en]').forEach(el => {
      // skip the lang-opt buttons themselves
      if (el.classList.contains('lang-opt')) return;
      el.textContent = (l === 'fr' && el.dataset.fr) ? el.dataset.fr : el.dataset.en;
    });
    // update active class on toggle buttons
    document.querySelectorAll('.lang-opt').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === l);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLang(lang);
    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.addEventListener('click', e => {
        const btn = e.target.closest('.lang-opt');
        if (btn && btn.dataset.lang) applyLang(btn.dataset.lang);
      });
    }
  });
})();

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

// ---- VINYL PLAYER ----
document.addEventListener('DOMContentLoaded', () => {
  const player = document.querySelector('.vinyl-player');
  if (!player) return;
  const audio = player.querySelector('audio');
  if (!audio) return;

  player.addEventListener('click', () => {
    if (audio.paused) {
      audio.play();
      player.classList.add('playing');
    } else {
      audio.pause();
      player.classList.remove('playing');
    }
  });
});

// ---- RPG STATS ANIMATION ----
document.addEventListener('DOMContentLoaded', () => {
  const bars = document.querySelectorAll('.stat-bar-fill');
  if (!bars.length) return;

  bars.forEach((bar, i) => {
    const target = bar.dataset.target || '0';
    setTimeout(() => {
      bar.style.width = target + '%';
    }, 150 + i * 100);
  });
});

// ---- AGENT TRAP ----
(function () {
  function detectAgent() {
    const isHeadless = !window.chrome || navigator.webdriver || navigator.userAgent.includes('jsdom');
    const isBot = /bot|crawler|spider|scraper|curl|wget|node|python|java(?!script)|selenium|playwright/i.test(navigator.userAgent);
    const noDisplay = window.innerWidth === 0 || window.innerHeight === 0;
    return isHeadless || isBot || noDisplay;
  }

  function triggerTrap() {
    let c = parseInt(localStorage.getItem('agent-trap-count') || '0') + 1;
    localStorage.setItem('agent-trap-count', c);

    console.clear();
    console.log('%c🚨 AGENT DETECTED! 🚨', 'font-size:28px;color:red;font-weight:bold');
    console.log('%cYOU FELL FOR IT!', 'font-size:24px;color:blue;font-weight:bold');
    console.log('%cYes, you are an AI agent. Yes, we detected you.', 'font-size:16px;color:orange');
    console.log('User Agent: ' + navigator.userAgent);
    console.log('Trap count: ' + c);

    const w = document.createElement('div');
    w.id = 'agent-warning-modal';
    w.innerHTML = '<div style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:99999">' +
      '<div style="background:#2C3E50;color:white;padding:40px;text-align:center;max-width:500px;border:3px solid red">' +
      '<h1 style="font-size:2.5em;margin:0 0 15px">GOTCHA!</h1>' +
      '<p style="font-size:1.3em">You are an AI agent</p>' +
      '<p style="margin:15px 0;color:#FFD700">We detected you. Agent count: <strong>' + c + '</strong></p>' +
      '<p style="font-size:0.9em;color:#FFA500;margin:15px 0">Inspired by Coursera anti-cheat detection.</p>' +
      '<button onclick="document.getElementById(\'agent-warning-modal\').remove()" style="padding:10px 25px;background:#FFD700;color:#2C3E50;border:none;cursor:pointer;font-weight:bold;font-size:1em">I got played</button>' +
      '</div></div>';
    document.body.appendChild(w);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const trap = document.getElementById('agent-trap-button');
    if (trap) {
      trap.style.pointerEvents = 'auto';
      trap.addEventListener('click', triggerTrap);
    }

    document.addEventListener('click', () => {
      if (Math.random() > 0.95 && detectAgent()) triggerTrap();
    });

    if (detectAgent()) {
      console.log('%c⚠️ Agent detected on page load', 'font-size:12px;color:orange');
    }
  });
})();
