// Estreno provisional: medianoche Guadalajara (UTC-6).
const release = new Date('2026-12-19T00:00:00-06:00').getTime();
function tick(){const left=Math.max(0,Math.floor((release-Date.now())/1000));const values=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60];['d','h','m','s'].forEach((id,i)=>document.getElementById(id).textContent=String(values[i]).padStart(2,'0'));if(Date.now()>=release){document.getElementById('timer-label').textContent='ARCHIVO DESBLOQUEADO';document.getElementById('cta').innerHTML='ESCUCHAR ARCHIVADO <span>↗</span>';document.querySelector('.hint').textContent='Descubre las plataformas disponibles en HyperFollow.';}}
tick();setInterval(tick,1000);
