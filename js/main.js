(function () {
  'use strict';

  if (typeof AOS === 'undefined') {
    console.warn('[dataaos] AOS n\'a pas pu être chargé.');
    return;
  }

  const config = {
    duration: 800,
    offset: 50,
    once: false,           // permet de rejouer les animations
    easing: 'ease-out-cubic'
  };

  AOS.init(config);


  window.addEventListener('load', () => AOS.refresh());

  // --- Rejouer toutes les animations ---
  const replayBtn = document.getElementById('replay');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      window.scrollTo(0, 0);
      document.querySelectorAll('[data-aos]').forEach((el) => el.classList.remove('aos-animate'));
      requestAnimationFrame(() => AOS.refreshHard());
    });
  }

  // --- Activer / désactiver les animations ---
  const toggleBtn = document.getElementById('toggle');
  let animationsEnabled = true;
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      animationsEnabled = !animationsEnabled;
      document.body.classList.toggle('no-animations', !animationsEnabled);
      toggleBtn.textContent = animationsEnabled
        ? '⏸️ Désactiver les animations'
        : '▶️ Activer les animations';
      toggleBtn.setAttribute('aria-pressed', String(!animationsEnabled));
      if (animationsEnabled) AOS.refreshHard();
    });
  }

  // --- Changer la durée ---
  const durationSelect = document.getElementById('duration');
  if (durationSelect) {
    durationSelect.addEventListener('change', (e) => {
      config.duration = parseInt(e.target.value, 10);
      window.scrollTo(0, 0);
      document.querySelectorAll('[data-aos]').forEach((el) => el.classList.remove('aos-animate'));
      AOS.init(config);
      AOS.refreshHard();
    });
  }
})();