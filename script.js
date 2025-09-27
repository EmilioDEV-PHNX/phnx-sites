// Simple Phoenix rising animation: canvas flames + SVG rise
const canvas = document.getElementById('fireCanvas');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;

// Particle flame system
const particles = [];
const MAX = 260;
function spawn() {
  const x = W/2 + (Math.random()-0.5)*160;
  const y = H - 10;
  const size = 6 + Math.random()*10;
  const speed = 1.2 + Math.random()*2.2;
  const hue = 280 + Math.random()*120; // neon spectrum
  particles.push({x,y,size,speed,life:1,hue,dx:(Math.random()-0.5)*0.7});
  if (particles.length > MAX) particles.shift();
}
function draw() {
  // fade trail
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'rgba(10,0,32,0.28)';
  ctx.fillRect(0,0,W,H);
  // render particles
  ctx.globalCompositeOperation = 'lighter';
  for (const p of particles) {
    p.y -= p.speed;
    p.x += p.dx + Math.sin((H-p.y)/30)*0.2;
    p.life -= 0.008 + Math.random()*0.01;
    const alpha = Math.max(0, p.life);
    const grd = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size);
    grd.addColorStop(0, `hsla(${p.hue},100%,70%,${alpha})`);
    grd.addColorStop(1, `hsla(${(p.hue+80)%360},100%,50%,0)`);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
    ctx.fill();
  }
  // ember sparks
  for (let i=0;i<3;i++) spawn();
  requestAnimationFrame(draw);
}
draw();

// SVG phoenix rises + glows
const group = document.getElementById('phoenixGroup');
let start = null;
function animatePhoenix(ts) {
  if (!start) start = ts;
  const t = Math.min(1, (ts - start) / 3200); // 3.2s ease
  // easeOutCubic
  const ease = 1 - Math.pow(1 - t, 3);
  const y = 520 - ease*360;   // rise up
  const scale = 0.9 + ease*0.15;
  group.setAttribute('transform', `translate(300,${y}) scale(${scale})`);
  if (t < 1) requestAnimationFrame(animatePhoenix);
  // subtle pulsing glow after full rise
  if (t >= 1) {
    let pulse = 0;
    setInterval(()=>{
      pulse = (pulse+1)%100;
      const s = 1 + Math.sin(pulse/100*2*Math.PI)*0.02;
      group.setAttribute('transform', `translate(300,160) scale(${s+0.95})`);
    }, 60);
  }
}
requestAnimationFrame(animatePhoenix);
