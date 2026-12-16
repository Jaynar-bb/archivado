const release = Date.parse('2026-12-19T00:00:00-06:00');
const byId = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
function tick() {
  const left = Math.max(0, Math.ceil((release - Date.now()) / 1000));
  const parts = [Math.floor(left/86400), Math.floor(left/3600)%24, Math.floor(left/60)%60, left%60].map(pad);
  ['d','h','m','s'].forEach((id,i) => byId(id).textContent = parts[i]);
  byId('remaining').textContent = left ? 'ESTRENO EN ' + parts[0] + ' D · ' + parts.slice(1).join(':') : 'YA DISPONIBLE';
  if (left) return;
  byId('timer-label').textContent = 'ARCHIVO DESBLOQUEADO';
  byId('cta').innerHTML = 'ESCUCHAR ARCHIVADO <span>↗</span>';
  document.querySelector('#save-mobile span').textContent = 'Escuchar Archivado';
  document.querySelector('.hint').textContent = 'Descubre las plataformas disponibles en HyperFollow.';
  clearInterval(clock);
}
const clock = setInterval(tick, 1000);
tick();

const audio = document.querySelector('audio');
const play = byId('play');
const seek = byId('seek');
const duration = () => Number.isFinite(audio.duration) ? audio.duration : 22.44;
const format = value => Math.floor(value / 60) + ':' + pad(Math.floor(value % 60));
function sync() {
  const active = !audio.paused && !audio.ended;
  play.classList.toggle('playing', active);
  play.setAttribute('aria-label', active ? 'Pausar adelanto' : 'Reproducir adelanto');
  seek.max = duration();
  seek.value = audio.currentTime;
  seek.setAttribute('aria-valuetext',format(audio.currentTime) + ' de ' + format(duration()));
  byId('elapsed').textContent = format(audio.currentTime) + ' / ' + format(duration());
}
function seekTo(value) {
  audio.currentTime = Math.max(0,Math.min(value,duration()));
  sync();
}
for (const event of ['loadedmetadata','timeupdate','play','pause','ended','seeked']) audio.addEventListener(event,sync);
play.onclick = async () => {
  if (!audio.paused && !audio.ended) return audio.pause();
  if (audio.ended) seekTo(0);
  byId('track').textContent = 'Adelanto';
  try { await audio.play(); }
  catch (error) {
    if (error.name !== 'AbortError') byId('track').textContent = 'Reintentar audio';
    sync();
  }
};
byId('back').onclick = () => seekTo(audio.currentTime - 5);
byId('forward').onclick = () => seekTo(audio.currentTime + 5);
seek.oninput = () => seekTo(Number(seek.value));
sync();

// Keep the link native. Offer its address if an in-app browser blocks navigation.
const saveLink = byId('save-mobile');
const releaseUrl = byId('release-url');
releaseUrl.value = saveLink.href;
releaseUrl.onclick = () => releaseUrl.select();
let helpTimer;
saveLink.onclick = () => {
  clearTimeout(helpTimer);
  helpTimer = setTimeout(() => {
    if (!document.hidden) byId('save-help').hidden = false;
  }, 1800);
};
window.addEventListener('pagehide', () => {
  clearTimeout(helpTimer);
  byId('save-help').hidden = true;
});
