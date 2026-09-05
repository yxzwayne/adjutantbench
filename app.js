const videos = [...document.querySelectorAll('video')];
const toggle = document.getElementById('toggle');
const restart = document.getElementById('restart');
const status = document.getElementById('status');
let operation = 0;
function pause() {
  operation++;
  videos.forEach(video => video.pause());
  toggle.textContent = 'Play loops';
}
async function play() {
  const current = ++operation;
  const results = await Promise.allSettled(videos.map(video => video.play()));
  if (current !== operation) return;
  if (results.some(result => result.status === 'rejected')) {
    pause();
    status.textContent = 'Press play to start both portraits.';
  } else {
    toggle.textContent = 'Pause loops';
    status.textContent = '';
  }
}
toggle.addEventListener('click', () => videos.every(video => !video.paused) ? pause() : play());
restart.addEventListener('click', () => {
  pause();
  videos.forEach(video => { video.currentTime = 0; });
  play();
});
videos.forEach(video => video.addEventListener('error', () => {
  pause();
  status.textContent = 'A portrait could not load. Refresh the page to try again.';
}));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
reducedMotion.addEventListener('change', event => { if (event.matches) pause(); });
if (!reducedMotion.matches) play();
