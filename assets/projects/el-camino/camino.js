'use strict';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const slides = Array.from(document.querySelectorAll('.hero-image'));
const slideNo = document.querySelector('#slide-no');
const slidePause = document.querySelector('#slide-pause');
let currentSlide = 0;
let galleryPaused = motion.matches;
let galleryVisible = false;
let galleryTimer;

function showSlide(index) {
  slides[currentSlide].classList.remove('current');
  currentSlide = index % slides.length;
  slides[currentSlide].classList.add('current');
  slideNo.textContent = String(currentSlide + 1).padStart(2, '0');
}

function syncGallery() {
  clearInterval(galleryTimer);
  slidePause.textContent = galleryPaused ? '▶' : 'Ⅱ';
  slidePause.setAttribute('aria-label', galleryPaused ? 'Reanudar galería' : 'Pausar galería');
  if (!galleryPaused && galleryVisible && !document.hidden) {
    galleryTimer = setInterval(() => showSlide(currentSlide + 1), 1500);
  }
}

new IntersectionObserver(([entry]) => {
  galleryVisible = entry.isIntersecting;
  syncGallery();
}, { threshold: .12 }).observe(document.querySelector('.hero'));
document.addEventListener('visibilitychange', syncGallery);
motion.addEventListener('change', event => {
  galleryPaused = event.matches;
  syncGallery();
});
document.querySelector('#slide-next').addEventListener('click', () => {
  showSlide(currentSlide + 1);
  syncGallery();
});
slidePause.addEventListener('click', () => {
  galleryPaused = !galleryPaused;
  syncGallery();
});
syncGallery();

const soundToggle = document.querySelector('#sound-toggle');
const ambient = document.querySelector('#ambient');
const volumePanel = document.querySelector('#sound-volume');
const volume = document.querySelector('#volume');
const volumeValue = document.querySelector('#volume-value');
const soundStatus = document.querySelector('#sound-status');
let audioRequest = 0;

function applyVolume() {
  ambient.volume = volume.valueAsNumber / 100;
  volumeValue.value = `${volume.value} %`;
  if (!ambient.paused) updateSound(volume.valueAsNumber ? 'playing' : 'muted');
}
function updateSound(state) {
  const active = state === 'playing' || state === 'muted';
  const labels = {
    playing: ['ON', 'Silenciar música ambiental'],
    muted: ['0 %', 'Pausar música ambiental'],
    paused: ['OFF', 'Activar música ambiental'],
    loading: ['…', 'Cancelar carga de la música'],
    error: ['REINTENTAR', 'Reintentar música ambiental']
  };
  const [text, label] = labels[state];
  soundToggle.setAttribute('aria-pressed', String(active));
  soundToggle.setAttribute('aria-label', label);
  soundToggle.querySelector('b').textContent = text;
  volumePanel.hidden = !active;
  soundStatus.hidden = state !== 'error';
  soundStatus.textContent = state === 'error'
    ? 'El navegador no pudo reproducir el audio. Prueba a abrir el HTML directamente en una pestaña.'
    : '';
}
applyVolume();
volume.addEventListener('input', applyVolume);
ambient.addEventListener('playing', () => updateSound(volume.valueAsNumber ? 'playing' : 'muted'));
ambient.addEventListener('pause', () => updateSound('paused'));
ambient.addEventListener('error', () => updateSound('error'));
soundToggle.addEventListener('click', async () => {
  const request = ++audioRequest;
  if (!ambient.paused) {
    ambient.pause();
    updateSound('paused');
    return;
  }
  if (volume.valueAsNumber === 0) {
    volume.value = 85;
    applyVolume();
  }
  ambient.muted = false;
  updateSound('loading');
  try {
    if (ambient.error) ambient.load();
    await ambient.play();
  } catch {
    if (request === audioRequest) updateSound('error');
  }
});

const routeCanvases = [...document.querySelectorAll('.road canvas')].map(canvas => ({ canvas }));
const hero = document.querySelector('.hero');
const journey = document.querySelector('.journey-progress');
let scrollFrame;

const reveal = new IntersectionObserver(entries => {
  for (const { target, isIntersecting, boundingClientRect } of entries) {
    if (isIntersecting || boundingClientRect.bottom < 0) {
      target.dataset.reveal = 'visible';
      reveal.unobserve(target);
    }
  }
}, { rootMargin: '0px 0px -9% 0px', threshold: .12 });

document.querySelectorAll('.stop:not(.hero) .station, .section-intro, .project, .pricing-intro, .social-copy, .television, .finish-line, .contact h2, .contact address, .stop:not(.hero) .route-link').forEach(element => {
  element.dataset.reveal = motion.matches || element.getBoundingClientRect().top < innerHeight * .85 ? 'visible' : 'waiting';
  if (element.matches('.project')) element.style.setProperty('--reveal-delay', `${[0, 60, 120][[...element.parentElement.children].indexOf(element) % 3]}ms`);
  if (element.matches('.television')) element.style.setProperty('--reveal-delay', '95ms');
  if (element.dataset.reveal === 'waiting') reveal.observe(element);
});

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

function measureRoute(entry) {
  const { canvas } = entry;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio || 1, 2);
  if (!width || !height) return;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);

  // The contour field and untraced route stay in a cached layer.
  const background = document.createElement('canvas');
  background.width = canvas.width;
  background.height = canvas.height;
  const map = background.getContext('2d');
  map.scale(scale, scale);

  const outward = canvas.dataset.curve === 'out';
  const side = x => width * (outward ? x : 1 - x);
  const xStart = side(.20);
  const xEnd = side(.81);
  const points = [];
  const segments = [
    [[xStart, height * .13], [side(.26), height * .17], [side(.24), height * .38], [side(.42), height * .46]],
    [[side(.42), height * .46], [side(.62), height * .54], [side(.60), height * .43], [side(.66), height * .59]],
    [[side(.66), height * .59], [side(.74), height * .84], [side(.73), height * .83], [xEnd, height * .87]]
  ];
  for (const [a, b, c, d] of segments) {
    for (let point = 0; point <= 40; point++) {
      const t = point / 40;
      const u = 1 - t;
      points.push(a.map((value, axis) => u ** 3 * value + 3 * u ** 2 * t * b[axis] + 3 * u * t ** 2 * c[axis] + t ** 3 * d[axis]));
    }
  }

  const contourTone = map.createLinearGradient(0, 0, 0, height);
  contourTone.addColorStop(0, 'transparent');
  contourTone.addColorStop(.24, outward ? '#d5dcc13b' : '#3543354d');
  contourTone.addColorStop(.48, '#dde5c450');
  contourTone.addColorStop(.78, outward ? '#3543354d' : '#d5dcc13b');
  contourTone.addColorStop(1, 'transparent');
  map.lineWidth = .7;
  map.strokeStyle = contourTone;
  const interval = width > 650 ? 17 : 13;
  for (let row = -9; row < height / interval + 9; row++) {
    map.beginPath();
    for (let i = 0; i <= 88; i++) {
      const t = i / 88;
      const direction = outward ? 1 : -1;
      const slope = direction * (t - .5) * height * .43;
      const relief = Math.sin(t * 7.7 + row * .075) * height * .12 + Math.cos(t * 14.6 - row * .11) * height * .047;
      const y = row * interval + slope + relief;
      if (i === 0) map.moveTo(t * width, y);
      else map.lineTo(t * width, y);
    }
    map.stroke();
  }

  traceRoute(map, points, points.length);
  map.lineWidth = 3.2;
  map.strokeStyle = '#141914b0';
  map.stroke();
  map.lineWidth = 1;
  map.strokeStyle = '#e1e9d47a';
  map.stroke();
  entry.layout = { width, height, scale, background, points };
  entry.progress = undefined;
}

function traceRoute(ctx, points, count) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let i = 1; i < count; i++) ctx.lineTo(...points[i]);
}

function paintRoute(entry, progress) {
  const { canvas, layout } = entry;
  if (!layout || progress === entry.progress) return;
  entry.progress = progress;
  const { width, height, scale, background, points } = layout;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(background, 0, 0, width, height);

  const count = 1 + Math.round((points.length - 1) * progress);
  traceRoute(ctx, points, count);
  ctx.strokeStyle = '#141914bb';
  ctx.lineWidth = 3.75;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#dcfd66';
  ctx.lineWidth = 1.65;
  ctx.stroke();

  const activeMarker = points[count - 1];
  for (const [point, active] of [[points[0], true], [points.at(-1), progress === 1], [activeMarker, true]]) {
    ctx.beginPath();
    ctx.arc(...point, 3.7, 0, Math.PI * 2);
    ctx.fillStyle = '#1a221a';
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = active ? '#dcfd66' : '#d1d8c3';
    ctx.stroke();
  }
}

function updateJourney() {
  scrollFrame = undefined;
  const viewport = document.documentElement.clientHeight;
  const travel = Math.max(1, document.documentElement.scrollHeight - viewport);
  const roadTops = routeCanvases.map(({ canvas }) => canvas.getBoundingClientRect().top);
  const heroHeight = hero.offsetHeight;
  journey.style.setProperty('--journey', clamp(scrollY / travel));
  if (!motion.matches && scrollY <= heroHeight) hero.style.setProperty('--hero-drift', `${Math.min(42, scrollY * .075)}px`);
  routeCanvases.forEach((entry, index) => {
    const top = roadTops[index];
    const progress = motion.matches ? 1 : clamp((viewport * .87 - top) / (viewport * .64));
    paintRoute(entry, progress);
  });
}
function requestJourneyUpdate() {
  if (scrollFrame === undefined) scrollFrame = requestAnimationFrame(updateJourney);
}
const roadResize = new ResizeObserver(entries => {
  for (const { target } of entries) {
    const entry = routeCanvases.find(({ canvas }) => canvas === target);
    if (entry) measureRoute(entry);
  }
  requestJourneyUpdate();
});
routeCanvases.forEach(({ canvas }) => roadResize.observe(canvas));
roadResize.observe(document.querySelector('main'));
window.addEventListener('scroll', requestJourneyUpdate, { passive: true });
motion.addEventListener('change', requestJourneyUpdate);
requestJourneyUpdate();

const projectDialog = document.querySelector('#project-dialog');
const projectImage = document.querySelector('#project-image');
const projectTitle = document.querySelector('#project-title');
const projectCategory = document.querySelector('#project-category');
const projectDescription = document.querySelector('#project-description');

document.querySelectorAll('.project button').forEach(button => {
  const frame = button.querySelector('.project-image');
  const img = frame.querySelector('img');
  function resetTilt() {
    frame.style.removeProperty('--tilt-x');
    frame.style.removeProperty('--tilt-y');
  }
  button.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motion.matches) return;
    const box = button.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    frame.style.setProperty('--tilt-x', `${y * -10}deg`);
    frame.style.setProperty('--tilt-y', `${x * 12}deg`);
  });
  button.addEventListener('pointerleave', resetTilt);
  button.addEventListener('click', () => {
    resetTilt();
    projectImage.src = img.src;
    projectImage.alt = img.alt;
    projectTitle.textContent = button.querySelector('.project-title').textContent;
    projectCategory.textContent = button.querySelector('.project-category').textContent;
    projectDescription.textContent = button.dataset.description;
    projectDialog.showModal();
  });
});
document.querySelectorAll('[data-legal]').forEach(button => {
  button.addEventListener('click', () => document.getElementById(button.dataset.legal).showModal());
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });
});

const coin = document.querySelector('#coin');
const coinDisc = coin.querySelector('.coin-disc');
const coinLabel = coin.querySelector('.coin-label');
const plans = document.querySelector('#plans');
let spinning = false;

function revealPlans() {
  if (!spinning) return;
  spinning = false;
  coinDisc.classList.remove('spinning');
  plans.hidden = false;
  coin.setAttribute('aria-expanded', 'true');
  coinLabel.textContent = 'Girar de nuevo';
}
function spinCoin() {
  if (spinning) return;
  spinning = true;
  if (motion.matches) {
    revealPlans();
    return;
  }
  coinDisc.classList.add('spinning');
  setTimeout(revealPlans, 1100);
}
coin.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse' && plans.hidden) spinCoin();
});
coin.addEventListener('click', spinCoin);

const channels = [
  { id: 'instagram', name: 'Instagram', icon: '#ig', number: 'CH 01' },
  { id: 'tiktok', name: 'TikTok', icon: '#tt', number: 'CH 02' }
];
const reel = document.querySelector('#reel');
const screen = document.querySelector('#screen');
const channelNumber = document.querySelector('#channel-number');
const tvStart = document.querySelector('#tv-start');
const tvEnd = document.querySelector('#tv-end');
const tvNetwork = document.querySelector('#tv-network');
const tvLogo = document.querySelector('#tv-logo');
let channel = -1;
let televisionVisible = false;
let finished = false;
let pausedByViewer = false;
let playRequest = 0;

function showChannelIdentity(index) {
  const details = channels[index];
  channelNumber.textContent = details.number;
  tvLogo.setAttribute('href', details.icon);
  tvNetwork.textContent = details.name;
}

async function playReel() {
  const request = ++playRequest;
  try {
    await reel.play();
  } catch {
    if (request === playRequest) {
      tvStart.hidden = true;
      tvEnd.hidden = false;
    }
  }
}

function tune(index) {
  channel = index;
  finished = false;
  showChannelIdentity(index);
  tvStart.hidden = true;
  tvEnd.hidden = true;
  const { id } = channels[index];
  reel.muted = true;
  reel.src = document.querySelector(`meta[name="el-camino-${id}"]`)?.content || `assets/${id}.mp4`;
  screen.classList.add('tuning');
  playReel();
}
reel.addEventListener('playing', () => {
  tvEnd.hidden = !(reel.duration - reel.currentTime < 1.85);
});
reel.addEventListener('timeupdate', () => {
  if (Number.isFinite(reel.duration) && reel.currentTime > reel.duration - 1.85) tvEnd.hidden = false;
});
screen.addEventListener('animationend', () => screen.classList.remove('tuning'));
reel.addEventListener('ended', () => {
  if (channel + 1 < channels.length && televisionVisible && !document.hidden) {
    tune(channel + 1);
  } else {
    finished = channel === channels.length - 1;
    tvEnd.hidden = false;
  }
});

function syncTelevision() {
  if (!televisionVisible || document.hidden || pausedByViewer) {
    if (!reel.paused) {
      playRequest++;
      reel.pause();
    }
    return;
  }
  if (motion.matches) {
    playRequest++;
    reel.pause();
    tvStart.hidden = true;
    showChannelIdentity(0);
    tvEnd.hidden = false;
    return;
  }
  if (finished) return;
  if (channel < 0) tune(0);
  else if (reel.ended && channel + 1 < channels.length) tune(channel + 1);
  else if (reel.paused) playReel();
}
new IntersectionObserver(([entry]) => {
  televisionVisible = entry.intersectionRatio >= .55;
  if (!televisionVisible && finished) {
    channel = -1;
    finished = false;
    pausedByViewer = false;
  }
  syncTelevision();
}, { threshold: .55 }).observe(screen);
document.addEventListener('visibilitychange', syncTelevision);
motion.addEventListener('change', syncTelevision);
reel.addEventListener('keydown', event => {
  if (event.code !== 'Space' || !televisionVisible) return;
  event.preventDefault();
  if (motion.matches || finished) {
    tune(0);
    return;
  }
  pausedByViewer = !reel.paused;
  syncTelevision();
});
