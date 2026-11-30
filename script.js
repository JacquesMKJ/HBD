// ========== CONFIG (English) ==========
const messages = [
  { image: "WhatsApp Image 2026-11-29 at 18.13.38.jpeg", text: "You are my favorite, Le S" },
  { image: "WhatsApp Image 2026-11-29 at 18.13.38 (1).jpeg", text: "You deserve everything beautiful" },
  { image: "WhatsApp Image 2026-11-29 at 18.13.38 (2).jpeg", text: "I love you today and always" },
  { image: "WhatsApp Image 2026-11-29 at 18.13.38 (3).jpeg", text: "Every moment with you is magic" },
  { image: "WhatsApp Image 2026-11-29 at 18.13.38 (4).jpeg", text: "As sweet as chocolate" },
  { image: "WhatsApp Image 2026-11-29 at 18.13.38 (5).jpeg", text: "You light up all my days" }
];

const finalMessages = [
  "I love you so much, Le S! 💖",
  "Because you deserve everything beautiful in this world ✨",
  "You are the most special person I know 👑"
];

// ========== ELEMENTS ==========
const giftBox = document.getElementById('giftBox');
const lid = document.getElementById('lid');
const giftScene = document.getElementById('giftScene');
const albumScene = document.getElementById('albumScene');
const albumGrid = document.getElementById('albumGrid');
const finalMessage = document.getElementById('finalMessage');
const heartsBtn = document.getElementById('heartsBtn');
const backBtn = document.getElementById('backBtn');
const heartsBg = document.getElementById('heartsBg');
const balloonsContainer = document.getElementById('balloons');
const confettiCanvas = document.getElementById('confetti');
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const ctx = confettiCanvas.getContext('2d');

let opened = false;
let flippedCount = 0;
let musicUnavailable = false;

// ========== BACKGROUND MUSIC ==========
function updateMusicButton() {
  if (musicUnavailable) {
    musicToggle.textContent = 'Music unavailable';
    musicToggle.setAttribute('aria-label', 'Background music unavailable');
    return;
  }

  const isPlaying = !backgroundMusic.paused;
  musicToggle.textContent = isPlaying ? '⏸️ Pause music' : '🎵 Play music';
  musicToggle.setAttribute('aria-label', isPlaying ? 'Pause background music' : 'Play background music');
  musicToggle.setAttribute('aria-pressed', String(isPlaying));
}

function playBackgroundMusic() {
  backgroundMusic.play().then(updateMusicButton).catch((error) => {
    if (error.name === 'NotAllowedError') {
      updateMusicButton();
      return;
    }

    musicUnavailable = true;
    updateMusicButton();
    console.error('Background music could not be played:', error);
  });
}

musicToggle.addEventListener('click', () => {
  if (backgroundMusic.paused) {
    playBackgroundMusic();
  } else {
    backgroundMusic.pause();
    updateMusicButton();
  }
});

backgroundMusic.addEventListener('play', updateMusicButton);
backgroundMusic.addEventListener('pause', updateMusicButton);
backgroundMusic.addEventListener('error', () => {
  musicUnavailable = true;
  updateMusicButton();
  console.error('Background music file could not be loaded.');
});

playBackgroundMusic();

// ========== BACKGROUND HEARTS ==========
function createBackgroundHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = ['💖', '💗', '💕', '💓', '💞'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (9 + Math.random() * 10) + 's';
    heart.style.animationDelay = Math.random() * 9 + 's';
    heart.style.fontSize = (15 + Math.random() * 18) + 'px';
    heartsBg.appendChild(heart);
  }
}

// ========== OPEN GIFT ==========
giftBox.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  if (backgroundMusic.paused) playBackgroundMusic();
  document.getElementById('hint').style.opacity = '0';

  // Open lid with nice 3D motion
  lid.classList.add('open');
  giftBox.classList.add('opened');

  // Balloons
  createBalloons();

  // Confetti explosion
  burstConfetti(100);

  // Transition to album
  setTimeout(() => {
    giftScene.style.transition = 'opacity 0.9s ease';
    giftScene.style.opacity = '0';
    setTimeout(() => {
      giftScene.style.display = 'none';
      albumScene.classList.remove('hidden');
      albumScene.style.opacity = '0';
      albumScene.style.transition = 'opacity 0.9s ease';
      setTimeout(() => albumScene.style.opacity = '1', 40);
      buildAlbum();
    }, 900);
  }, 3000);
});

backBtn.addEventListener('click', () => {
  albumScene.style.transition = 'opacity 0.4s ease';
  albumScene.style.opacity = '0';

  setTimeout(() => {
    albumScene.classList.add('hidden');
    albumScene.style.opacity = '';
    albumScene.style.transition = '';

    giftScene.style.display = '';
    giftScene.style.opacity = '0';
    lid.classList.remove('open');
    giftBox.classList.remove('opened');
    balloonsContainer.replaceChildren();
    document.getElementById('hint').style.opacity = '';

    requestAnimationFrame(() => {
      giftScene.style.transition = 'opacity 0.4s ease';
      giftScene.style.opacity = '1';
    });

    setTimeout(() => {
      giftScene.style.opacity = '';
      giftScene.style.transition = '';
      opened = false;
    }, 450);
  }, 400);
});

// ========== BALLOONS ==========
function createBalloons() {
  const emojis = ['🎈', '🎀', '💖', '💗', '🎈', '✨', '💕', '🎁'];
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.textContent = emojis[i % emojis.length];
    b.style.left = (5 + Math.random() * 90) + '%';
    b.style.animationDelay = (Math.random() * 1.1) + 's';
    b.style.animationDuration = (3.2 + Math.random() * 2.2) + 's';
    balloonsContainer.appendChild(b);
  }
}

// ========== ALBUM ==========
function buildAlbum() {
  albumGrid.replaceChildren();
  flippedCount = 0;
  finalMessage.textContent = '';
  finalMessage.classList.remove('show');

  messages.forEach((msg) => {
    const card = document.createElement('div');
    card.className = 'flip-card';
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-front">${msg.image ? `<img src="${msg.image}" alt="A beautiful photo of Stecy">` : msg.emoji}</div>
        <div class="flip-card-back">${msg.text}</div>
      </div>
    `;
    card.addEventListener('click', () => {
      if (card.classList.contains('flipped')) return;
      card.classList.add('flipped');
      flippedCount++;

      if (flippedCount === 1) {
        finalMessage.textContent = finalMessages[0];
        finalMessage.classList.add('show');
      } else if (flippedCount === 3) {
        finalMessage.textContent = finalMessages[1];
      } else if (flippedCount === 6) {
        finalMessage.textContent = finalMessages[2];
        burstConfetti(40);
      }
    });
    albumGrid.appendChild(card);
  });
}

// ========== HEARTS BUTTON ==========
heartsBtn.addEventListener('click', () => {
  for (let i = 0; i < 45; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = ['💖', '💗', '💕', '💓', '💞', '💘'][Math.floor(Math.random() * 6)];
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.fontSize = (22 + Math.random() * 28) + 'px';
      heart.style.animationDuration = (3.5 + Math.random() * 4) + 's';
      heart.style.opacity = '0.95';
      heartsBg.appendChild(heart);
      setTimeout(() => heart.remove(), 8500);
    }, i * 70);
  }
  burstConfetti(70);
});

// ========== CONFETTI ==========
function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const confettiPieces = [];

function burstConfetti(count = 90) {
  const colors = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb', '#ffffff', '#ff85a2', '#ffdeeb', '#ff9ecd'];
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 80,
      size: 5 + Math.random() * 9,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2.2 + Math.random() * 4.5,
      speedX: -2.5 + Math.random() * 5,
      rotation: Math.random() * 360,
      rotSpeed: -6 + Math.random() * 12
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  for (let i = confettiPieces.length - 1; i >= 0; i--) {
    const p = confettiPieces[i];
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotSpeed;
    p.speedY += 0.06;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.55);
    ctx.restore();

    if (p.y > confettiCanvas.height + 30) {
      confettiPieces.splice(i, 1);
    }
  }
  requestAnimationFrame(animateConfetti);
}

// ========== INIT ==========
createBackgroundHearts();
animateConfetti();
