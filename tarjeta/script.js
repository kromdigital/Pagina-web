/* ============ KROM DIGITAL · Tarjeta digital ============
   Para cambiar tus datos, edita CONFIG y LINKS.  La tarjeta 3D (texto del frente y reverso) está en index.html. */
const CONFIG = {
  nombre: 'Krom Digital',
  rol: 'Diseño web y marketing digital',
  telefono: '523325310977',          // sin + ni espacios
  correo: 'krom.digital3s@gmail.com',
  web: 'https://kromdigital.com.mx',
  url: 'https://kromdigital.com.mx/tarjeta/',   // dirección de esta tarjeta (para el QR si se abre en local)
  mensaje: 'Hola Krom Digital, vi tu tarjeta digital y quiero más información.'
};
const LINKS = [
  ['bag', 'Servicios y precios', 'https://kromdigital.com.mx/precios/'],
  ['grid', 'Portafolio de trabajos', 'https://kromdigital.com.mx/#portafolio'],
  ['stamp', 'Sellos digitales (demo gratis)', 'https://kromdigital.github.io/SELLOS-DIGITALES/'],
  ['ig', 'Instagram · @krom_digital_', 'https://www.instagram.com/krom_digital_/'],
  ['tk', 'TikTok · @krom.digital', 'https://www.tiktok.com/@krom.digital'],
  ['fb', 'Facebook', 'https://www.facebook.com/share/1AtZcjSvih/']
];
const ICONOS = {
  ph: '<rect x="4" y="1.5" width="8" height="13" rx="1.6"/><path d="M7 12.5h2"/>',
  wa: '<path d="M2 14l1-3.2A6 6 0 1 1 5.3 13z"/><path d="M6 6.2c.2 1.6 1.6 3.2 3.8 3.8"/>',
  ml: '<rect x="1.5" y="3" width="13" height="10" rx="1.6"/><path d="M2 4.5l6 4.5 6-4.5"/>',
  gl: '<circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2.2 2 2.2 10 0 12M8 2c-2.2 2-2.2 10 0 12"/>',
  sh: '<circle cx="4" cy="8" r="1.8"/><circle cx="12" cy="3.8" r="1.8"/><circle cx="12" cy="12.2" r="1.8"/><path d="M5.6 7.1l4.8-2.4M5.6 8.9l4.8 2.4"/>',
  up: '<circle cx="6" cy="5" r="2.4"/><path d="M1.5 13.5c0-2.4 2-3.8 4.5-3.8s4.5 1.4 4.5 3.8M13 4.5v5M10.5 7h5"/>',
  dn: '<path d="M3 6l5 5 5-5"/>', ar: '<path d="M6 3l5 5-5 5"/>',
  bag: '<path d="M2 8.5V2h6.5L14 7.5 8.5 13z"/><circle cx="5.2" cy="5.2" r=".6"/>',
  grid: '<rect x="2" y="2" width="5" height="5"/><rect x="9" y="2" width="5" height="5"/><rect x="2" y="9" width="5" height="5"/><rect x="9" y="9" width="5" height="5"/>',
  stamp: '<circle cx="8" cy="8" r="6"/><path d="M5.2 8.3l2 2 3.6-4"/>',
  ig: '<rect x="2" y="2" width="12" height="12" rx="3.5"/><circle cx="8" cy="8" r="2.8"/><circle cx="11.6" cy="4.4" r=".5"/>',
  tk: '<path d="M9 2v8.5a2.5 2.5 0 1 1-2.5-2.5M9 2c.3 2 1.7 3.2 3.5 3.3"/>',
  fb: '<path d="M10 14V8.5h2l.3-2.5H10V4.8c0-.7.3-1 1-1h1.4V1.6A12 12 0 0 0 10.7 1.5C9 1.5 7.8 2.5 7.8 4.4V6H6v2.5h1.8V14z"/>'
};
const $ = (s, c = document) => c.querySelector(s);
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('show'); clearTimeout(toast.id); toast.id = setTimeout(() => e.classList.remove('show'), 2200); };
const icons = ctx => (ctx || document).querySelectorAll('i[data-i]').forEach(e => { if (!e.firstChild) e.innerHTML = `<svg viewBox="0 0 16 16">${ICONOS[e.dataset.i]}</svg>`; });

/* ---------- contacto ---------- */
const wa = `https://wa.me/${CONFIG.telefono}?text=${encodeURIComponent(CONFIG.mensaje)}`;
$('#a-call').href = 'tel:+' + CONFIG.telefono;
$('#a-wa').href = wa;
$('#a-mail').href = 'mailto:' + CONFIG.correo;
$('#a-web').href = CONFIG.web;
$('#links').innerHTML = LINKS.map(([i, t, u]) => `<a href="${u}" target="_blank" rel="noopener"><i data-i="${i}"></i>${t}<i data-i="ar"></i></a>`).join('');
icons();

$('#save').addEventListener('click', () => {
  const v = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${CONFIG.nombre}`, `ORG:${CONFIG.nombre}`, `TITLE:${CONFIG.rol}`,
    `TEL;TYPE=CELL:+${CONFIG.telefono}`, `EMAIL:${CONFIG.correo}`, `URL:${CONFIG.web}`, 'END:VCARD'].join('\r\n');
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([v], { type: 'text/vcard' })), download: 'krom-digital.vcf' });
  document.body.appendChild(a); a.click(); a.remove(); toast('Contacto listo para guardar');
});
const LINK = location.protocol.startsWith('http') ? location.origin + location.pathname : CONFIG.url;
$('#share').addEventListener('click', async () => {
  try {
    if (navigator.share) { await navigator.share({ title: CONFIG.nombre, text: CONFIG.rol, url: LINK }); return; }
    await navigator.clipboard.writeText(LINK); toast('Enlace copiado');
  } catch (e) { if (e.name !== 'AbortError') toast('Copia el enlace desde la barra del navegador'); }
});
if (window.QRCode) new QRCode($('#qr'), { text: LINK, width: 168, height: 168, colorDark: '#000000', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
else $('#qrbox').hidden = true;

/* aparición al hacer scroll */
const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }), { threshold: .15 }) : null;
document.querySelectorAll('.fade').forEach(e => io ? io.observe(e) : e.classList.add('show'));

/* ---------- versiones (colores) ---------- */
const TONOS = { oscura: ['dark', 'light', '#0a0a0b'], clara: ['light', 'dark', '#f4f1ea'], roja: ['red', 'dark', '#e0282a'] };
function version(v, guardar = true) {
  if (!TONOS[v]) v = 'oscura';
  root.dataset.v = v;
  $('.front').dataset.tone = TONOS[v][0]; $('.back').dataset.tone = TONOS[v][1];
  document.querySelectorAll('.versions button').forEach(b => b.setAttribute('aria-checked', b.dataset.v === v));
  let m = $('meta[name="theme-color"]'); if (m) m.content = TONOS[v][2];
  if (guardar) try { localStorage.setItem('krom-card-v', v); } catch (e) {}
}
document.querySelectorAll('.versions button').forEach(b => b.addEventListener('click', () => { version(b.dataset.v); pulso(); }));

/* ---------- tarjeta 3D ---------- */
const scene = $('#scene'), card = $('#card'), shadow = $('#shadow'), hint = $('#hint');
const S = { rx: 0, ry: 0, vy: 0, vx: 0, snap: 0, drag: false, moved: 0, lx: 0, ly: 0, intro: !reduce, t0: 0 };
const ease = p => 1 - Math.pow(1 - p, 3), back = p => { const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
function pulso() { const p = document.createElement('span'); p.className = 'pulse'; scene.appendChild(p); setTimeout(() => p.remove(), 1500); }
function pintar(t) {
  let rx = S.rx, ry = S.ry, sc = 1, ty = 0, op = 1;
  if (S.intro) {
    const p = Math.min(Math.max((t - S.t0 - 250) / 2300, 0), 1);
    ry = -540 * (1 - ease(p)); rx = 50 * (1 - ease(p)); sc = .5 + .5 * back(p); ty = -140 * (1 - ease(p)); op = Math.min(p * 4, 1);
    if (p >= 1) { S.intro = false; S.ry = 0; S.rx = 0; S.snap = 0; hint.classList.add('on'); pulso(); }
  } else if (!S.drag && root.dataset.view !== 'normal') { rx += Math.sin(t / 1400) * 2.2; ry += Math.cos(t / 1900) * 3; }
  card.style.opacity = op;
  card.style.transform = `translateY(${ty}px) scale(${sc}) rotateX(${rx}deg) rotateY(${ry}deg)`;
  const g = 50 + 50 * Math.sin(ry * Math.PI / 180) - rx * .8;
  card.style.setProperty('--gp', g + '%'); card.querySelectorAll('.glare').forEach(e => e.style.setProperty('--gp', g + '%'));
  shadow.style.transform = `scaleX(${1 - Math.abs(Math.sin(ry * Math.PI / 180)) * .35}) scaleY(${1 + rx / 90})`; shadow.style.opacity = op * .9;
}
function paso(t) {
  if (!S.intro && !S.drag) {
    S.ry += S.vy; S.rx += S.vx; S.vy *= .93; S.vx *= .93;
    S.ry += (S.snap - S.ry) * (Math.abs(S.vy) < .6 ? .09 : 0); S.rx += (0 - S.rx) * .09;
  }
  pintar(t); requestAnimationFrame(paso);
}
const normal = () => root.dataset.view === 'normal';
scene.addEventListener('pointerdown', e => { if (S.intro) return; S.drag = true; S.moved = 0; S.lx = e.clientX; S.ly = e.clientY; S.vy = S.vx = 0; scene.classList.add('drag'); scene.setPointerCapture(e.pointerId); });
scene.addEventListener('pointermove', e => {
  if (!S.drag) return; const dx = e.clientX - S.lx, dy = e.clientY - S.ly; S.lx = e.clientX; S.ly = e.clientY; S.moved += Math.abs(dx) + Math.abs(dy);
  if (normal()) return;
  S.ry += dx * .55; S.rx = Math.max(-35, Math.min(35, S.rx - dy * .4)); S.vy = dx * .55; S.vx = 0;
});
function soltar() {
  if (!S.drag) return; S.drag = false; scene.classList.remove('drag');
  if (S.moved < 8) S.snap = (Math.round(S.ry / 180) + 1) * 180;          // toque = voltear
  else S.snap = Math.round((S.ry + S.vy * 9) / 180) * 180;
  S.vy = 0;
}
scene.addEventListener('pointerup', soltar); scene.addEventListener('pointercancel', soltar);
card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); S.snap = (Math.round(S.ry / 180) + 1) * 180; } });

/* ---------- vista 3D / normal ---------- */
function vista(v) {
  root.dataset.view = v;
  document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v));
  if (v === 'normal') { S.intro = false; S.rx = 0; S.snap = Math.round(S.ry / 180) * 180; hint.classList.remove('on'); }
  else hint.classList.add('on');
}
document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => vista(b.dataset.view)));

/* ---------- inicio ---------- */
version(root.dataset.v, false);
if (new URLSearchParams(location.search).get('vista') === 'normal') vista('normal');
if (reduce) hint.classList.add('on');
S.t0 = performance.now(); requestAnimationFrame(paso);