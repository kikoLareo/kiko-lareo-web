'use strict';
// ORBALLO — juego original ambientado en A Coruña. Sin librerías ni imágenes: todo se dibuja aquí.
const T = 48, N = 100, W = N * T;
const AGUA = 0, SUELO = 1, CALLE = 2, ARENA = 3, VERDE = 4, CASA = 5;
const mapa = new Uint8Array(N * N);
const $ = id => document.getElementById(id);

// ---------- Azar repetible: la ciudad es siempre la misma ----------
let semilla = 1906;
const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
const entre = (a, b) => a + azar() * (b - a);

// ---------- Geografía (coordenadas en casillas; norte arriba) ----------
const TIERRA = [[40,5],[52,4],[61,9],[64,18],[60,27],[55,34],[54,42],[60,47],[70,50],[82,52],[95,55],[97,70],[97,96],[4,96],[3,62],[9,56],[18,58],[27,61],[37,57],[42,50],[41,42],[34,37],[29,28],[30,16]];
function dentro(x, y, p) {
  let d = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [a, b] = p[i], [c, e] = p[j];
    if ((b > y) !== (e > y) && x < (c - a) * (y - b) / (e - b) + a) d = !d;
  }
  return d;
}
const pon = (x, y, v) => { if (x >= 0 && y >= 0 && x < N && y < N) mapa[y * N + x] = v; };
const ver = (x, y) => (x >= 0 && y >= 0 && x < N && y < N) ? mapa[y * N + x] : AGUA;
function disco(cx, cy, r, v, soloTierra) {
  for (let y = Math.floor(cy - r); y <= cy + r; y++)
    for (let x = Math.floor(cx - r); x <= cx + r; x++)
      if (Math.hypot(x + .5 - cx, y + .5 - cy) <= r && (!soloTierra || ver(x, y) !== AGUA)) pon(x, y, v);
}

// Calles: cada una es una línea de puntos. El tráfico circula por ellas.
const CALLES = [
  { n: 'Paseo de la Torre', p: [[46,13],[56,13],[59,19],[56,27],[50,34],[48,42]] },
  { n: 'Adormideras', p: [[46,13],[37,17],[34,26],[39,34],[48,42]] },
  { n: 'Ciudad Vieja', p: [[48,26],[56,27]] },
  { n: 'Monte Alto', p: [[34,26],[48,26],[46,13]] },
  { n: 'San Andrés', p: [[48,42],[48,52],[47,62]] },
  { n: 'La Marina', p: [[48,42],[52,48],[58,53],[68,57],[82,59],[91,62]] },
  { n: 'Paseo de Riazor', p: [[48,52],[42,57],[37,62],[27,66],[17,63],[11,63]] },
  { n: 'Juan Flórez', p: [[47,62],[58,66],[72,68],[91,62]] },
  { n: 'Ronda', p: [[11,63],[10,76],[20,80],[36,78],[47,75],[62,79],[78,80],[91,76],[91,62]] },
  { n: 'Los Mallos', p: [[47,62],[47,75],[47,91]] },
  { n: 'Agra do Orzán', p: [[27,66],[27,80],[28,91]] },
  { n: 'Elviña', p: [[10,76],[10,91],[28,91],[47,91],[72,91],[91,91],[91,76]] },
  { n: 'Cuatro Caminos', p: [[72,68],[72,80],[72,91]] },
];
const LUGARES = {
  maria:   { n: 'Plaza de María Pita', x: 52, y: 41 },
  torre:   { n: 'Torre de Hércules', x: 46, y: 9 },
  riazor:  { n: 'Estadio de Riazor', x: 33, y: 69 },
  orzan:   { n: 'Playa del Orzán', x: 40, y: 54 },
  puerto:  { n: 'El Puerto', x: 75, y: 55 },
  obelisco:{ n: 'El Obelisco', x: 52, y: 55 },
  pedro:   { n: 'Monte de San Pedro', x: 9, y: 59 },
  mallos:  { n: 'Taller de Moncho', x: 52, y: 83 },
};
function paraCada(calle, fn) {
  for (let i = 0; i < calle.p.length - 1; i++) {
    const [a, b] = calle.p[i], [c, d] = calle.p[i + 1], pasos = Math.ceil(Math.hypot(c - a, d - b) * 3);
    for (let k = 0; k <= pasos; k++) fn(a + (c - a) * k / pasos, b + (d - b) * k / pasos);
  }
}
function generar() {
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (dentro(x + .5, y + .5, TIERRA)) pon(x, y, SUELO);
  // Playas: la franja de tierra pegada al mar en la ensenada del Orzán
  for (let y = 40; y < 66; y++) for (let x = 20; x < 46; x++)
    if (ver(x, y) === SUELO && [[3,0],[-3,0],[0,3],[0,-3],[-2,-2]].some(([a, b]) => ver(x + a, y + b) === AGUA)) pon(x, y, ARENA);
  disco(46, 11, 8, VERDE, true); disco(9, 60, 6, VERDE, true); disco(55, 58, 3.5, VERDE, true); disco(84, 85, 4, VERDE, true);
  // Primero calles y plazas; los edificios rellenan lo que queda, siempre con acera alrededor
  for (const c of CALLES) paraCada(c, (x, y) => disco(x + .5, y + .5, 1.6, CALLE));
  const plaza = (x, y, w, h) => Object.values(LUGARES).some(l => l.x + 4 > x && l.x - 3 < x + w && l.y + 4 > y && l.y - 3 < y + h);
  for (let i = 0; i < 14000; i++) {
    const w = 2 + (azar() * 3 | 0), h = 2 + (azar() * 3 | 0), x = azar() * N | 0, y = azar() * N | 0;
    let libre = !plaza(x, y, w, h);
    for (let b = y - 1; b <= y + h && libre; b++) for (let a = x - 1; a <= x + w; a++) {
      const v = ver(a, b), borde = a < x || b < y || a === x + w || b === y + h;
      if (borde ? (v === CASA || v === AGUA) : v !== SUELO) { libre = false; break; }
    }
    if (libre) { for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) pon(a, b, CASA); casas.push({ x, y, w, h, c: azar() * 6 | 0, g: azar() }); }
  }
}
let casas = [];
generar();

// ---------- Dibujo del suelo por trozos (se pintan una vez y se guardan) ----------
const TROZO = 10, trozos = new Map();
const TEJADOS = ['#b5543c','#c4694a','#9d4a3a','#8d8f94','#d9d2c3','#a8604a'];
function trozo(i, j) {
  const clave = i * 100 + j;
  if (trozos.has(clave)) return trozos.get(clave);
  const L = TROZO * T, c = document.createElement('canvas'); c.width = c.height = L;
  const g = c.getContext('2d');
  for (let y = 0; y < TROZO; y++) for (let x = 0; x < TROZO; x++) {
    const gx = i * TROZO + x, gy = j * TROZO + y, v = ver(gx, gy), px = x * T, py = y * T;
    g.fillStyle = ['#1f5266','#a9a79d','#41444a','#e2c98e','#5c8a4a','#a9a79d'][v];
    g.fillRect(px, py, T, T);
    const r = ((gx * 73 + gy * 151) % 17) / 17;
    if (v === AGUA) {
      g.fillStyle = '#ffffff18'; g.fillRect(px + r * 30, py + 10 + r * 20, 16, 2);
      if ([[1,0],[-1,0],[0,1],[0,-1]].some(([a, b]) => ver(gx + a, gy + b) !== AGUA)) { g.fillStyle = '#ffffff30'; g.fillRect(px, py, T, T); }
    } else if (v === CALLE) {
      g.strokeStyle = '#c9c6bb'; g.lineWidth = 3;
      for (const [a, b, l] of [[-1,0,[0,0,0,T]],[1,0,[T,0,T,T]],[0,-1,[0,0,T,0]],[0,1,[0,T,T,T]]])
        if (ver(gx + a, gy + b) !== CALLE) { g.beginPath(); g.moveTo(px + l[0], py + l[1]); g.lineTo(px + l[2], py + l[3]); g.stroke(); }
    } else if (v === VERDE) { g.fillStyle = '#4a753b'; g.beginPath(); g.arc(px + 8 + r * 30, py + 8 + ((r * 7) % 1) * 30, 5 + r * 6, 0, 7); g.fill(); }
    else if (v === ARENA) { g.fillStyle = '#c9ac72'; g.fillRect(px + r * 40, py + ((r * 5) % 1) * 40, 3, 3); }
    else { g.strokeStyle = '#00000012'; g.lineWidth = 1; g.strokeRect(px + .5, py + .5, T, T); }
  }
  g.translate(-i * L, -j * L);
  g.setLineDash([22, 20]); g.strokeStyle = '#f2efe899'; g.lineWidth = 3;
  for (const calle of CALLES) { g.beginPath(); calle.p.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo']((x + .5) * T, (y + .5) * T)); g.stroke(); }
  g.setLineDash([]);
  for (const k of casas) {
    const x = k.x * T, y = k.y * T, w = k.w * T, h = k.h * T;
    g.fillStyle = '#00000055'; g.fillRect(x + 10, y + 12, w - 4, h - 4);
    g.fillStyle = TEJADOS[k.c]; g.fillRect(x + 2, y + 2, w - 4, h - 4);
    g.fillStyle = '#ffffff22'; g.fillRect(x + 2, y + 2, w - 4, (h - 4) / 2);
    // Galerías blancas en la fachada sur, muy de aquí
    g.fillStyle = '#f2efe8'; g.fillRect(x + 4, y + h - 16, w - 8, 12);
    g.fillStyle = '#3d6a7d'; for (let a = x + 8; a < x + w - 12; a += 14) g.fillRect(a, y + h - 14, 9, 8);
    g.fillStyle = '#00000040'; g.fillRect(x + 10 + k.g * (w - 34), y + 12, 12, 12);
  }
  monumentos(g);
  trozos.set(clave, c);
  return c;
}
function monumentos(g) {
  const en = (l, fn) => { g.save(); g.translate((l.x + .5) * T, (l.y + .5) * T); fn(); g.restore(); };
  const circ = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  en(LUGARES.torre, () => { g.fillStyle = '#00000050'; g.fillRect(0, -30, 150, 55); circ(0, -10, 70, '#8f8a7c'); g.fillStyle = '#cfc6ae'; g.fillRect(-42, -52, 84, 84); g.fillStyle = '#e4dcc6'; g.fillRect(-28, -38, 56, 56); circ(0, -10, 15, '#ffd23f'); });
  en(LUGARES.maria, () => { g.fillStyle = '#d9d2c3'; g.fillRect(-110, -130, 260, 70); g.fillStyle = '#8b4438'; for (const x of [-90, 20, 120]) circ(x, -100, 26, '#8b4438'); g.fillStyle = '#4a4a4a'; for (let x = -100; x < 140; x += 24) g.fillRect(x, -74, 10, 14); circ(0, 0, 14, '#6f766a'); });
  en(LUGARES.riazor, () => { g.scale(1.35, 1); circ(0, 0, 112, '#d9d9d9'); circ(0, 0, 92, '#2d5fa8'); g.fillStyle = '#4f9b48'; g.fillRect(-58, -44, 116, 88); g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(-52, -38, 104, 76); g.beginPath(); g.arc(0, 0, 14, 0, 7); g.moveTo(0, -38); g.lineTo(0, 38); g.stroke(); });
  en(LUGARES.obelisco, () => { circ(0, 0, 26, '#b8b2a3'); g.fillStyle = '#00000055'; g.fillRect(2, -4, 80, 10); g.fillStyle = '#eee8d8'; g.fillRect(-9, -9, 18, 18); });
  en(LUGARES.pedro, () => { circ(0, 0, 54, '#7a8a5c'); g.fillStyle = '#3c3f42'; for (const a of [-.9, .5]) { g.save(); g.rotate(a + 3.6); g.fillRect(0, -7, 64, 14); circ(0, 0, 18, '#55595c'); g.restore(); } });
  en(LUGARES.puerto, () => { ['#c9382c','#2d6fa8','#3d8a55','#d99b2b'].forEach((c, k) => { g.fillStyle = c; g.fillRect(-100 + k * 52, -110 + (k % 2) * 22, 46, 24); }); g.strokeStyle = '#e8a020'; g.lineWidth = 8; g.beginPath(); g.moveTo(120, -40); g.lineTo(120, -140); g.lineTo(40, -140); g.stroke(); });
  en(LUGARES.mallos, () => { g.fillStyle = '#55606a'; g.fillRect(-60, -100, 120, 56); g.fillStyle = '#ffd23f'; g.font = '800 22px system-ui'; g.textAlign = 'center'; g.fillText('TALLER', 0, -64); });
  g.font = '700 17px ui-monospace,monospace'; g.textAlign = 'center';
  for (const l of Object.values(LUGARES)) en(l, () => { const w = g.measureText(l.n).width + 14; g.fillStyle = '#0b0b0bcc'; g.fillRect(-w / 2, 74, w, 24); g.fillStyle = '#f2efe8'; g.fillText(l.n, 0, 91); });
}

// ---------- Personajes y coches ----------
const solido = (x, y) => { const v = ver(x / T | 0, y / T | 0); return v === AGUA || v === CASA; };
const libre = (x, y, r) => !solido(x - r, y - r) && !solido(x + r, y - r) && !solido(x - r, y + r) && !solido(x + r, y + r);
const centro = l => ({ x: (l.x + .5) * T, y: (l.y + .5) * T });
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const COLORES = ['#f2efe8','#2d6fa8','#3d8a55','#d99b2b','#7a4fa3','#2b2b2b','#c9d1d6','#e06a3c'];
const coche = (x, y, a, color, extra) => Object.assign({ x, y, a, v: 0, color, vx: 0, vy: 0 }, extra);
const noa = { ...centro({ x: 52, y: 44 }), a: 0, coche: null, paso: 0 };
const aparcados = [], trafico = [], gente = [], policias = [];
aparcados.push(coche(noa.x + 46, noa.y, Math.PI / 2, '#ff4a32'));
for (const l of Object.values(LUGARES)) aparcados.push(coche((l.x - 1) * T, (l.y + 2.5) * T, 0, COLORES[aparcados.length % 8]));

function puntoDe(c) { const [x, y] = c; return { x: (x + .5) * T, y: (y + .5) * T }; }
for (let i = 0; i < 30; i++) {
  const calle = CALLES[i % CALLES.length], k = azar() * (calle.p.length - 1) | 0, p = puntoDe(calle.p[k]);
  trafico.push(coche(p.x, p.y, 0, COLORES[i % 8], { calle, k: k + 1, s: 1, max: entre(110, 170) }));
}
for (let i = 0; i < 140; i++) {
  let x, y, v;
  do { x = entre(0, W); y = entre(0, W); v = ver(x / T | 0, y / T | 0); } while (v !== SUELO && v !== VERDE && v !== ARENA);
  gente.push({ x, y, a: entre(0, 7), color: COLORES[i % 8], caido: 0, susto: 0, paso: 0 });
}

// ---------- Estado, misiones ----------
const MISIONES = [
  { t: 'El coche rojo', d: 'Súbete al coche rojo de tu prima (botón COCHE o tecla E).', fin: () => noa.coche, premio: 20 },
  { t: 'Empanada urgente', d: 'Lleva la empanada de zamburiñas a la Torre de Hércules antes de que se enfríe.', a: 'torre', tiempo: 75, premio: 60 },
  { t: 'Día de partido', d: 'Iria perdió el bus. Recógela en el Orzán…', a: 'orzan', premio: 30 },
  { t: 'Día de partido', d: '…y déjala en Riazor antes del pitido inicial.', a: 'riazor', tiempo: 45, premio: 70 },
  { t: 'La foto', d: 'Una revista quiere la ciudad desde arriba. Sube al Monte de San Pedro y PARA el coche.', a: 'pedro', parado: true, premio: 100 },
  { t: 'Sin papeles', d: 'Han dado tu matrícula por error. Con la policía detrás, llega al Taller de Moncho.', a: 'mallos', estrellas: 2, premio: 150 },
  { t: 'Percebes de contrabando', d: 'Carga la caja en el Puerto. No preguntes.', a: 'puerto', premio: 50 },
  { t: 'Percebes de contrabando', d: 'Entrégala en María Pita. Sin correr no llegas.', a: 'maria', tiempo: 45, estrellas: 1, premio: 300 },
];
let dinero = 20, mision = 0, reloj = 0, busca = 0, calma = 0, pillado = 0, activa = false;
let guardado = null;
try { guardado = JSON.parse(localStorage.getItem('orballo')); } catch {}
if (guardado) { dinero = guardado.dinero; mision = guardado.mision; }
const guardar = () => { try { localStorage.setItem('orballo', JSON.stringify({ dinero, mision })); } catch {} };
let finAviso = 0;
function avisar(t, s = 3) { $('aviso').textContent = t; $('aviso').hidden = false; finAviso = s; }
function empezarMision() {
  const m = MISIONES[mision];
  reloj = m?.tiempo || 0;
  if (m?.estrellas) delito(m.estrellas);
}
function delito(n) { if (n > busca) { busca = n; avisar('¡La policía te busca!'); } calma = 0; }
function cumplir() {
  const m = MISIONES[mision];
  dinero += m.premio; mision++; guardar(); sonar([523, 659, 784]);
  if (m.a === 'mallos') { busca = 0; policias.length = 0; if (noa.coche) noa.coche.color = '#2b2b2b'; }
  if (mision === MISIONES.length) avisar(`¡La ciudad es tuya! Acabaste con ${dinero} €. Sigue paseando.`, 8);
  else avisar(`Hecho · +${m.premio} €`);
  empezarMision();
}
function fallar(texto) {
  avisar(texto, 4); sonar([300, 220, 160]);
  busca = 0; policias.length = 0; pillado = 0;
  noa.coche = null; Object.assign(noa, centro({ x: 52, y: 44 }));
  aparcados[0] = coche(noa.x + 46, noa.y, Math.PI / 2, '#ff4a32');
  if (MISIONES[mision]?.a) while (mision > 1 && MISIONES[mision - 1].t === MISIONES[mision].t) mision--;
  empezarMision();
}

// ---------- Mandos ----------
const teclas = {}, palanca = { x: 0, y: 0, id: null, ox: 0, oy: 0 };
let freno = false;
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k.startsWith('arrow') || k === ' ') e.preventDefault();
  teclas[k] = true;
  if (e.repeat || !activa) return;
  if (k === 'e' || k === 'enter') subirBajar();
  if (k === 'm') $('mapa').classList.toggle('grande');
  if (k === 'p') { silencio = !silencio; avisar(silencio ? 'Sonido apagado' : 'Sonido encendido', 1); }
});
addEventListener('keyup', e => teclas[e.key.toLowerCase()] = false);
addEventListener('blur', () => { for (const k in teclas) teclas[k] = false; });
if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('tactil');
const lienzo = $('juego'), g = lienzo.getContext('2d');
lienzo.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' || palanca.id !== null) return;
  Object.assign(palanca, { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 });
  Object.assign($('palanca').style, { display: 'block', left: e.clientX - 60 + 'px', top: e.clientY - 60 + 'px' });
});
addEventListener('pointermove', e => {
  if (e.pointerId !== palanca.id) return;
  let x = (e.clientX - palanca.ox) / 50, y = (e.clientY - palanca.oy) / 50; const l = Math.hypot(x, y);
  if (l > 1) { x /= l; y /= l; }
  palanca.x = x; palanca.y = y;
  $('palanca').firstChild.style.transform = `translate(${x * 36}px,${y * 36}px)`;
});
const soltar = e => { if (e.pointerId !== palanca.id) return; palanca.id = null; palanca.x = palanca.y = 0; $('palanca').style.display = 'none'; $('palanca').firstChild.style.transform = ''; };
addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
$('bCoche').addEventListener('pointerdown', () => subirBajar());
$('bFreno').addEventListener('pointerdown', () => freno = true);
for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('bFreno').addEventListener(ev, () => freno = false);
$('mapa').addEventListener('click', () => $('mapa').classList.toggle('grande'));

function subirBajar() {
  if (!activa) return;
  const c = noa.coche;
  if (c) {
    if (Math.abs(c.v) > 80) return avisar('Frena antes de bajarte', 1.5);
    for (const d of [-Math.PI / 2, Math.PI / 2, Math.PI, 0]) {
      const x = c.x + Math.cos(c.a + d) * 34, y = c.y + Math.sin(c.a + d) * 34;
      if (libre(x, y, 8)) { Object.assign(noa, { x, y, coche: null }); c.v = 0; aparcados.push(c); return; }
    }
    return;
  }
  for (const lista of [aparcados, trafico, policias]) {
    const i = lista.findIndex(k => dist(k, noa) < 58);
    if (i < 0) continue;
    const k = lista.splice(i, 1)[0]; k.v = 0; noa.coche = k;
    if (lista !== aparcados) delito(lista === policias ? 3 : 1);
    return;
  }
  avisar('No hay ningún coche cerca', 1.5);
}

// ---------- Sonido (todo sintetizado; melodía propia) ----------
let audio = null, motor = null, volMotor = null, silencio = false, nota = 0, sigNota = 0;
function encenderAudio() {
  if (audio) return audio.resume();
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    motor = audio.createOscillator(); volMotor = audio.createGain(); volMotor.gain.value = 0;
    motor.type = 'sawtooth'; motor.connect(volMotor).connect(audio.destination); motor.start();
  } catch { audio = null; }
}
function pitido(f, cuando, dura, vol, tipo = 'triangle') {
  const o = audio.createOscillator(), v = audio.createGain();
  o.type = tipo; o.frequency.value = f; v.gain.setValueAtTime(vol, cuando); v.gain.exponentialRampToValueAtTime(.001, cuando + dura);
  o.connect(v).connect(audio.destination); o.start(cuando); o.stop(cuando + dura);
}
const sonar = fs => { if (audio && !silencio) fs.forEach((f, i) => pitido(f, audio.currentTime + i * .11, .2, .12)); };
const BAJO = [147,220,175,220,131,196,165,196];
const MELODIA = [440,0,523,587,0,523,440,0,392,0,440,523,0,440,349,0];
function musica() {
  if (!audio) return;
  const c = noa.coche;
  motor.frequency.value = 45 + (c ? Math.abs(c.v) * .35 : 0);
  volMotor.gain.value = c && !silencio ? .025 : 0;
  if (silencio || !c) { sigNota = audio.currentTime; return; }
  while (sigNota < audio.currentTime + .2) {
    const t = Math.max(sigNota, audio.currentTime);
    if (!(nota % 2)) pitido(BAJO[(nota / 2) % 8], t, .25, .07);
    if (MELODIA[nota % 16]) pitido(MELODIA[nota % 16], t, .18, .035, 'square');
    nota++; sigNota = t + .2;
  }
}

// ---------- Simulación ----------
const giro = (de, a) => Math.atan2(Math.sin(a - de), Math.cos(a - de));
function moverJugador(dt) {
  const izq = teclas.a || teclas.arrowleft, der = teclas.d || teclas.arrowright;
  const arr = teclas.w || teclas.arrowup, aba = teclas.s || teclas.arrowdown;
  const c = noa.coche, fuerza = Math.hypot(palanca.x, palanca.y);
  if (c) {
    let gas = (arr ? 1 : 0) - (aba ? 1 : 0), volante = (der ? 1 : 0) - (izq ? 1 : 0);
    if (fuerza > .2) { // con el dedo: el coche gira hacia donde apuntas
      const dif = giro(c.a, Math.atan2(palanca.y, palanca.x));
      gas = fuerza; volante = Math.max(-1, Math.min(1, dif * 2.2));
      if (Math.abs(dif) > 2.4 && Math.abs(c.v) < 60) { gas = -fuerza; volante = 0; }
    }
    const tierra = ver(c.x / T | 0, c.y / T | 0);
    const max = tierra === CALLE ? 430 : tierra === SUELO ? 280 : 190;
    c.v += gas * (gas * c.v < 0 ? 620 : 300) * dt;
    c.v *= Math.pow(freno || teclas[' '] ? .08 : gas ? .8 : .35, dt);
    c.v = Math.max(-140, Math.min(c.v, c.v > max ? c.v - 500 * dt : max));
    c.a += volante * Math.min(1, Math.abs(c.v) / 110) * 2.9 * dt * Math.sign(c.v);
    const nx = c.x + Math.cos(c.a) * c.v * dt, ny = c.y + Math.sin(c.a) * c.v * dt;
    const cabe = (x, y) => libre(x + Math.cos(c.a) * 17, y + Math.sin(c.a) * 17, 9) && libre(x - Math.cos(c.a) * 17, y - Math.sin(c.a) * 17, 9) && libre(x, y, 11);
    if (cabe(nx, ny)) { c.x = nx; c.y = ny; }
    else { // roza la pared en vez de quedarse clavado
      if (cabe(nx, c.y)) c.x = nx; else if (cabe(c.x, ny)) c.y = ny; else if (Math.abs(c.v) > 200) sonar([90]);
      c.v *= Math.abs(c.v) > 120 ? -.25 : .9;
    }
    noa.x = c.x; noa.y = c.y; noa.a = c.a;
  } else {
    let x = (der ? 1 : 0) - (izq ? 1 : 0) + palanca.x, y = (aba ? 1 : 0) - (arr ? 1 : 0) + palanca.y;
    const l = Math.hypot(x, y);
    if (l > .15) {
      const s = 150 * Math.min(1, l) * dt / l;
      if (libre(noa.x + x * s, noa.y, 8)) noa.x += x * s;
      if (libre(noa.x, noa.y + y * s, 8)) noa.y += y * s;
      noa.a = Math.atan2(y, x); noa.paso += dt * 12;
    }
  }
}
function moverTrafico(dt) {
  for (const t of trafico) {
    const p = t.calle.p, destino = puntoDe(p[t.k]), antes = puntoDe(p[t.k - t.s]);
    const rumbo = Math.atan2(destino.y - antes.y, destino.x - antes.x);
    const meta = { x: destino.x - Math.sin(rumbo) * 30, y: destino.y + Math.cos(rumbo) * 30 };
    t.a += giro(t.a, Math.atan2(meta.y - t.y, meta.x - t.x)) * Math.min(1, dt * 7);
    const delante = { x: t.x + Math.cos(t.a) * 55, y: t.y + Math.sin(t.a) * 55 };
    const tapado = dist(delante, noa) < 36 || trafico.some(o => o !== t && dist(delante, o) < 30 && Math.cos(o.a - t.a) > 0);
    t.v += ((tapado ? 0 : t.max) - t.v) * Math.min(1, dt * 4);
    t.x += Math.cos(t.a) * t.v * dt; t.y += Math.sin(t.a) * t.v * dt;
    if (dist(t, meta) < 40) { if (!p[t.k + t.s]) t.s = -t.s; t.k += t.s; }
  }
}
function moverGente(dt) {
  const c = noa.coche;
  for (const p of gente) {
    if (p.caido > 0) { p.caido -= dt; continue; }
    if (c && Math.abs(c.v) > 90) {
      const d = dist(p, c);
      if (d < 24) { p.caido = 4; c.v *= .6; sonar([120]); delito(busca + 1 > 3 ? 3 : busca + 1); continue; }
      if (d < 95) { p.susto = .7; p.a = Math.atan2(p.y - c.y, p.x - c.x); }
    }
    p.susto -= dt;
    const s = (p.susto > 0 ? 150 : 28) * dt, x = p.x + Math.cos(p.a) * s, y = p.y + Math.sin(p.a) * s;
    if (libre(x, y, 6) && (p.susto > 0 || ver(x / T | 0, y / T | 0) !== CALLE)) { p.x = x; p.y = y; p.paso += s / 6; }
    else p.a = entre(0, 7);
  }
}
// La policía sigue un "mapa de distancias" hasta el jugador, así no se atasca en las esquinas
const campo = new Int32Array(N * N); let edadCampo = 9;
function calcularCampo() {
  campo.fill(1e6);
  const ini = (noa.y / T | 0) * N + (noa.x / T | 0), cola = [ini]; campo[ini] = 0;
  for (let h = 0; h < cola.length; h++) {
    const i = cola[h];
    for (const j of [i - 1, i + 1, i - N, i + N]) {
      if (mapa[j] === AGUA || mapa[j] === CASA || mapa[j] === undefined) continue;
      const coste = campo[i] + 1;
      if (campo[j] > coste) { campo[j] = coste; cola.push(j); }
    }
  }
}
function moverPolicia(dt) {
  if (!busca) { policias.length = 0; pillado = 0; return; }
  if ((edadCampo += dt) > .4) { calcularCampo(); edadCampo = 0; }
  if (policias.length < busca + (busca > 1)) {
    const opciones = CALLES.flatMap(c => c.p).map(puntoDe).filter(p => { const d = dist(p, noa); return d > 650 && d < 1500; });
    if (opciones.length) { const p = opciones[Math.random() * opciones.length | 0]; policias.push(coche(p.x, p.y, 0, '#f2efe8', { poli: true })); }
  }
  let cerca = false, encima = false;
  for (const p of policias) {
    const tx = p.x / T | 0, ty = p.y / T | 0; let mejor = null, d = campo[ty * N + tx];
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
      if (a && b && (solido((tx + a) * T, ty * T) || solido(tx * T, (ty + b) * T))) continue;
      const v = campo[(ty + b) * N + tx + a];
      if (v < d) { d = v; mejor = { x: (tx + a + .5) * T, y: (ty + b + .5) * T }; }
    }
    const lejos = dist(p, noa), meta = !mejor || lejos < 90 ? noa : mejor;
    p.a += giro(p.a, Math.atan2(meta.y - p.y, meta.x - p.x)) * Math.min(1, dt * 8);
    p.v += ((lejos < 40 ? 0 : 170 + busca * 40) - p.v) * Math.min(1, dt * 2);
    const x = p.x + Math.cos(p.a) * p.v * dt, y = p.y + Math.sin(p.a) * p.v * dt;
    if (libre(x, p.y, 9)) p.x = x; if (libre(p.x, y, 9)) p.y = y;
    for (const o of policias) if (o !== p) { const r = dist(o, p); if (r > 0 && r < 36) { p.x += (p.x - o.x) / r; p.y += (p.y - o.y) / r; } }
    if (lejos < 700) cerca = true;
    if (lejos < 52) encima = true;
  }
  pillado = encima && Math.abs(noa.coche?.v || 0) < 60 ? pillado + dt : Math.max(0, pillado - dt);
  if (pillado > 1.6) { dinero = Math.max(0, dinero - 40); guardar(); return fallar('Te han pillado. Multa de 40 € y de vuelta a María Pita.'); }
  calma = cerca ? 0 : calma + dt;
  if (calma > 7) { busca--; calma = 0; if (!busca) avisar('Les has dado esquinazo'); }
}
function actualizar(dt) {
  moverJugador(dt); moverTrafico(dt); moverGente(dt); moverPolicia(dt);
  const m = MISIONES[mision];
  if (m) {
    if (m.fin?.()) cumplir();
    else if (m.a && dist(noa, centro(LUGARES[m.a])) < 120) {
      if (!noa.coche) { if (finAviso <= 0) avisar('Tienes que llegar en coche', 1.5); }
      else if (!m.parado || Math.abs(noa.coche.v) < 15) cumplir();
    } else if (m.tiempo && (reloj -= dt) <= 0) fallar('Demasiado tarde. Vuelve a intentarlo.');
  }
  if (finAviso > 0 && (finAviso -= dt) <= 0) $('aviso').hidden = true;
}

// ---------- Pintado ----------
let ancho, alto, dpr, zoom;
function medir() {
  dpr = Math.min(devicePixelRatio || 1, 2); ancho = innerWidth; alto = innerHeight;
  lienzo.width = ancho * dpr; lienzo.height = alto * dpr;
  zoom = Math.max(.62, Math.min(1.15, Math.min(ancho, alto) / 650));
}
addEventListener('resize', medir); medir();
const gotas = Array.from({ length: 110 }, () => ({ x: Math.random(), y: Math.random(), v: .5 + Math.random() }));
const camara = { x: noa.x, y: noa.y, z: 1 };
function pintarCoche(c, t) {
  g.save(); g.translate(c.x, c.y); g.rotate(c.a);
  g.fillStyle = '#00000055'; g.fillRect(-23, -9, 50, 27);
  g.fillStyle = '#111'; for (const x of [-18, 10]) for (const y of [-15, 10]) g.fillRect(x, y, 10, 5);
  g.fillStyle = c.color; g.beginPath(); g.roundRect(-25, -13, 50, 26, 8); g.fill();
  g.fillStyle = '#1b3540'; g.fillRect(4, -10, 9, 20); g.fillRect(-16, -10, 6, 20);
  g.fillStyle = '#fff3b0'; g.fillRect(22, -10, 3, 6); g.fillRect(22, 4, 3, 6);
  if (c.poli) { g.fillStyle = '#1d4e9e'; g.fillRect(-10, -13, 14, 26); const f = (t / 180 | 0) % 2; g.fillStyle = f ? '#3ea2ff' : '#ff4a32'; g.fillRect(-6, f ? -9 : 1, 6, 8); }
  g.restore();
}
function pintarPersona(p, color, caido) {
  g.save(); g.translate(p.x, p.y); g.rotate(caido ? p.a + 1.6 : p.a);
  g.fillStyle = '#00000040'; g.beginPath(); g.ellipse(3, 4, 9, 9, 0, 0, 7); g.fill();
  const s = Math.sin(p.paso) * 6;
  g.fillStyle = '#222'; g.fillRect(s - 3, -6, 8, 4); g.fillRect(-s - 3, 2, 8, 4);
  g.fillStyle = color; g.beginPath(); g.ellipse(0, 0, 6, 10, 0, 0, 7); g.fill();
  g.fillStyle = '#e8b896'; g.beginPath(); g.arc(1, 0, 5, 0, 7); g.fill();
  g.restore();
}
function pintar(dt, t) {
  const c = noa.coche, v = c ? Math.abs(c.v) : 0;
  const k = Math.min(1, dt * 5);
  camara.x += (noa.x + (c ? Math.cos(c.a) * c.v * .3 : 0) - camara.x) * k;
  camara.y += (noa.y + (c ? Math.sin(c.a) * c.v * .3 : 0) - camara.y) * k;
  camara.z += (zoom * (1 - v / 2200) - camara.z) * Math.min(1, dt * 2);
  const z = camara.z;
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#1f5266'; g.fillRect(0, 0, ancho, alto);
  g.translate(ancho / 2, alto / 2); g.scale(z, z); g.translate(-camara.x, -camara.y);
  const L = TROZO * T, mx = ancho / 2 / z, my = alto / 2 / z;
  for (let j = Math.max(0, (camara.y - my) / L | 0); j <= Math.min(9, (camara.y + my) / L | 0); j++)
    for (let i = Math.max(0, (camara.x - mx) / L | 0); i <= Math.min(9, (camara.x + mx) / L | 0); i++) g.drawImage(trozo(i, j), i * L, j * L);
  const visto = o => Math.abs(o.x - camara.x) < mx + 60 && Math.abs(o.y - camara.y) < my + 60;
  const m = MISIONES[mision];
  if (m?.a) {
    const p = centro(LUGARES[m.a]), r = 90 + Math.sin(t / 250) * 10;
    g.fillStyle = '#ffd23f33'; g.strokeStyle = '#ffd23f'; g.lineWidth = 6; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill(); g.stroke();
  }
  for (const p of gente) if (visto(p)) pintarPersona(p, p.color, p.caido > 0);
  for (const lista of [aparcados, trafico, policias]) for (const o of lista) if (visto(o)) pintarCoche(o, t);
  if (c) pintarCoche(c, t);
  else { pintarPersona(noa, '#ff4a32'); g.strokeStyle = '#ff4a32'; g.lineWidth = 2; g.beginPath(); g.arc(noa.x, noa.y, 17, 0, 7); g.stroke(); }
  // Flecha hacia el objetivo
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const objetivo = m?.a ? centro(LUGARES[m.a]) : m ? aparcados[0] : null;
  if (objetivo && dist(objetivo, noa) > 200) {
    const a = Math.atan2(objetivo.y - noa.y, objetivo.x - noa.x), sx = ancho / 2 + (noa.x - camara.x) * z, sy = alto / 2 + (noa.y - camara.y) * z;
    g.save(); g.translate(sx + Math.cos(a) * 75, sy + Math.sin(a) * 75); g.rotate(a);
    g.fillStyle = '#ffd23f'; g.strokeStyle = '#0b0b0b'; g.lineWidth = 2; g.beginPath(); g.moveTo(16, 0); g.lineTo(-8, -11); g.lineTo(-3, 0); g.lineTo(-8, 11); g.closePath(); g.fill(); g.stroke(); g.restore();
  }
  // Orballo
  g.strokeStyle = '#cfe4ee55'; g.lineWidth = 1; g.beginPath();
  for (const q of gotas) { q.y = (q.y + q.v * dt * .7) % 1; q.x = (q.x + dt * .08) % 1; g.moveTo(q.x * ancho, q.y * alto); g.lineTo(q.x * ancho + 2, q.y * alto + 10); }
  g.stroke();
}
const mini = $('mapa').getContext('2d'), fondoMini = document.createElement('canvas');
fondoMini.width = fondoMini.height = N;
{ const f = fondoMini.getContext('2d');
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { f.fillStyle = ['#1f5266','#b9b6aa','#3b3e44','#e2c98e','#5c8a4a','#9a8f84'][ver(x, y)]; f.fillRect(x, y, 1, 1); } }
function pintarMapa(t) {
  const e = 420 / W;
  mini.imageSmoothingEnabled = false; mini.drawImage(fondoMini, 0, 0, 420, 420);
  const punto = (p, r, color) => { mini.fillStyle = color; mini.strokeStyle = '#0b0b0b'; mini.lineWidth = 2; mini.beginPath(); mini.arc(p.x * e, p.y * e, r, 0, 7); mini.fill(); mini.stroke(); };
  const m = MISIONES[mision];
  if (m?.a) punto(centro(LUGARES[m.a]), 14 + Math.sin(t / 200) * 3, '#ffd23f');
  for (const p of policias) punto(p, 8, '#3ea2ff');
  punto(noa, 10, '#ff4a32');
  if ($('mapa').classList.contains('grande')) {
    mini.font = '700 11px ui-monospace,monospace'; mini.textAlign = 'center';
    for (const l of Object.values(LUGARES)) { mini.fillStyle = '#0b0b0b'; mini.fillText(l.n, Math.max(70, l.x * 4.2), l.y * 4.2 + (l === LUGARES.obelisco ? 16 : -6)); }
  }
}
function marcador() {
  const m = MISIONES[mision];
  $('dinero').textContent = dinero + ' €';
  $('estrellas').textContent = '★'.repeat(busca) + '☆'.repeat(3 - busca);
  let cerca = null, d = 1e9;
  for (const l of Object.values(LUGARES)) { const x = dist(noa, centro(l)); if (x < d) { d = x; cerca = l; } }
  const tx = noa.x / T, ty = noa.y / T;
  let calle = '';
  for (const c of CALLES) { let si = false; paraCada(c, (x, y) => { if (!si && Math.hypot(x + .5 - tx, y + .5 - ty) < 2) si = true; }); if (si) { calle = c.n; break; } }
  $('lugar').textContent = d < 250 ? cerca.n : calle;
  const html = m ? `<b>${m.t}${m.tiempo ? ' · ' + Math.ceil(reloj) + ' s' : ''}</b>${m.d}` : '<b>Ciudad libre</b>Has terminado todos los recados.';
  if ($('mision').innerHTML !== html) $('mision').innerHTML = html;
}

let antes = performance.now(), hud = 0;
function bucle(t) {
  const dt = Math.max(0, Math.min(.05, (t - antes) / 1000)); antes = t;
  if (activa) { actualizar(dt); musica(); }
  pintar(dt, t);
  if ((hud += dt) > .12) { marcador(); pintarMapa(t); hud = 0; }
  requestAnimationFrame(bucle);
}
function jugar() { $('portada').hidden = true; activa = true; encenderAudio(); antes = performance.now(); }
$('bJugar').onclick = () => { empezarMision(); jugar(); };
if (guardado?.mision) {
  $('bJugar').textContent = 'CONTINUAR'; $('bNuevo').hidden = false;
  $('bNuevo').onclick = () => { try { localStorage.removeItem('orballo'); } catch {} location.reload(); };
}
document.addEventListener('visibilitychange', () => { if (document.hidden) audio?.suspend(); else audio?.resume(); });
marcador(); pintarMapa(0); requestAnimationFrame(bucle);
