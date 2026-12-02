(() => {
  /* =========================================================
     1. FLOATING GOLDEN STARDUST & CONFETTI BURSTS ON CANVAS
     ========================================================= */
  const canvas = document.getElementById('sparkle-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  const ambientParticles = [];
  const burstParticles = [];

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * Math.min(window.devicePixelRatio || 1, 2);
    canvas.height = height * Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(Math.min(window.devicePixelRatio || 1, 2), 0, 0, Math.min(window.devicePixelRatio || 1, 2), 0, 0);
  }

  function createAmbientParticles() {
    ambientParticles.length = 0;
    const count = Math.min(55, Math.max(26, Math.floor(width / 26)));
    for (let i = 0; i < count; i++) {
      ambientParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.9 + 0.6,
        vy: -(Math.random() * 0.28 + 0.08),
        vx: (Math.random() - 0.5) * 0.18,
        alpha: Math.random() * 0.65 + 0.15,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function launchGoldBurst(originX, originY, amount = 48) {
    const colors = ['#FFF6D6', '#F6DF9E', '#E7C267', '#D4A137', '#F9A8C4'];
    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6.2 + 1.8;
      burstParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: Math.random() * 0.014 + 0.01,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.2
      });
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    // Ambient golden stardust
    for (const p of ambientParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += 0.025;
      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 223, 158, ${twinkle.toFixed(3)})`;
      ctx.fill();
    }

    // Celebratory bursts
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.12; // gravity
      b.vx *= 0.985;
      b.rot += b.vRot;
      b.life -= b.decay;

      if (b.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.fillStyle = b.color;
      ctx.fillRect(-b.size / 2, -b.size / 2, b.size, b.size * 0.65);
      ctx.restore();
    }

    requestAnimationFrame(animateCanvas);
  }

  resizeCanvas();
  createAmbientParticles();
  requestAnimationFrame(animateCanvas);
  window.addEventListener('resize', () => {
    resizeCanvas();
    createAmbientParticles();
  });

  /* =========================================================
     2. SCROLL REVEAL OBSERVER
     ========================================================= */
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => observer.observe(el));

  /* =========================================================
     3. AUDIO (CUMPLEAÑOS VENEZOLANO + APLAUSOS) & CAKE CANDLES
     ========================================================= */
  const audioCumple = document.getElementById('audio-cumple');
  const audioAplausos = document.getElementById('audio-aplausos');
  const welcomeVeil = document.getElementById('welcome-veil');
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');

  const cakeBtn = document.getElementById('cake-btn');
  const cakeHintBtn = document.getElementById('cake-hint-btn');
  const bonusWish = document.getElementById('bonus-wish');

  let candlesBlown = false;
  let userMuted = false;
  let audioUnlocked = false;
  let fadeTimer = null;

  if (audioCumple) audioCumple.volume = 0.78;
  if (audioAplausos) audioAplausos.volume = 0.92;

  function dismissWelcomeVeil() {
    if (!welcomeVeil || !welcomeVeil.classList.contains('is-needed')) return;
    welcomeVeil.classList.add('is-hiding');
    launchGoldBurst(window.innerWidth / 2, window.innerHeight * 0.45, 55);
    setTimeout(() => {
      welcomeVeil.classList.remove('is-needed', 'is-hiding');
    }, 560);
  }

  function updateSoundUI(playing, labelText, iconText) {
    if (!soundToggleBtn) return;
    soundIcon.textContent = iconText;
    soundLabel.textContent = labelText;
    soundToggleBtn.classList.toggle('is-playing', playing);
    soundToggleBtn.classList.toggle('needs-unlock', !audioUnlocked && !userMuted);
  }

  function startCumpleSong() {
    if (!audioCumple || userMuted || candlesBlown) return;
    clearInterval(fadeTimer);
    audioCumple.volume = 0.78;
    const p = audioCumple.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        audioUnlocked = true;
        dismissWelcomeVeil();
        updateSoundUI(true, 'Cumpleaños Feliz 🎂', '🔊');
      }).catch(() => {
        // Browser blocked autoplay (standard on iOS/Android): show sleek 1-tap welcome veil
        if (welcomeVeil) welcomeVeil.classList.add('is-needed');
        updateSoundUI(false, 'Toca para música', '🎶');
      });
    }
  }

  function fadeOutCumpleAndApplaud() {
    clearInterval(fadeTimer);
    if (audioCumple && !audioCumple.paused) {
      fadeTimer = setInterval(() => {
        if (audioCumple.volume > 0.1) {
          audioCumple.volume = Math.max(0, audioCumple.volume - 0.14);
        } else {
          clearInterval(fadeTimer);
          audioCumple.pause();
          audioCumple.volume = 0.78;
        }
      }, 45);
    }
    if (audioAplausos && !userMuted) {
      audioAplausos.currentTime = 0;
      const pa = audioAplausos.play();
      if (pa && typeof pa.then === 'function') {
        pa.then(() => {
          audioUnlocked = true;
          updateSoundUI(true, '¡Bravooo! 👏', '🎉');
        }).catch(() => {});
      }
      audioAplausos.onended = () => {
        if (candlesBlown && !userMuted) {
          updateSoundUI(false, 'Deseo pedido ✨', '🎂');
        }
      };
    }
  }

  // Try autoplay on load + unlock automatically on very first tap/touch anywhere
  startCumpleSong();

  function unlockOnFirstGesture(e) {
    if (audioUnlocked) return;
    // Don't double-trigger if tapping the sound toggle or cake directly
    if (e.target && (e.target.closest('#sound-toggle-btn') || e.target.closest('#cake-btn') || e.target.closest('#cake-hint-btn'))) {
      return;
    }
    startCumpleSong();
  }

  if (welcomeVeil) {
    welcomeVeil.addEventListener('click', () => {
      audioUnlocked = true;
      userMuted = false;
      dismissWelcomeVeil();
      // Prime applause element silently for instant playback later on mobile
      if (audioAplausos) {
        audioAplausos.load();
      }
      startCumpleSong();
    });
  }

  ['click', 'touchend', 'keydown'].forEach((evt) => {
    document.addEventListener(evt, unlockOnFirstGesture, { passive: true });
  });

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      audioUnlocked = true;
      if (!audioCumple.paused || !audioAplausos.paused) {
        userMuted = true;
        clearInterval(fadeTimer);
        audioCumple.pause();
        audioAplausos.pause();
        updateSoundUI(false, 'En silencio', '🔇');
      } else {
        userMuted = false;
        if (candlesBlown) {
          // Replay celebration or restart song if she taps unmute after blowing candles
          candlesBlown = false;
          cakeBtn.classList.remove('is-blown');
          cakeHintBtn.textContent = '🎂 Toca el pastel para soplar las velitas';
        }
        startCumpleSong();
      }
    });
  }

  function toggleCandles() {
    candlesBlown = !candlesBlown;
    audioUnlocked = true;
    const rect = cakeBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.25;

    if (candlesBlown) {
      cakeBtn.classList.add('is-blown');
      cakeHintBtn.textContent = '✨ ¡Deseo de los 19 pedido! (Toca para encender otra vez)';
      launchGoldBurst(cx, cy, 75);
      fadeOutCumpleAndApplaud();
      if (bonusWish) {
        bonusWish.classList.add('highlight-pop');
        setTimeout(() => bonusWish.classList.remove('highlight-pop'), 2400);
      }
    } else {
      cakeBtn.classList.remove('is-blown');
      cakeHintBtn.textContent = '🎂 Toca el pastel para soplar las velitas';
      if (audioAplausos) {
        audioAplausos.pause();
        audioAplausos.currentTime = 0;
      }
      startCumpleSong();
      launchGoldBurst(cx, cy, 22);
    }
  }

  cakeBtn.addEventListener('click', toggleCandles);
  cakeHintBtn.addEventListener('click', toggleCandles);

  /* =========================================================
     4. PHOTO GALLERY LIGHTBOX WITH CAROUSEL NAVIGATION & SWIPE
     ========================================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const galleryCards = Array.from(document.querySelectorAll('.moment-card, .mini-polaroid'));
  let currentPhotoIdx = 0;

  function showLightboxAt(index) {
    if (!galleryCards.length) return;
    currentPhotoIdx = (index + galleryCards.length) % galleryCards.length;
    const card = galleryCards[currentPhotoIdx];
    const img = card.querySelector('img');
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = card.dataset.caption || '';
    lightbox.classList.add('is-active');
  }

  galleryCards.forEach((card, idx) => {
    card.addEventListener('click', () => showLightboxAt(idx));
  });

  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    showLightboxAt(currentPhotoIdx - 1);
  });

  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    showLightboxAt(currentPhotoIdx + 1);
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 45) {
      showLightboxAt(dx < 0 ? currentPhotoIdx + 1 : currentPhotoIdx - 1);
    }
  }, { passive: true });

  function closeLightbox() {
    lightbox.classList.remove('is-active');
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxAt(currentPhotoIdx - 1);
    if (e.key === 'ArrowRight') showLightboxAt(currentPhotoIdx + 1);
  });

  /* =========================================================
     5. ENVELOPE OPENING & TYPEWRITER MOTIVATIONAL LETTER
     ========================================================= */
  const LETTER_MESSAGE =
`¡Felices 19, mi querida Ichabela! ✨🎂

Hoy celebro la vida de una persona increíble que tengo la suerte enorme de tener como amiga. Gracias por ser una chica tan, pero tan alegre, capaz de iluminar hasta el día más gris con tus ocurrencias, y por ser una amiga tan fiel, leal e incondicional siempre.

Sé que el camino en la uni no es nada fácil, que a veces hay caídas, tropiezos, cansancio y momentos que pesan... pero hoy quiero recordarte con todo el corazón que NO TE RINDAS JAMÁS, Isabella. Una caída en la uni no define lo inteligente, valiente y capaz que eres; solo es impulso para levantarte con más fuerza y llegar lejísimos. Yo sé de todo lo que estás hecha y sé que vas a lograr cada meta que te propongas.

Te quiero muchísimo. Aquí voy a estar siempre firme para apoyarte, reírnos de todo y celebrar cada logro tuyo. ¡Disfruta tus 19 en grande! 💛✨`;

  const envelopeIntro = document.getElementById('envelope-intro');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');
  const cardSpread = document.getElementById('card-spread');
  const typewriterText = document.getElementById('typewriter-text');
  const typewriterCursor = document.getElementById('typewriter-cursor');
  const skipBtn = document.getElementById('skip-typewriter-btn');
  const replayBtn = document.getElementById('replay-letter-btn');

  let typingTimer = null;
  let charIndex = 0;

  function startTypewriter() {
    clearInterval(typingTimer);
    charIndex = 0;
    typewriterText.textContent = '';
    typewriterCursor.classList.remove('is-done');
    skipBtn.style.display = 'inline-block';

    typingTimer = setInterval(() => {
      if (charIndex < LETTER_MESSAGE.length) {
        typewriterText.textContent += LETTER_MESSAGE.charAt(charIndex);
        charIndex++;
      } else {
        clearInterval(typingTimer);
        typewriterCursor.classList.add('is-done');
        skipBtn.style.display = 'none';
      }
    }, 24);
  }

  function finishTypewriterImmediately() {
    clearInterval(typingTimer);
    typewriterText.textContent = LETTER_MESSAGE;
    charIndex = LETTER_MESSAGE.length;
    typewriterCursor.classList.add('is-done');
    skipBtn.style.display = 'none';
  }

  openEnvelopeBtn.addEventListener('click', () => {
    const rect = openEnvelopeBtn.getBoundingClientRect();
    launchGoldBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 70);

    envelopeIntro.classList.add('is-hidden');
    cardSpread.classList.add('is-open');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        cardSpread.classList.add('is-visible');
        startTypewriter();
        setTimeout(() => {
          cardSpread.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      });
    });
  });

  skipBtn.addEventListener('click', finishTypewriterImmediately);

  replayBtn.addEventListener('click', () => {
    launchGoldBurst(window.innerWidth / 2, window.innerHeight * 0.45, 55);
    startTypewriter();
  });
})();
