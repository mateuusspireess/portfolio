// Seleção de projetos em 3D, estilo "character select": um objeto por trabalho, o escolhido no centro sobre um pedestal.
import * as THREE from 'three';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = document.getElementById('stage');
const WORKS = window.WORKS;

/* ---------- renderer, estúdio ---------- */
const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'});
renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
el.appendChild(renderer.domElement); el.classList.add('gl');

function softTex(edge) {
  const n = 64, c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d'), img = x.createImageData(n, n);
  const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = (i + .5) / n, v = (j + .5) / n, a = sm(0, edge, u) * sm(1, 1 - edge, u) * sm(0, edge, v) * sm(1, 1 - edge, v);
    const k = (j * n + i) * 4, g = Math.round(255 * a); img.data[k] = img.data[k + 1] = img.data[k + 2] = g; img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0); return new THREE.CanvasTexture(c);
}
function studio() {
  const s = new THREE.Scene(); s.background = new THREE.Color(0);
  const box = (w, h, col, k, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: softTex(.42), color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide})); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(4.5, 7, 0xfff6ee, 3, -4.4, .8, 3.4);
  box(3.4, 6, 0xeef0ff, .7, 4.6, .2, 2.6);
  box(7, 4.5, 0xffffff, 1.3, 0, 6, .6);
  box(1.2, 8, 0x8670d6, 6, 5, 0, -3.2);
  box(1.2, 8, 0x98a2ff, 3, -5, 0, -3.2);
  box(10, 10, 0x8090b0, .08, 0, -5, 0);
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, .02).texture; pm.dispose(); return t;
}
const scene = new THREE.Scene();
scene.environment = studio();
scene.fog = new THREE.Fog(0x0b0d1a, 8.5, 15);
const cam = new THREE.PerspectiveCamera(30, 1, .1, 60);
cam.position.set(0, .55, 9.2); cam.lookAt(0, .1, 0);
const key = new THREE.DirectionalLight(0xfff4ea, 1.4); key.position.set(-3, 3, 5); scene.add(key);
const fill = new THREE.DirectionalLight(0xc9ceff, .4); fill.position.set(3, 0, 3); scene.add(fill);
const rim = new THREE.SpotLight(0x8670d6, 30, 14, .55, .6, 1); rim.position.set(2.5, 1, -3); scene.add(rim);

/* ---------- pedestal ---------- */
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(.45, 'rgba(255,255,255,.17)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
const ped = new THREE.Group(); ped.position.y = -1.32; scene.add(ped);
const glow = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 5.5), new THREE.MeshBasicMaterial({map: glowTex, color: 0xa59cff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}));
glow.rotation.x = -Math.PI / 2; ped.add(glow);
const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, .012, 8, 128), new THREE.MeshBasicMaterial({color: 0x98a2ff, transparent: true, opacity: .9}));
ring.rotation.x = -Math.PI / 2; ped.add(ring);
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.75, .006, 8, 128), new THREE.MeshBasicMaterial({color: 0x8670d6, transparent: true, opacity: .45}));
ring2.rotation.x = -Math.PI / 2; ped.add(ring2);
const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.55, .08, 96), new THREE.MeshPhysicalMaterial({color: 0x15182e, metalness: .6, roughness: .35, clearcoat: 1}));
disc.position.y = -.05; ped.add(disc);

/* ---------- construtores ---------- */
const tl = new THREE.TextureLoader();
const tex = url => new Promise(ok => tl.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; ok(t); }, undefined, () => ok(null)));
function fit(obj, size = 2.1) {
  const b = new THREE.Box3().setFromObject(obj), s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  const k = size / Math.max(s.x, s.y, s.z); const g = new THREE.Group(); obj.position.sub(c); g.add(obj); g.scale.setScalar(k); return g;
}
function rrect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
function faceGeo(shape, w, h) {
  const g = new THREE.ShapeGeometry(shape, 16), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
}
// app icon / tile: corpo arredondado + face com a arte
async function tile(url, color, {w = 2, h = 2, r = .42, d = .32} = {}) {
  const t = await tex(url), g = new THREE.Group(), sh = rrect(w, h, r);
  const body = new THREE.ExtrudeGeometry(sh, {depth: d, bevelEnabled: true, bevelThickness: .07, bevelSize: .07, bevelSegments: 5, curveSegments: 16});
  body.translate(0, 0, -d / 2);
  g.add(new THREE.Mesh(body, new THREE.MeshPhysicalMaterial({color, metalness: .1, roughness: .32, clearcoat: 1, clearcoatRoughness: .12})));
  const fm = new THREE.MeshPhysicalMaterial({map: t, roughness: .3, clearcoat: 1, clearcoatRoughness: .08});
  const f = new THREE.Mesh(faceGeo(sh, w, h), fm); f.position.z = d / 2 + .072; g.add(f);
  const b = new THREE.Mesh(faceGeo(sh, w, h), fm); b.position.z = -d / 2 - .072; b.rotation.y = Math.PI; g.add(b);
  return g;
}
// logo extrudado de verdade: contornos vetoriais (assets/shapes.json) viram sólidos com chanfro
const shapesP = fetch('assets/shapes.json').then(r => r.json());
const ZERO2 = [0, 0, 0, 0].map(() => new THREE.Vector2());
async function extruded(parts, {size = 2.2, depth = .3, bevel = .02} = {}) {
  const S = await shapesP, g = new THREE.Group();
  const uv = {
    generateTopUV: (geo, v, a, b, c) => [a, b, c].map(i => new THREE.Vector2(v[i * 3] / size + .5, v[i * 3 + 1] / size + .5)),
    generateSideWallUV: () => ZERO2.map(p => p.clone())
  };
  const pts = a => { const out = []; for (let i = 0; i < a.length; i += 2) out.push(new THREE.Vector2(a[i] * size, a[i + 1] * size)); return out; };
  for (const p of parts) {
    const shapes = S[p.key].map(s => { const sh = new THREE.Shape(pts(s.o)); s.h.forEach(h => sh.holes.push(new THREE.Path(pts(h)))); return sh; });
    const geo = new THREE.ExtrudeGeometry(shapes, {depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * .7, bevelSegments: 3, curveSegments: 4, UVGenerator: uv});
    geo.translate(0, 0, -depth / 2);
    g.add(new THREE.Mesh(geo, [p.face, p.side]));
  }
  g.userData.front = depth / 2 + bevel;
  return g;
}
const phys = o => new THREE.MeshPhysicalMaterial(Object.assign({roughness: .3, metalness: .1, clearcoat: 1, clearcoatRoughness: .1}, o));
const ticks = [];
// logo em relevo sobre um corpo sólido (ícone de app ou moeda), dos dois lados
async function relief(body, parts, front, size) {
  const g = new THREE.Group(); g.add(body);
  for (const s of [1, -1]) { const l = await extruded(parts, {size, depth: .07, bevel: .018}); l.position.z = s * (front + .03); if (s < 0) l.rotation.y = Math.PI; g.add(l); }
  return g;
}
const slab = (w, h, r, d, mat) => { const geo = new THREE.ExtrudeGeometry(rrect(w, h, r), {depth: d, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 5, curveSegments: 20}); geo.translate(0, 0, -d / 2); return new THREE.Mesh(geo, mat); };
const flashscore = () => relief(slab(1.95, 1.95, .46, .26, phys({color: 0x002a36, roughness: .22})), [
  {key: 'fsw', face: phys({color: 0xf6f8fa}), side: phys({color: 0x9fb0b8})},
  {key: 'fsr', face: phys({color: 0xff0046}), side: phys({color: 0xb80032})}], .19, 2.05);
function onefootball() {
  const c = new THREE.Shape(); c.absarc(0, 0, 1, 0, Math.PI * 2, false);
  const geo = new THREE.ExtrudeGeometry(c, {depth: .2, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 6, curveSegments: 72}); geo.translate(0, 0, -.1);
  return relief(new THREE.Mesh(geo, phys({color: 0xd8fa3c, roughness: .28})), [{key: 'of', face: phys({color: 0x0a0a0a}), side: phys({color: 0x1a1a1a})}], .16, 2.1);
}
// celular com um dos vídeos do sistema tocando na tela (o vídeo só é baixado quando o projeto é escolhido)
async function phone() {
  const g = new THREE.Group(), w = 1.2, h = 2.13, base = 'media/vid/OUT_BolaDeOuro_Messi_x_CR7';
  g.add(slab(w + .06, h + .06, .17, .1, phys({color: 0x23262e, metalness: .85, roughness: .3})));
  const poster = await tex(base + '.jpg'), sh = rrect(w, h, .13), m = new THREE.MeshBasicMaterial({map: poster, toneMapped: false});
  for (const s of [1, -1]) { const f = new THREE.Mesh(faceGeo(sh, w, h), m); f.position.z = s * .113; if (s < 0) f.rotation.y = Math.PI; g.add(f); }
  let v = null;
  ticks.push(() => {
    const mine = !reduce && WORKS[sel].m === 'tpl';
    if (mine && !v) {
      v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('playsinline', ''); v.src = base + '.mp4';
      v.addEventListener('playing', () => { const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; m.map = t; m.needsUpdate = true; }, {once: true});
    }
    if (v && mine === v.paused) { if (mine) v.play().catch(() => {}); else v.pause(); }
  });
  stopVideo = () => { if (v && !v.paused) v.pause(); };
  return fit(g, 2.5);
}
let stopVideo = () => {};
const card = (n, color, o) => tile('assets/th/' + n + '.webp', color, Object.assign({w: 1.72, h: 2.15, r: .1, d: .06}, o));
// fotomontagem aberta em camadas
async function layers() {
  const g = new THREE.Group(), a = await Promise.all(['man06', 'man10', 'man01'].map(n => card(n, 0x1a2348)));
  a.forEach((c, i) => { c.position.set([0, -.42, .42][i], [0, .12, .2][i], [.34, -.02, -.38][i]); c.rotation.z = [0, .13, -.13][i]; g.add(c); });
  return fit(g, 2.55);
}
const BUILD = {
  fs: flashscore, tpl: phone, of: onefootball,
  tpt: () => extruded([{key: 'tpt', face: phys({color: 0xf6f1e6}), side: phys({color: 0xb5a98f, metalness: .4, roughness: .35})}], {size: 2.1, depth: .42, bevel: .05}),
  m90: () => extruded([
    {key: 'm90o', face: phys({color: 0xff5a00}), side: phys({color: 0xc23f00, roughness: .4})},
    {key: 'm90w', face: phys({color: 0xf4f4f7}), side: phys({color: 0x9a9cab, metalness: .4, roughness: .35})}
  ], {size: 2.3, depth: .32}),
  cwc: () => card('cwc09', 0xd9a441, {d: .14}),
  man: layers
};

/* ---------- carrossel ---------- */
const items = WORKS.map((w, i) => { const outer = new THREE.Group(), spin = new THREE.Group(); outer.add(spin); scene.add(outer); outer.userData = {i, spin, ph: i * 1.3}; return outer; });
let sel = 0, cur = 0, spinSel = 0;
// cada objeto entra (cresce) assim que fica pronto, sem esperar os outros
const loaded = WORKS.map((w, i) => BUILD[w.m]().then(o => { items[i].userData.spin.add(o); items[i].userData.flat = !!o.userData.flat; items[i].userData.ready = true; }).catch(e => console.warn(w.m, e)));
items.forEach(o => { o.userData.k = 0; });

/* ---------- tema de cada trabalho: aparece ao CLICAR (passar o mouse só troca o objeto) ---------- */
const THEMES = {
  fs:  {bg: '#03141b', light: 0xff0046},
  tpl: {bg: '#04181a', light: 0x1fb8a8},
  of:  {bg: '#0c0f04', light: 0xd8fa3c},
  tpt: {bg: '#100f0d', light: 0xf3ead8},
  m90: {bg: '#0a0604', light: 0xff5a00},
  cwc: {bg: '#110c03', light: 0xffc04d},
  man: {bg: '#060a1e', light: 0x4d6bff}
};
// os fundos ficam na seção inteira (index.html, .tbg); aqui só ligamos a camada certa
const sec = el.closest('section'), tbg = sec && sec.querySelector('.tbg');
const DEF = {light: 0x8670d6, ring: 0x98a2ff, fog: 0x0b0d1a};
let themed = -1;
const tgt = {rim: new THREE.Color(DEF.light), ring: new THREE.Color(DEF.ring), ring2: new THREE.Color(DEF.light), glow: new THREE.Color(0xa59cff), fog: new THREE.Color(DEF.fog), disc: new THREE.Color(0x15182e), blur: 0};
const now = {blur: 0};
function setTheme(i) {
  themed = i;
  const th = i < 0 ? null : THEMES[WORKS[i].m];
  el.classList.toggle('themed', !!th);
  if (tbg) for (const c of tbg.children) c.classList.toggle('on', !!th && c.dataset.m === WORKS[i].m);
  const L = th ? th.light : DEF.light;
  tgt.rim.set(L); tgt.ring.set(th ? th.light : DEF.ring).lerp(new THREE.Color(0xffffff), th ? .25 : 0); tgt.ring2.set(L);
  tgt.glow.set(th ? th.light : 0xa59cff); tgt.fog.set(th ? th.bg : DEF.fog);
  tgt.disc.set(th ? th.light : 0x15182e); if (th) tgt.disc.multiplyScalar(.14);
  // o resto da aba (lista, setas, botões, linhas) lê a cor do trabalho por CSS
  if (sec) sec.dataset.t = th ? WORKS[i].m : '';
  tgt.blur = th ? 1 : 0;
}
// clique (lista, setas, teclado, arrastar, clicar no objeto) liga o tema; passar o mouse em outro trabalho volta ao padrão
function go(i, click = true) {
  sel = (i + WORKS.length) % WORKS.length;
  if (click) setTheme(sel); else if (sel !== themed) setTheme(-1);
  window.onSel && window.onSel(sel);
}
window.SEL = {go, get: () => sel};

function themeFrame(t, dt) {
  const k = Math.min(1, dt * 3.5);
  rim.color.lerp(tgt.rim, k); ring.material.color.lerp(tgt.ring, k); ring2.material.color.lerp(tgt.ring2, k);
  glow.material.color.lerp(tgt.glow, k); scene.fog.color.lerp(tgt.fog, k); disc.material.color.lerp(tgt.disc, k);
  now.blur += (tgt.blur - now.blur) * Math.min(1, dt * 3);
}

/* ---------- interação ---------- */
let px = 0, py = 0, down = null, moved = 0;
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
el.addEventListener('pointermove', e => {
  const r = el.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5;
  if (down) { const dx = e.clientX - down.x; moved = Math.max(moved, Math.abs(dx)); if (Math.abs(dx) > 60) { go(sel + (dx < 0 ? 1 : -1)); down.x = e.clientX; } }
});
el.addEventListener('pointercancel', () => { down = null; });
el.addEventListener('pointerleave', () => { px = py = 0; down = null; });
el.addEventListener('pointerdown', e => { down = {x: e.clientX}; moved = 0; el.setPointerCapture(e.pointerId); });
el.addEventListener('pointerup', e => {
  if (down && moved < 6) {
    const r = el.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(v2, cam);
    const hit = ray.intersectObjects(items, true)[0];
    if (hit) { let o = hit.object; while (o && o.userData.i === undefined) o = o.parent; if (o && o.userData.i !== sel) go(o.userData.i); }
  }
  down = null;
});
el.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { go(sel + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(sel - 1); e.preventDefault(); } });

/* ---------- desfoque dos objetos de trás (ao clicar) ----------
   1º passe: os outros objetos vão para uma textura; ela é desenhada desfocada; 2º passe: o escolhido + pedestal por cima, nítidos */
const rt = new THREE.WebGLRenderTarget(1, 1, {type: THREE.HalfFloatType, samples: 4});
const blurMat = new THREE.ShaderMaterial({
  uniforms: {map: {value: rt.texture}, px: {value: new THREE.Vector2(1, 1)}, r: {value: 0}, op: {value: 1}},
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `uniform sampler2D map;uniform vec2 px;uniform float r,op;varying vec2 vUv;
  void main(){
    vec4 c=vec4(0.);float w=0.;
    for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++){vec2 o=vec2(float(i),float(j));float k=exp(-dot(o,o)/7.);c+=texture2D(map,vUv+o*px*r)*k;w+=k;}
    c/=w;float a=c.a;
    gl_FragColor=vec4(a>.001?c.rgb/a:vec3(0.),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    a*=op;
    gl_FragColor=vec4(gl_FragColor.rgb*a,a);
  }`,
  depthTest: false, depthWrite: false, transparent: true,
  blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor
});
const post = new THREE.Scene(), pcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blurMat); quad.frustumCulled = false; post.add(quad);
const dbs = new THREE.Vector2();
function draw() {
  const b = now.blur;
  if (b < .01) { renderer.render(scene, cam); return; }
  // ao clicar, os outros objetos somem (fade) e fica só o escolhido no pedestal
  const front = items[sel], vis = items.map(o => o.visible), others = b < .99;
  if (others) {
    ped.visible = false; front.visible = false;
    renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, cam);
    renderer.setRenderTarget(null);
  }
  ped.visible = true; items.forEach((o, i) => { o.visible = o === front ? vis[i] : false; });
  blurMat.uniforms.r.value = 0; blurMat.uniforms.op.value = 1 - b;
  renderer.autoClear = false; renderer.clear(); if (others) renderer.render(post, pcam); renderer.render(scene, cam); renderer.autoClear = true;
  items.forEach((o, i) => { o.visible = vis[i]; });
}

/* ---------- loop ---------- */
let on = true, last = 0, mob = false;
const size = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; mob = w < 640;
  renderer.getDrawingBufferSize(dbs); rt.setSize(dbs.x, dbs.y); blurMat.uniforms.px.value.set(1 / dbs.x, 1 / dbs.y);
  cam.position.z = mob ? 11.5 : 9.2; cam.updateProjectionMatrix(); };
const ro = new ResizeObserver(size); ro.observe(el); size();
const io = new IntersectionObserver(es => { on = es[es.length - 1].isIntersecting; }); io.observe(el);
let cx = 0, cy = 0, first = true;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, last ? (t - last) / 1000 : 0); last = t;
  if (!on || document.hidden || document.documentElement.classList.contains('incase')) { stopVideo(); return; }   // pausa enquanto um case está aberto
  const n = WORKS.length;
  // caminho mais curto ao dar a volta
  let d = sel - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
  cur += d * Math.min(1, dt * 6); cur = (cur + n) % n;
  const gap = mob ? 2.6 : 3.1, tanH = Math.tan(cam.fov * Math.PI / 360) * cam.aspect;
  items.forEach(o => {
    let off = o.userData.i - cur; if (off > n / 2) off -= n; if (off < -n / 2) off += n;
    const ao = Math.abs(off), a = Math.min(1, ao);
    // os de fora encolhem e somem antes de chegar na borda do palco, em vez de serem cortados
    const out = Math.max(0, Math.min(1, ((mob ? 1.9 : 2.6) - ao) / .7)), s = (1 - a * .45) * out;
    const z = -Math.min(3.5, ao) * 1.9;
    let x = gap * (ao <= 1 ? ao : 1 + (ao - 1) * .45);
    x = Math.min(x, Math.max(0, (cam.position.z - z) * tanH - 1.35 * s));   // cabe inteiro dentro do quadro
    o.position.set(Math.sign(off) * x, (reduce ? 0 : Math.sin(t / 900 + o.userData.ph) * .06) + a * .15, z);
    if (o.userData.ready) o.userData.k = Math.min(1, o.userData.k + dt * 2.2);
    const kk = o.userData.k, pop = 1 - Math.pow(1 - kk, 3);
    o.scale.setScalar(Math.max(s * pop, .001));
    o.visible = out > 0;
    const sp = o.userData.spin;
    if (o.userData.flat) { sp.rotation.y += ((o.userData.i === sel ? px * .5 : 0) - sp.rotation.y) * .08; sp.rotation.x += ((o.userData.i === sel ? py * .25 : 0) - sp.rotation.x) * .08; }
    else if (o.userData.i === sel) { spinSel += reduce ? 0 : dt * .55; sp.rotation.y += ((Math.sin(spinSel) * .7 + px * 1.2) - sp.rotation.y) * .08; sp.rotation.x += (py * .35 - sp.rotation.x) * .08; }
    else if (!reduce) { sp.rotation.y += dt * .25; sp.rotation.x *= .95; }
  });
  ticks.forEach(f => f(reduce ? 4000 : t, dt));
  ring.rotation.z += dt * .3; ring2.rotation.z -= dt * .2;
  ring.scale.setScalar(1 + (reduce ? 0 : Math.sin(t / 700) * .015));
  cx += (px * .6 - cx) * .05; cy += (-py * .3 - cy) * .05;
  cam.position.x = cx; cam.position.y = .55 + cy; cam.lookAt(0, .1, 0);
  rim.position.x += ((2.5 + px * 3) - rim.position.x) * .06;
  themeFrame(t, dt);
  draw();
  if (first) { first = false; el.classList.add('live'); }
}
// o palco (pedestal, luzes) começa na hora; os objetos aparecem um a um conforme carregam
requestAnimationFrame(frame);
