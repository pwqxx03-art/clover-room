/*
  Clover Room 설정하는 곳
  1) 커플링 시작일: COUPLE_START_DATE
  2) 커플링 이름: COUPLE_NAME
  3) 음악 파일: assets/music 폴더에 mp3를 넣고 playlist의 src를 바꾸기
*/
const COUPLE_START_DATE = '2026-01-01';
const COUPLE_NAME = 'COUPLE NAME';

const playlist = [
  {
    title: 'Gravity of a Lost Star',
    artist: 'My Song',
    src: './assets/music/song-01.mp3',
    cover: './assets/images/music-cover.png'
  },
  {
    title: 'Mint Clover Night',
    artist: 'My Song',
    src: './assets/music/song-02.mp3',
    cover: './assets/images/music-cover.png'
  },
  {
    title: 'Neon Luck',
    artist: 'My Song',
    src: './assets/music/song-03.mp3',
    cover: './assets/images/music-cover.png'
  }
];

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function setDday() {
  const start = new Date(`${COUPLE_START_DATE}T00:00:00`);
  const today = new Date();
  const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diff = Math.floor((midnight - start) / 86400000) + 1;
  const label = diff >= 0 ? `D+${diff}` : `D${diff}`;

  $$('.dday').forEach((el) => {
    el.textContent = label;
    el.dataset.startDate = COUPLE_START_DATE;
  });
  $$('.dday-card p, .couple-name').forEach((el) => { el.textContent = COUPLE_NAME; });
}

function createFloatingClovers() {
  const container = $('.floating-clovers');
  if (!container) return;
  const icons = ['🍀', '♡', '✧', '◇'];

  setInterval(() => {
    const clover = document.createElement('span');
    clover.className = 'clover';
    clover.textContent = icons[Math.floor(Math.random() * icons.length)];
    clover.style.left = `${Math.random() * 100}%`;
    clover.style.bottom = '-40px';
    clover.style.fontSize = `${14 + Math.random() * 22}px`;
    clover.style.animationDuration = `${6 + Math.random() * 7}s`;
    container.appendChild(clover);
    setTimeout(() => clover.remove(), 14000);
  }, 550);
}

function customCursor() {
  const dot = $('.cursor-dot');
  if (!dot || window.matchMedia('(max-width: 820px)').matches) return;
  let lastSparkle = 0;

  window.addEventListener('mousemove', (event) => {
    dot.style.left = `${event.clientX}px`;
    dot.style.top = `${event.clientY}px`;

    const now = Date.now();
    if (now - lastSparkle > 55) {
      lastSparkle = now;
      const sparkle = document.createElement('span');
      sparkle.className = 'sparkle';
      sparkle.textContent = Math.random() > 0.45 ? '🍀' : '✦';
      sparkle.style.left = `${event.clientX + (Math.random() * 12 - 6)}px`;
      sparkle.style.top = `${event.clientY + (Math.random() * 12 - 6)}px`;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 800);
    }
  });
}

function setupMusic() {
  const audio = $('#site-audio');
  const player = $('.music-player');
  const playBtn = $('.play-btn');
  const prevBtn = $('.prev-btn');
  const nextBtn = $('.next-btn');
  const title = $('.now-title');
  const artist = $('.now-artist');
  const progress = $('.progress span');
  const disc = $('.disc');
  const tracks = $$('.track');
  let index = 0;

  if (!audio || !player) return;

  function loadTrack(nextIndex) {
    index = (nextIndex + playlist.length) % playlist.length;
    const track = playlist[index];
    audio.src = track.src;
    title.textContent = track.title;
    artist.textContent = track.artist;
    disc.style.setProperty('--slot-image', `url('${track.cover}')`);
    tracks.forEach((button) => button.classList.remove('active'));
    const active = tracks.find((button) => Number(button.dataset.trackIndex) === index);
    if (active) active.classList.add('active');
  }

  function playPause() {
    if (audio.paused) {
      audio.play().then(() => {
        player.classList.add('is-playing');
        playBtn.textContent = '⏸';
      }).catch(() => {
        alert('음악 파일을 assets/music 폴더에 넣고 script.js의 파일명을 맞춰줘.');
      });
    } else {
      audio.pause();
      player.classList.remove('is-playing');
      playBtn.textContent = '▶';
    }
  }

  playBtn?.addEventListener('click', playPause);
  prevBtn?.addEventListener('click', () => { loadTrack(index - 1); audio.play().catch(() => {}); });
  nextBtn?.addEventListener('click', () => { loadTrack(index + 1); audio.play().catch(() => {}); });
  tracks.forEach((button) => {
    button.addEventListener('click', () => {
      loadTrack(Number(button.dataset.trackIndex));
      audio.play().then(() => {
        player.classList.add('is-playing');
        playBtn.textContent = '⏸';
      }).catch(() => {});
    });
  });

  audio.addEventListener('timeupdate', () => {
    const percent = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progress.style.width = `${percent}%`;
  });

  audio.addEventListener('ended', () => {
    loadTrack(index + 1);
    audio.play().catch(() => {});
  });

  audio.addEventListener('pause', () => {
    player.classList.remove('is-playing');
    playBtn.textContent = '▶';
  });

  audio.addEventListener('play', () => {
    player.classList.add('is-playing');
    playBtn.textContent = '⏸';
  });

  loadTrack(0);
}


function createRoamingChibis() {
  const imageSrc = './assets/images/roaming-chibi.png';
  const messages = [
    '잡혔다 🍀',
    '민트 방 산책 중!',
    '행운 발견!',
    '놓치지 마!',
    '여기야 여기!',
    '클로버 줍는 중 🍀'
  ];
  const count = window.matchMedia('(max-width: 640px)').matches ? 2 : 4;
  const layer = document.createElement('div');
  layer.className = 'roaming-chibi-layer';
  layer.setAttribute('aria-hidden', 'false');
  document.body.appendChild(layer);

  const characters = [];
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const random = (min, max) => min + Math.random() * (max - min);

  function bounds() {
    const small = window.matchMedia('(max-width: 520px)').matches;
    const chibiWidth = small ? 54 : 62;
    const chibiHeight = small ? 60 : 68;
    const floorGap = small ? 20 : 28;

    return {
      width: window.innerWidth,
      height: window.innerHeight,
      chibiWidth,
      chibiHeight,
      minX: 10,
      maxX: Math.max(20, window.innerWidth - chibiWidth - 10),
      minY: 10,
      maxGrabY: Math.max(80, window.innerHeight - chibiHeight - 10),
      floorY: Math.max(120, window.innerHeight - chibiHeight - floorGap)
    };
  }

  function say(character, text) {
    character.el.querySelector('.chibi-speech')?.remove();
    const bubble = document.createElement('span');
    bubble.className = 'chibi-speech';
    bubble.textContent = text;
    character.el.appendChild(bubble);
    setTimeout(() => bubble.remove(), 1350);
  }

  function startJump(character, now = performance.now()) {
    if (character.caught || character.grabbed || character.jumping) return;
    character.jumping = true;
    character.jumpStart = now;
    character.jumpDuration = random(520, 820);
    character.jumpHeight = random(34, 74);
    character.nextJump = now + random(2800, 7200);
    character.el.classList.add('is-jumping');
  }

  function grabChibi(character, event) {
    if (character.grabbed) return;
    const b = bounds();
    character.grabbed = true;
    character.caught = false;
    character.jumping = false;
    character.jumpOffset = 0;
    character.pointerId = event.pointerId;
    character.grabOffsetX = b.chibiWidth / 2;
    character.grabOffsetY = b.chibiHeight / 2;
    character.grabX = clamp(event.clientX - character.grabOffsetX, b.minX, b.maxX);
    character.grabY = clamp(event.clientY - character.grabOffsetY, b.minY, b.maxGrabY);
    character.vx = 0;
    character.el.classList.remove('is-jumping', 'is-caught');
    character.el.classList.add('is-grabbed');
    character.el.style.zIndex = '120';
    say(character, messages[Math.floor(Math.random() * messages.length)]);
  }

  function moveGrabbedChibi(character, event) {
    if (!character.grabbed || character.pointerId !== event.pointerId) return;
    const b = bounds();
    character.grabX = clamp(event.clientX - character.grabOffsetX, b.minX, b.maxX);
    character.grabY = clamp(event.clientY - character.grabOffsetY, b.minY, b.maxGrabY);
    character.el.style.setProperty('--x', `${character.grabX}px`);
    character.el.style.setProperty('--y', `${character.grabY}px`);
  }

  function releaseChibi(character, event) {
    if (!character.grabbed || character.pointerId !== event.pointerId) return;
    const b = bounds();
    character.grabbed = false;
    character.caught = true;
    character.pointerId = null;
    character.x = clamp(character.grabX, b.minX, b.maxX);
    character.floorOffset = random(-4, 4);
    character.vx = random(34, 72) * (Math.random() > .5 ? 1 : -1);
    character.nextTurn = performance.now() + random(1200, 3600);
    character.nextJump = performance.now() + random(900, 3600);
    character.el.classList.remove('is-grabbed');
    character.el.classList.add('is-caught');
    character.el.style.zIndex = '';

    setTimeout(() => {
      character.caught = false;
      character.el.classList.remove('is-caught');
    }, 420);
  }

  for (let i = 0; i < count; i += 1) {
    const b = bounds();
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'roaming-chibi floor-chibi';
    el.setAttribute('aria-label', '바닥을 돌아다니는 미니 캐릭터 잡기');
    el.innerHTML = `<img src="${imageSrc}" alt="" />`;
    layer.appendChild(el);

    const character = {
      el,
      x: random(40, Math.max(80, b.width - 120)),
      floorOffset: random(-4, 4),
      vx: random(34, 72) * (Math.random() > .5 ? 1 : -1),
      caught: false,
      grabbed: false,
      pointerId: null,
      grabX: 0,
      grabY: 0,
      grabOffsetX: 0,
      grabOffsetY: 0,
      jumping: false,
      jumpStart: 0,
      jumpDuration: 680,
      jumpHeight: 48,
      jumpOffset: 0,
      nextTurn: performance.now() + random(1800, 4600),
      nextJump: performance.now() + random(1400, 5200)
    };

    el.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      el.setPointerCapture?.(event.pointerId);
      grabChibi(character, event);
    });

    el.addEventListener('pointermove', (event) => {
      event.preventDefault();
      moveGrabbedChibi(character, event);
    });

    el.addEventListener('pointerup', (event) => {
      event.preventDefault();
      releaseChibi(character, event);
    });

    el.addEventListener('pointercancel', (event) => {
      releaseChibi(character, event);
    });

    characters.push(character);
  }

  let last = performance.now();
  function tick(now) {
    const delta = Math.min((now - last) / 1000, .04);
    last = now;
    const b = bounds();

    characters.forEach((character) => {
      if (character.grabbed) {
        character.el.style.setProperty('--x', `${character.grabX}px`);
        character.el.style.setProperty('--y', `${character.grabY}px`);
        character.el.style.setProperty('--shadow-scale', '.55');
        character.el.style.setProperty('--shadow-opacity', '.14');
        return;
      }

      if (!character.caught) {
        character.x += character.vx * delta;

        if (now > character.nextTurn) {
          character.vx += random(-18, 18);
          character.vx = clamp(character.vx, -86, 86);
          if (Math.abs(character.vx) < 26) {
            character.vx = 42 * (Math.random() > .5 ? 1 : -1);
          }
          if (Math.random() > .64) character.vx *= -1;
          character.nextTurn = now + random(1800, 5200);
        }

        if (character.x <= b.minX || character.x >= b.maxX) {
          character.vx *= -1;
          character.x = clamp(character.x, b.minX, b.maxX);
        }

        if (now > character.nextJump) startJump(character, now);

        if (character.jumping) {
          const progress = clamp((now - character.jumpStart) / character.jumpDuration, 0, 1);
          character.jumpOffset = Math.sin(progress * Math.PI) * character.jumpHeight;
          if (progress >= 1) {
            character.jumping = false;
            character.jumpOffset = 0;
            character.nextJump = now + random(2600, 7600);
            character.el.classList.remove('is-jumping');
          }
        }
      }

      const y = b.floorY + character.floorOffset - character.jumpOffset;
      character.el.style.setProperty('--x', `${character.x}px`);
      character.el.style.setProperty('--y', `${y}px`);
      character.el.style.setProperty('--face', character.vx < 0 ? '-1' : '1');
      character.el.style.setProperty('--shadow-scale', character.jumping ? `${1 - Math.min(character.jumpOffset / 130, .42)}` : '1');
      character.el.style.setProperty('--shadow-opacity', character.jumping ? `${.26 - Math.min(character.jumpOffset / 420, .16)}` : '.26');
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

setDday();
createFloatingClovers();
customCursor();
setupMusic();
createRoamingChibis();
