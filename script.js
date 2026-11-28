/**
 * Christmas Magic — Supanova Design Engine Edition Scripts
 * Modern Vanilla JS with Hardware-Accelerated Canvas & Web Audio API
 */

document.addEventListener('DOMContentLoaded', () => {
  initSnowCanvas();
  initConfettiCanvas();
  initCountdown();
  initWebAudioCarol();
  initTopSanta();
  initInteractiveTree();
  initGiftBox();
  initWishWall();
  initCardMaker();
  initScrollAnimations();
});

/* ==========================================================================
   1. HARDWARE-ACCELERATED SNOWFALL CANVAS
   ========================================================================== */
function initSnowCanvas() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const snowflakeCount = Math.min(140, Math.floor((width * height) / 9500));
  const snowflakes = [];
  let wind = 0;

  class Snowflake {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -10;
      this.radius = Math.random() * 2.4 + 0.8;
      this.speed = Math.random() * 1.3 + 0.6;
      this.opacity = Math.random() * 0.65 + 0.25;
      this.sway = Math.random() * 0.02 + 0.008;
      this.swayOffset = Math.random() * Math.PI * 2;
    }

    update() {
      this.swayOffset += this.sway;
      this.x += Math.sin(this.swayOffset) * 0.7 + wind;
      this.y += this.speed;

      if (this.y > height + 10 || this.x < -20 || this.x > width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
      if (this.radius > 2) {
        ctx.shadowBlur = 5;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.7)';
      } else {
        ctx.shadowBlur = 0;
      }
      ctx.fill();
    }
  }

  for (let i = 0; i < snowflakeCount; i++) {
    snowflakes.push(new Snowflake());
  }

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    const centerOffset = (e.clientX - width / 2) / (width / 2);
    wind = centerOffset * 0.5;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < snowflakes.length; i++) {
      snowflakes[i].update();
      snowflakes[i].draw();
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   2. HIGH-PERFORMANCE CONFETTI SYSTEM
   ========================================================================== */
let triggerConfetti = () => {};

function initConfettiCanvas() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  let particles = [];
  const palette = ['#ef4444', '#ffd700', '#10b981', '#38bdf8', '#f43f5e', '#ffffff'];

  class ConfettiParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 11 + 3;
      this.vx = Math.cos(angle) * velocity;
      this.vy = Math.sin(angle) * velocity - 3.5;
      this.gravity = 0.32;
      this.size = Math.random() * 9 + 5;
      this.color = palette[Math.floor(Math.random() * palette.length)];
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 10;
      this.opacity = 1;
      this.decay = Math.random() * 0.016 + 0.01;
    }

    update() {
      this.vx *= 0.98;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;
      this.opacity -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = Math.max(0, this.opacity);
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.65);
      ctx.restore();
    }
  }

  triggerConfetti = function (sourceX, sourceY) {
    const x = sourceX || width / 2;
    const y = sourceY || height / 2;
    for (let i = 0; i < 85; i++) {
      particles.push(new ConfettiParticle(x, y));
    }
  };

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].opacity <= 0) {
        particles.splice(i, 1);
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   3. CHRISTMAS D-DAY COUNTDOWN
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const msgEl = document.getElementById('countdown-message');

  function updateTimer() {
    const now = new Date();
    const currentYear = now.getFullYear();

    let target = new Date(currentYear, 11, 25, 0, 0, 0);

    if (now.getTime() > target.getTime() + 24 * 60 * 60 * 1000) {
      target = new Date(currentYear + 1, 11, 25, 0, 0, 0);
    }

    const diff = target.getTime() - now.getTime();

    if (diff <= 0 && diff > -24 * 60 * 60 * 1000) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      msgEl.textContent = '온 세상에 축복이 가득한 크리스마스 당일입니다. Merry Christmas!';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = String(d).padStart(2, '0');
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');

    msgEl.textContent = `설레는 성탄절까지 앞으로 ${d}일 남았습니다. 소중한 사람들과 따뜻한 온기를 나누세요.`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* ==========================================================================
   4. WEB AUDIO API CAROL SYNTHESIZER
   ========================================================================== */
let playChimeTone = () => {};
let playSantaSound = () => {};

function initWebAudioCarol() {
  let audioCtx = null;
  let isPlaying = false;
  let currentTimeout = null;
  let noteIndex = 0;

  const toggleBtn = document.getElementById('carol-toggle-btn');
  const statusText = document.getElementById('carol-status-text');
  const songSelect = document.getElementById('carol-select');

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  const notes = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
    C6: 1046.50, REST: 0
  };

  const songs = {
    jingle: [
      ['E5', 0.25], ['E5', 0.25], ['E5', 0.5],
      ['E5', 0.25], ['E5', 0.25], ['E5', 0.5],
      ['E5', 0.25], ['G5', 0.25], ['C5', 0.35], ['D5', 0.15], ['E5', 0.8],
      ['F5', 0.25], ['F5', 0.25], ['F5', 0.35], ['F5', 0.15],
      ['F5', 0.25], ['E5', 0.25], ['E5', 0.25], ['E5', 0.15], ['E5', 0.15],
      ['E5', 0.25], ['D5', 0.25], ['D5', 0.25], ['E5', 0.25], ['D5', 0.5], ['G5', 0.5],
      ['E5', 0.25], ['E5', 0.25], ['E5', 0.5],
      ['E5', 0.25], ['E5', 0.25], ['E5', 0.5],
      ['E5', 0.25], ['G5', 0.25], ['C5', 0.35], ['D5', 0.15], ['E5', 0.8],
      ['F5', 0.25], ['F5', 0.25], ['F5', 0.35], ['F5', 0.15],
      ['F5', 0.25], ['E5', 0.25], ['E5', 0.25], ['E5', 0.15], ['E5', 0.15],
      ['G5', 0.25], ['G5', 0.25], ['F5', 0.25], ['D5', 0.25], ['C5', 0.8],
      ['REST', 0.8]
    ],
    wish: [
      ['D4', 0.3], ['G4', 0.3], ['G4', 0.15], ['A4', 0.15], ['G4', 0.15], ['F4', 0.15], ['E4', 0.3], ['E4', 0.3],
      ['E4', 0.3], ['A4', 0.3], ['A4', 0.15], ['B4', 0.15], ['A4', 0.15], ['G4', 0.15], ['F4', 0.3], ['D4', 0.3],
      ['D4', 0.3], ['B4', 0.3], ['B4', 0.15], ['C5', 0.15], ['B4', 0.15], ['A4', 0.15], ['G4', 0.3], ['E4', 0.3],
      ['D4', 0.15], ['D4', 0.15], ['E4', 0.3], ['A4', 0.3], ['F4', 0.3], ['G4', 0.6],
      ['REST', 0.8]
    ],
    silent: [
      ['G4', 0.45], ['A4', 0.15], ['G4', 0.3], ['E4', 0.6],
      ['G4', 0.45], ['A4', 0.15], ['G4', 0.3], ['E4', 0.6],
      ['D5', 0.4], ['D5', 0.2], ['B4', 0.6],
      ['C5', 0.4], ['C5', 0.2], ['G4', 0.6],
      ['A4', 0.4], ['A4', 0.2], ['C5', 0.3], ['B4', 0.15], ['A4', 0.15],
      ['G4', 0.45], ['A4', 0.15], ['G4', 0.3], ['E4', 0.6],
      ['REST', 0.8]
    ]
  };

  function playNote(freq, duration) {
    if (!audioCtx || freq === 0) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  playChimeTone = function (scale = 1) {
    ensureAudioCtx();
    const chimeFrequencies = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51];
    const freq = chimeFrequencies[(scale - 1) % chimeFrequencies.length] || 659.25;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.6);
  };

  playSantaSound = function () {
    ensureAudioCtx();
    const pitches = [240, 200, 165];
    pitches.forEach((freq, idx) => {
      const startTime = audioCtx.currentTime + idx * 0.18;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.16);
    });
  };

  function playNextNote() {
    if (!isPlaying) return;

    const currentSongKey = songSelect.value;
    const song = songs[currentSongKey] || songs.jingle;

    if (noteIndex >= song.length) {
      noteIndex = 0;
    }

    const [noteName, duration] = song[noteIndex];
    const freq = notes[noteName] || 0;

    playNote(freq, duration * 0.95);
    noteIndex++;

    currentTimeout = setTimeout(playNextNote, duration * 1000);
  }

  function startMusic() {
    ensureAudioCtx();
    isPlaying = true;
    toggleBtn.classList.add('bg-emerald-600', 'hover:bg-emerald-500');
    toggleBtn.classList.remove('bg-red-600', 'hover:bg-red-500');
    statusText.textContent = '음악 정지';
    noteIndex = 0;
    playNextNote();
  }

  function stopMusic() {
    isPlaying = false;
    toggleBtn.classList.remove('bg-emerald-600', 'hover:bg-emerald-500');
    toggleBtn.classList.add('bg-red-600', 'hover:bg-red-500');
    statusText.textContent = 'BGM 연주';
    if (currentTimeout) {
      clearTimeout(currentTimeout);
      currentTimeout = null;
    }
  }

  toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  songSelect.addEventListener('change', () => {
    if (isPlaying) {
      stopMusic();
      startMusic();
    }
  });
}

/* ==========================================================================
   5. TOP SANTA CLAUS INTERACTION
   ========================================================================== */
function initTopSanta() {
  const santa = document.getElementById('top-santa');
  const speechText = document.querySelector('#santa-speech .speech-text');
  if (!santa || !speechText) return;

  const santaQuotes = [
    '호호호! 메리 크리스마스!<br>선물 받을 준비 되셨나요?',
    '올 한 해도 정말 수고 많으셨습니다.<br>새해에는 기적 같은 일만 가득할 거예요!',
    '루돌프와 함께 밤하늘을 건너<br>따뜻한 성탄의 온기를 전하러 왔습니다.',
    '저기 아래 반짝이는 비밀 선물 상자도<br>꼭 언박싱해 보세요!',
    '소원 트리에 소중한 바람을 적어주시면<br>산타가 정성을 다해 응원할게요.',
    '사랑하는 이들과 함께하는 평화로운 연말,<br>호~ 호~ 호! Merry Christmas!'
  ];

  let quoteIdx = 0;

  function greetSanta() {
    playSantaSound();

    santa.classList.remove('bouncing');
    void santa.offsetWidth;
    santa.classList.add('bouncing');

    quoteIdx = (quoteIdx + 1) % santaQuotes.length;
    speechText.innerHTML = santaQuotes[quoteIdx];

    const rect = santa.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    triggerConfetti(cx, cy);

    showToast('산타클로스: "호~ 호~ 호! 모두에게 따뜻한 평화를!"');
  }

  santa.addEventListener('click', greetSanta);
  santa.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      greetSanta();
    }
  });
}

/* ==========================================================================
   6. INTERACTIVE CHRISTMAS TREE
   ========================================================================== */
function initInteractiveTree() {
  const tree = document.getElementById('christmas-tree');
  const modeButtons = document.querySelectorAll('.mode-btn');
  const ornaments = document.querySelectorAll('.ornament, .candy-cane');
  const star = document.getElementById('tree-star');

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.dataset.mode;
      tree.className = `tree-wrapper mode-${mode}`;
      showToast(`트리 조명이 [${btn.textContent.trim()}] 모드로 변경되었습니다.`);
    });
  });

  ornaments.forEach((orn, idx) => {
    orn.addEventListener('click', (e) => {
      e.stopPropagation();
      const soundId = parseInt(orn.dataset.sound || ((idx % 7) + 1), 10);
      playChimeTone(soundId);

      orn.style.transform = 'scale(1.5) rotate(20deg)';
      setTimeout(() => {
        orn.style.transform = '';
      }, 250);

      triggerConfetti(e.clientX, e.clientY);
    });
  });

  if (star) {
    star.addEventListener('click', (e) => {
      playChimeTone(8);
      star.style.transform = 'translateX(-50%) scale(1.4) rotate(72deg)';
      triggerConfetti(e.clientX, e.clientY);
      showToast('가장 높이 빛나는 별처럼 당신의 앞날도 환하게 빛날 것입니다.');
      setTimeout(() => {
        star.style.transform = '';
      }, 400);
    });
  }
}

/* ==========================================================================
   7. SECRET GIFT BOX & LUCKY FORTUNE
   ========================================================================== */
function initGiftBox() {
  const giftBox = document.getElementById('gift-box');
  const modal = document.getElementById('gift-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const anotherBtn = document.getElementById('open-another-gift');
  const copyBtn = document.getElementById('copy-fortune-btn');

  const fortuneIcon = document.getElementById('fortune-icon');
  const fortuneTitle = document.getElementById('fortune-title');
  const fortuneText = document.getElementById('fortune-text');
  const fortuneCoupon = document.querySelector('#fortune-coupon .coupon-val');

  const fortunes = [
    {
      icon: '🌟',
      title: '눈부신 성취와 기적이 찾아옵니다',
      text: '올 한 해 흘린 땀방울과 노력은 결코 헛되지 않았습니다. 다가오는 새해에는 상상 이상의 결실과 눈부신 도약이 함께할 것입니다.',
      coupon: '2026 기적의 성장 & 대박 티켓'
    },
    {
      icon: '☕',
      title: '포근하고 안락한 휴식의 시간',
      text: '지친 일상은 잠시 내려놓고, 좋아하는 캐롤과 따뜻한 차 한 잔으로 마음을 든든하게 채워보세요. 쉼을 통해 더 멀리 나아갈 수 있습니다.',
      coupon: '달콤한 휴식과 안락함 보증권'
    },
    {
      icon: '🎁',
      title: '뜻밖의 감동적인 서프라이즈',
      text: '생각지도 못했던 반가운 소식이나 소중한 인연으로부터 마음을 울리는 감동적인 선물이 도착할 예정입니다.',
      coupon: '특별한 깜짝 감동 & 행운 바우처'
    },
    {
      icon: '❤️',
      title: '사랑하는 사람들과의 깊은 유대',
      text: '곁에 있는 이들과 함께 나누는 다정한 눈빛 하나가 세상에서 가장 큰 축복입니다. 서로에게 따뜻한 진심을 전해 보세요.',
      coupon: '끝없는 사랑과 행복 충전권'
    },
    {
      icon: '🍀',
      title: '모든 일이 술술 풀리는 마법',
      text: '고민하고 있던 문제가 명쾌하게 해결되고, 원하는 방향으로 운명처럼 길이 열릴 것입니다. 스스로를 믿으세요.',
      coupon: '만사형통 & 슈퍼 럭키 마법 패스'
    }
  ];

  function openGift() {
    giftBox.classList.add('opened');
    playChimeTone(6);

    const rect = giftBox.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    triggerConfetti(cx, cy);

    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    fortuneIcon.textContent = randomFortune.icon;
    fortuneTitle.textContent = randomFortune.title;
    fortuneText.textContent = randomFortune.text;
    fortuneCoupon.textContent = `✨ ${randomFortune.coupon} ✨`;

    setTimeout(() => {
      modal.classList.add('show');
      modal.setAttribute('aria-hidden', 'false');
    }, 450);
  }

  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    giftBox.classList.remove('opened');
  }

  giftBox.addEventListener('click', openGift);
  giftBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGift();
    }
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  anotherBtn.addEventListener('click', () => {
    closeModal();
    setTimeout(() => {
      openGift();
    }, 300);
  });

  copyBtn.addEventListener('click', () => {
    const textToCopy = `[🎄 크리스마스 행운 메시지]\n${fortuneTitle.textContent}\n"${fortuneText.textContent}"\n${fortuneCoupon.textContent}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      showToast('행운의 메시지가 클립보드에 복사되었습니다.');
    });
  });
}

/* ==========================================================================
   8. WISH TREE & COMMUNITY MESSAGE WALL
   ========================================================================== */
function initWishWall() {
  const form = document.getElementById('wish-form');
  const authorInput = document.getElementById('wish-author');
  const contentInput = document.getElementById('wish-content');
  const charCurrent = document.getElementById('char-current');
  const wishGrid = document.getElementById('wish-grid');
  const wishCount = document.getElementById('wish-count');
  const clearBtn = document.getElementById('clear-custom-wishes');

  // Supanova Standard: Realistic Korean Seed Data (No generic or translated names)
  const defaultWishes = [
    {
      id: 'seed-1',
      author: '하윤서',
      content: '올 한 해 수고 많았던 우리 팀원들과 가족들, 모두에게 따뜻하고 평온한 성탄절이 되기를 소망합니다.',
      theme: 'theme-red',
      date: '12월 24일'
    },
    {
      id: 'seed-2',
      author: '박도현',
      content: '새해에는 새로운 도전 앞에서 망설이지 않고 힘차게 날아오르는 멋진 한 해가 되길 기원합니다.',
      theme: 'theme-green',
      date: '12월 24일'
    },
    {
      id: 'seed-3',
      author: '이서진',
      content: '겨울 추위 속에서도 마음만큼은 항상 따뜻한 온기로 가득한 연말연시 보내세요.',
      theme: 'theme-frost',
      date: '12월 25일'
    },
    {
      id: 'seed-4',
      author: '김하늘',
      content: '사랑하는 소중한 사람들과 함께 맛있는 음식 나누며 행복한 웃음꽃 피우는 성탄을 기다립니다.',
      theme: 'theme-gold',
      date: '12월 25일'
    }
  ];

  function getStoredWishes() {
    try {
      const stored = localStorage.getItem('christmas_wishes_data');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  function saveStoredWishes(wishes) {
    try {
      localStorage.setItem('christmas_wishes_data', JSON.stringify(wishes));
    } catch (e) {}
  }

  function renderWishes() {
    const customWishes = getStoredWishes();
    const allWishes = [...customWishes, ...defaultWishes];

    wishGrid.innerHTML = '';
    wishCount.textContent = allWishes.length;

    allWishes.forEach((item) => {
      const card = document.createElement('div');
      card.className = `wish-card ${item.theme}`;
      card.innerHTML = `
        <p class="text-sm font-sans leading-relaxed text-white/95 mb-3 break-keep-all">${escapeHtml(item.content)}</p>
        <div class="flex items-center justify-between text-xs text-white/70 pt-2 border-t border-white/15">
          <span class="font-medium text-white/90">${escapeHtml(item.author)}</span>
          <span class="text-[11px]">${item.date}</span>
        </div>
      `;
      wishGrid.appendChild(card);
    });
  }

  contentInput.addEventListener('input', () => {
    charCurrent.textContent = contentInput.value.length;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const author = authorInput.value.trim();
    const content = contentInput.value.trim();
    const selectedTheme = form.querySelector('input[name="card-theme"]:checked').value;

    if (!author || !content) return;

    const today = new Date();
    const dateStr = `${today.getMonth() + 1}월 ${today.getDate()}일`;

    const newWish = {
      id: 'wish-' + Date.now(),
      author: author,
      content: content,
      theme: selectedTheme,
      date: dateStr
    };

    const currentCustom = getStoredWishes();
    currentCustom.unshift(newWish);
    saveStoredWishes(currentCustom);

    renderWishes();
    form.reset();
    charCurrent.textContent = '0';

    playChimeTone(4);
    triggerConfetti(window.innerWidth / 2, window.innerHeight * 0.7);
    showToast('소원 카드가 크리스마스 트리에 등록되었습니다.');
  });

  clearBtn.addEventListener('click', () => {
    if (confirm('내가 남긴 소원 카드들을 모두 정리하시겠습니까?')) {
      localStorage.removeItem('christmas_wishes_data');
      renderWishes();
      showToast('소원 카드 목록이 초기화되었습니다.');
    }
  });

  renderWishes();
}

/* ==========================================================================
   9. CUSTOM CHRISTMAS CARD MAKER
   ========================================================================== */
function initCardMaker() {
  const cardToInput = document.getElementById('card-to');
  const cardMsgInput = document.getElementById('card-msg');
  const cardFromInput = document.getElementById('card-from');

  const previewTo = document.getElementById('preview-to');
  const previewMsg = document.getElementById('preview-msg');
  const previewFrom = document.getElementById('preview-from');
  const postcard = document.getElementById('postcard-preview');

  const presetBtns = document.querySelectorAll('.preset-btn');
  const copyTextBtn = document.getElementById('copy-card-text');
  const printBtn = document.getElementById('print-card-btn');

  function updatePreview() {
    previewTo.textContent = cardToInput.value ? `To. ${cardToInput.value}` : 'To. 소중한 당신에게';
    previewMsg.textContent = cardMsgInput.value || '메리 크리스마스! 따뜻하고 평온한 연말 보내세요.';
    previewFrom.textContent = cardFromInput.value ? `From. ${cardFromInput.value}` : 'From. 산타의 작은 친구 올림';
  }

  cardToInput.addEventListener('input', updatePreview);
  cardMsgInput.addEventListener('input', updatePreview);
  cardFromInput.addEventListener('input', updatePreview);

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      presetBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const preset = btn.dataset.preset;
      postcard.className = `postcard ${preset} w-full max-w-[420px] min-h-[440px] rounded-[2rem] p-6 shadow-bezel-dark transition-all duration-500`;
    });
  });

  copyTextBtn.addEventListener('click', () => {
    const text = `[Christmas Greetings]\n\n${previewTo.textContent}\n\n${previewMsg.textContent}\n\n${previewFrom.textContent}\n\nMay your days be merry and bright! ✨`;
    navigator.clipboard.writeText(text).then(() => {
      showToast('엽서 문구가 클립보드에 복사되었습니다.');
    });
  });

  printBtn.addEventListener('click', () => {
    window.print();
  });
}

/* ==========================================================================
   10. SCROLL-TRIGGERED VIEWPORT REVEALS (IntersectionObserver)
   ========================================================================== */
function initScrollAnimations() {
  const sections = document.querySelectorAll('section');
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-8');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach((sec, idx) => {
    if (idx > 0) {
      sec.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-8');
      observer.observe(sec);
    }
  });
}

/* ==========================================================================
   UTILITY FUNCTIONS
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
