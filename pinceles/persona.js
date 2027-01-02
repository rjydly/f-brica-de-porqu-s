// Personas: un muñeco de cabeza grande, articulado, que se dibuja entero con el pincel del estilo.
//
//   p.persona(c, e, { x, suelo, alto, quien: "nora", pose: "corre", cara: "susto", mira: 1, t })
//
//   x, suelo   dónde pisa (el punto entre los pies)      alto   de los pies al pelo, en píxeles (en primer plano, 1800 o más)
//   quien      una de p.GENTE ("nora", "teo", "iris", "bruno", "lola", "samir", "abuelo") o su aspecto: { ...p.GENTE.teo, gorro: "casco" }
//   pose       una de p.POSES, o ["quieto", "corre", u] para pasar de una a otra con u de 0 a 1
//   cara       una de p.CARAS     mira: de -1 (izquierda) a 1 (derecha), hacia dónde mira y camina; miraY: de -1 (arriba) a 1 (abajo)
//   t          el segundo: respira, parpadea, corre o tiembla solo       ritmo: 1 normal, 2 el doble de rápido
//   habla: true mueve la boca · sudor: true · tinte: ["#6fa8ff", 0.4] tiñe la piel (frío, rojo, humo) · giro: gira el cuerpo entero, en radianes
//   manoI, manoD: [x, y] de la pantalla   lleva esa mano ahí (la I es la de la izquierda de la pantalla). El brazo solo hace lo que
//              haría uno de verdad (brazo.js): llega a 0,28 · alto del hombro y el codo cae solo a su sitio. Si está más lejos, la mano se
//              queda donde puede: acerca a la persona. Con «senala» el brazo va estirado: separa a la persona, de 0,24 a 0,28 · alto
//   delante: (c, r) => {}   dibuja lo que sujeta, por encima del cuerpo y por debajo de sus dedos: en r.manoD o r.manoI
// Devuelve { cabeza, boca, pecho, manoI, manoD, codoI, codoD, hombroI, hombroD, pieI, pieD, radio } en la pantalla: para pegarle cosas (radio: el de la cabeza).
// Va dentro de e.objeto. Varias personas: de lejos (suelo más arriba, más pequeñas) a cerca.
import { LIMITES, arco, codoDe, enArco, ladoLibre, limita, memoria, porAngulos, quienEs, sinSaltos } from "./brazo.js";
import { luminancia, mezclaColor, oscurece } from "./color.js";
import { rectRedondo, circulo, ovalo, gota } from "./formas.js";

const PIEL = { clara: "#ffd2b0", media: "#eeb083", morena: "#b97a50", oscura: "#7d4b32" };

export const GENTE = {
  nora: { piel: "clara", pelo: "largo", colorPelo: "#8a3f2b", ropa: "#ff7a3d", franja: "#ffd84d", pantalon: "#35508f", zapatos: "#f4f4f8" },
  teo: { piel: "morena", pelo: "rizado", colorPelo: "#2c2029", ropa: "#17b3a3", franja: "#ffffff", pantalon: "#3b3f63", zapatos: "#ffc83d" },
  iris: { piel: "media", pelo: "mono", colorPelo: "#4b2a4f", ropa: "#f2559a", franja: null, pantalon: "#2f6f8f", zapatos: "#7a5cff" },
  bruno: { piel: "clara", pelo: "corto", colorPelo: "#d9952f", ropa: "#4b7bec", franja: "#bfe3ff", pantalon: "#5a4a3c", zapatos: "#e8503a" },
  lola: { piel: "oscura", pelo: "afro", colorPelo: "#221a22", ropa: "#ffc83d", franja: "#ff5d5d", pantalon: "#6a3fa0", zapatos: "#ffffff" },
  samir: { piel: "media", pelo: "punta", colorPelo: "#1f1c2b", ropa: "#63c132", franja: null, pantalon: "#2b3a55", zapatos: "#ff7a3d", barba: true },
  abuelo: { piel: "clara", pelo: "calvo", colorPelo: "#e6e6ee", ropa: "#9a6bd6", franja: "#e9dcff", pantalon: "#6d6458", zapatos: "#3b3340", gafas: true },
};

// Medidas de un cuerpo de 1000 de alto, con el suelo en 0 y hacia arriba en negativo.
const M = { cadera: 300, hombro: 535, cabeza: 765, rx: 190, ry: 198, ancho: 118, brazo: LIMITES.largo, pierna: 135, gb: 60, gp: 82 };
const S = Math.sin, C = Math.cos, TAU = Math.PI * 2;

// Cada pose: manos y pies respecto a su sitio (los hombros y el suelo). cx, cy mueven la cadera; ladea, el tronco; cab, la cabeza.
const base = (f) => ({ cx: 0, cy: 7 * S(f * 2.2), ladea: 0, cab: 0.02 * S(f * 1.3), giro: 0, sube: 0, manoI: [-50, 268 + 4 * S(f * 2.2)], manoD: [50, 268 + 4 * S(f * 2.2)], pieI: [-66, 0], pieD: [66, 0], codo: 1, perfil: 0 });
export const POSES = {
  quieto: (f) => base(f),
  camina: (f, m) => { const w = f * 6.5, z = (k) => [S(w + k) * 105 * m, -Math.max(0, C(w + k)) * 55]; return { ...base(f), cy: -10 * Math.abs(C(w)), ladea: 0.04 * m, manoI: porAngulos(-4 - 26 * S(w), 32 - 8 * S(w), m), manoD: porAngulos(-4 + 26 * S(w), 32 + 8 * S(w), m), pieI: z(0), pieD: z(Math.PI), perfil: 0.7 }; },
  corre: (f, m) => { const w = f * 12.5, z = (k) => [(S(w + k) * 175 - 10) * m, -Math.max(0, C(w + k)) * 135]; return { ...base(f), cy: -26 * Math.abs(C(w)), ladea: 0.17 * m, cab: 0.05 * m, manoI: porAngulos(-8 - 48 * S(w), 98 - 12 * S(w), m), manoD: porAngulos(-8 + 48 * S(w), 98 + 12 * S(w), m), pieI: z(0), pieD: z(Math.PI), perfil: 1 }; },
  agachado: (f, m) => ({ ...base(f), cy: 165, ladea: 0.1 * m, manoI: [-62, 196 - 12 * m], manoD: [62, 196 + 12 * m], pieI: [-105, 0], pieD: [105, 0], encima: true }), // las manos, en las rodillas,
  cubierto: (f) => ({ ...base(f), cy: 178 + 3 * S(f * 21), ladea: 0, cab: 0.03 * S(f * 23), manoI: [-6, -226], manoD: [6, -226], pieI: [-115, 0], pieD: [115, 0], codo: -1, encima: true, hunde: 128 }), // de rodillas, con las manos sobre la cabeza
  sentado: (f) => ({ ...base(f), cy: 226 + 2 * S(f * 2.2), manoI: [-52, 190], manoD: [52, 190], pieI: [-52, 0], pieD: [52, 0], rodillas: true, encima: true }), // en el suelo, con las piernas cruzadas y las manos en las rodillas
  tumbado: (f, m) => ({ ...base(f), giro: (-Math.PI / 2) * m, manoI: [-44, 262], manoD: [44, 262], pieI: [-60, 0], pieD: [60, 0] }),
  senala: (f, m) => ({ ...base(f), cab: 0.05 * m, ...(m >= 0 ? { manoD: [268, -8 + 6 * S(f * 3)], codoD: -1, senalaD: true } : { manoI: [-268, -8 + 6 * S(f * 3)], codoI: -1, senalaI: true }) }),
  arriba: (f) => ({ ...base(f), manoI: [-150, -242 + 10 * S(f * 9)], manoD: [150, -242 - 10 * S(f * 9)], codo: -1 }),
  saluda: (f) => ({ ...base(f), manoD: [144 + 146 * S(2.88 - 0.3 * S(f * 9)), -25 + 146 * C(2.88 - 0.3 * S(f * 9))], codo: 1, codoD: -1 }),
  cuello: (f) => ({ ...base(f), cy: 14 + 5 * S(f * 14), ladea: 0.05 * S(f * 3), cab: 0.05 * S(f * 11), manoI: [72, 6], manoD: [-72, 6], codo: 1, encima: true }), // se lleva las manos a la garganta
  cabeza: (f) => ({ ...base(f), cab: 0.05 * S(f * 9), manoI: [-108, -205], manoD: [108, -205], codo: -1, encima: true }), // las manos a la cabeza
  boca: (f) => ({ ...base(f), manoI: [92, -108], manoD: [-92, -108], encima: true }), // se tapa la boca
  piensa: (f) => ({ ...base(f), cab: 0.07, manoI: [90, 95], manoD: [-62, -48], encima: true }),
  jarras: (f) => ({ ...base(f), manoI: [-16, 158], manoD: [16, 158] }),
  tiembla: (f) => ({ ...base(f), cx: 5 * S(f * 47), cy: 12, cab: 0.03 * S(f * 41), manoI: [150, 85], manoD: [-150, 110], pieI: [-48, 0], pieD: [48, 0], encima: true }), // abrazado a sí mismo
  empuja: (f, m) => ({ ...base(f), cx: -40 * m, cy: 35, ladea: 0.24 * m, manoI: porAngulos(66, 34, m), manoD: porAngulos(54, 46, m), pieI: [-120 * m - 20, 0], pieD: [60 * m + 20, 0], perfil: 0.7 }),
  salta: (f) => ({ ...base(f), sube: 120, manoI: [-186, -186], manoD: [186, -186], pieI: [-120, -40], pieD: [120, -70], codo: -1 }),
  cae: (f) => ({ ...base(f), sube: 60, giro: 0.25 * S(f * 3), manoI: [-214, -120 + 45 * S(f * 17)], manoD: [214, -120 - 45 * S(f * 17)], pieI: [-120 + 25 * S(f * 13), -70], pieD: [120, -40 + 25 * S(f * 15)], codo: -1 }),
  nada: (f) => ({ ...base(f), cy: 8 * S(f * 3), manoI: [-215, -40 + 55 * S(f * 6)], manoD: [215, -40 - 55 * S(f * 6)], pieI: [-60 + 35 * S(f * 7), -20], pieD: [60 + 35 * S(f * 7), -20], codo: -1 }),
};

// ojo: cuánto se abre; pupila: su tamaño; ceja: [altura, inclinación hacia dentro]; boca: [tipo, tamaño]
export const CARAS = {
  normal: { ojo: 1, pupila: 1, ceja: [0, 0], boca: ["sonrie", 0.55] },
  feliz: { ojo: 0.95, pupila: 1.1, ceja: [10, 0], boca: ["rie", 1] },
  contento: { ojo: 0, risa: true, pupila: 1, ceja: [12, 0], boca: ["rie", 1.1] },
  susto: { ojo: 1.28, pupila: 0.62, ceja: [30, 0.22], boca: ["o", 1.1] },
  grito: { ojo: 1.3, pupila: 0.5, ceja: [26, 0.32], boca: ["grita", 1.15] },
  preocupado: { ojo: 1.08, pupila: 0.85, ceja: [12, 0.38], boca: ["onda", 1] },
  triste: { ojo: 0.8, pupila: 1.05, ceja: [4, 0.45], boca: ["triste", 1] },
  enfado: { ojo: 0.82, pupila: 0.9, ceja: [-14, -0.42], boca: ["recta", 1] },
  dolor: { ojo: 0, prieto: true, pupila: 1, ceja: [-8, -0.2], boca: ["dientes", 1] },
  ahogo: { ojo: 1.3, pupila: 0.55, ceja: [22, 0.4], boca: ["o", 0.7] },
  dormido: { ojo: 0, pupila: 1, ceja: [2, 0.08], boca: ["o", 0.4] },
  duda: { ojo: 0.92, pupila: 1, ceja: [14, -0.12], tuerce: true, boca: ["lado", 1] },
  listo: { ojo: 0.75, pupila: 1.05, ceja: [4, -0.18], boca: ["lado", 1.2] },
};

const mez = (a, b, u) => a + (b - a) * u, par = (a, b, u) => [mez(a[0], b[0], u), mez(a[1], b[1], u)];
function junta(a, b, u) {
  const f = { ...(u < 0.5 ? a : b) };
  for (const k of ["cx", "cy", "ladea", "cab", "giro", "sube", "perfil"]) f[k] = mez(a[k], b[k], u);
  for (const k of ["pieI", "pieD"]) f[k] = par(a[k], b[k], u);
  for (const [k, m] of [["I", -1], ["D", 1]]) {
    const z = arco([m * a[`mano${k}`][0], a[`mano${k}`][1]], [m * b[`mano${k}`][0], b[`mano${k}`][1]], u);
    f[`mano${k}`] = [m * z[0], z[1]];
    f[`codo${k}`] = mez(a[`codo${k}`] ?? a.codo, b[`codo${k}`] ?? b.codo, u);
  }
  return f;
}
// La rodilla entre dos puntos, con los dos huesos de largo l. lado: hacia dónde se dobla. Devuelve [medio, fin].
function dobla([x0, y0], [x1, y1], l, lado) {
  let dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1;
  const tope = 1.96 * l;
  if (d > tope) { dx *= tope / d; dy *= tope / d; d = tope; }
  const h = Math.sqrt(Math.max(0, l * l - (d * d) / 4)) * lado;
  return [[x0 + dx / 2 - (dy / d) * h, y0 + dy / 2 + (dx / d) * h], [x0 + dx, y0 + dy]];
}

export function persona(c, e, { x = 540, suelo = 1400, alto = 800, quien = "nora", pose = "quieto", cara = "normal", mira = 0, miraY = 0, t = 0, ritmo = 1, habla = false, sudor = false, tinte, giro = 0, manoI, manoD, delante } = {}) {
  const q = typeof quien === "string" ? GENTE[quien] : quien;
  if (!q) throw new Error(`No hay nadie que se llame «${quien}». Están: ${Object.keys(GENTE).join(", ")}.`);
  const una = (n) => { if (!POSES[n]) throw new Error(`No existe la pose «${n}». Hay: ${Object.keys(POSES).join(", ")}.`); return POSES[n](t * ritmo, mira < 0 ? -1 : 1); };
  const P = Array.isArray(pose) ? junta(una(pose[0]), una(pose[1]), Math.max(0, Math.min(1, pose[2] ?? 1))) : una(pose);
  const K = CARAS[cara];
  if (!K) throw new Error(`No existe la cara «${cara}». Hay: ${Object.keys(CARAS).join(", ")}.`);

  const s = alto / 1000, tinta = e.color.contorno || e.color.oscuro, g = Math.max(3.2 / s, 9);
  let piel = PIEL[q.piel] || q.piel; if (tinte) piel = mezclaColor(piel, tinte[0], tinte[1]);
  const pielS = oscurece(piel, 0.13), pelo = q.colorPelo, ropa = q.ropa;
  // si la escena cambia de postura de golpe, el cuerpo tarda un instante en llegar (brazo.js)
  const yo = quienEs(q), CUERPO = ["cx", "cy", "sube", "ladea", "cab", "giro", "perfil"];
  const cu = sinSaltos(yo && `${yo}|cuerpo`, [...CUERPO.map((k) => P[k]), ...P.pieI, ...P.pieD], [30, 30, 40, 0.12, 0.12, 0.2, 0.3, 55, 55, 55, 55], 60 * Math.max(1, ritmo));
  CUERPO.forEach((k, i) => { P[k] = cu[i]; }); P.pieI = cu.slice(7, 9); P.pieD = cu.slice(9, 11);
  const total = P.giro + giro, tumba = Math.abs(S(P.giro));
  c.save();
  c.translate(x, suelo); c.scale(s, s);
  c.translate(0, -P.sube - tumba * (M.rx + 6)); c.rotate(total); if (tumba) c.translate(0, tumba * 500);
  c.lineJoin = c.lineCap = "round";
  const m0 = c.getTransform();
  // de la pantalla (las coordenadas de quien llama) a las del cuerpo, para las manos con destino
  const aCuerpo = ([px, py]) => { const a = -total, dx = (px - x) / s, dy = (py - suelo) / s + P.sube + tumba * (M.rx + 6); return [dx * C(a) - dy * S(a), dx * S(a) + dy * C(a) - tumba * 500]; };
  const aPantalla = ([bx, by]) => { const y1 = by + tumba * 500, dx = bx * C(total) - y1 * S(total), dy = bx * S(total) + y1 * C(total); return [x + dx * s, suelo + (dy - P.sube - tumba * (M.rx + 6)) * s]; };

  const rel = (camino, color) => { camino(c); c.lineWidth = g * 2; c.strokeStyle = tinta; c.stroke(); camino(c); c.fillStyle = color; c.fill(); };
  const plano = (camino, color) => { camino(c); c.fillStyle = color; c.fill(); };
  const dentro = (camino, pinta) => { c.save(); camino(c); c.clip(); pinta(); c.restore(); };
  const raya = (puntos, w, color) => { c.beginPath(); c.moveTo(...puntos[0]); if (puntos.length === 3) c.quadraticCurveTo(...puntos[1], ...puntos[2]); else c.lineTo(...puntos[1]); c.lineWidth = w; c.strokeStyle = color; c.stroke(); };
  const hueso = (pts, w, color) => { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); c.lineWidth = w; c.strokeStyle = color; c.stroke(); };

  // ---- el esqueleto
  const cad = [P.cx, -M.cadera + P.cy], tron = M.hombro - M.cadera;
  const gira = ([dx, dy], a) => [cad[0] + dx * C(a) - dy * S(a), cad[1] + dx * S(a) + dy * C(a)];
  const estrecha = 1 - 0.3 * P.perfil, hx = (M.ancho - 14) * (1 - 0.5 * P.perfil), homI = gira([-hx, -tron + 28], P.ladea), homD = gira([hx, -tron + 28], P.ladea);
  const cuello = gira([0, -tron], P.ladea), cen = gira([0, -tron - (M.cabeza - M.hombro) + (P.hunde || 0)], P.ladea * 0.6);
  // cada brazo, medido desde su hombro y hacia fuera del cuerpo: la mano que se pide, la que puede ser y el codo que le toca
  const deLado = Math.max(0, Math.min(1, (P.perfil - 0.2) / 0.4)), frente = mira < 0 ? -1 : 1;
  const pideBrazo = (l, ho, mano) => {
    const sg = l === "I" ? -1 : 1, m = mano ? aCuerpo(mano) : [ho[0] + P[`mano${l}`][0], ho[1] + P[`mano${l}`][1]], pide = [sg * (m[0] - ho[0]), m[1] - ho[1]];
    const op = { perfil: deLado, f: sg * frente }, lado = mez(mano ? ladoLibre(pide) : P[`codo${l}`] ?? P.codo, -sg * frente, deLado);
    const puede = limita(pide, lado, { ...op, senala: !!P[`senala${l}`] });
    if (mano && memoria.quejas) { const falta = Math.hypot(puede[0] - pide[0], puede[1] - pide[1]); if (falta > 60) memoria.quejas({ mano: l, falta: falta * s, cerca: Math.hypot(...pide) < Math.hypot(...puede) }); }
    const [u, v, z] = sinSaltos(yo && `${yo}|${l}`, [...puede, lado], [45, 45, 0.5], 60 * Math.max(1, ritmo), enArco);
    return codoDe([u, v], z, op).map(([a, b]) => [ho[0] + sg * a, ho[1] + b]);
  };
  const [coI, maI] = pideBrazo("I", homI, manoI), [coD, maD] = pideBrazo("D", homD, manoD);
  const pi = [P.pieI[0], P.pieI[1] - 26], pd = [P.pieD[0], P.pieD[1] - 26];
  const caI = [cad[0] - 54 * estrecha, cad[1] - 10], caD = [cad[0] + 54 * estrecha, cad[1] - 10], ml = P.perfil > 0.5 ? (mira < 0 ? 1 : -1) : 0;
  const [roI, toI] = P.rodillas ? [[-168, -52], [-pi[0], pi[1]]] : dobla(caI, pi, M.pierna, ml || 1), [roD, toD] = P.rodillas ? [[168, -52], [-pd[0], pd[1]]] : dobla(caD, pd, M.pierna, ml || -1);

  // ---- las piernas
  const pierna = (ca, ro, to, lejos) => {
    const col = lejos ? oscurece(q.pantalon, 0.16) : q.pantalon, haciaX = P.perfil > 0.5 ? (mira < 0 ? -1 : 1) : to[0] < cad[0] ? -0.45 : 0.45;
    const pie = (h) => { h.beginPath(); rectRedondo(h, to[0] - 46 + haciaX * 22, to[1] - 30, 92 + Math.abs(haciaX) * 20 - 6, 56, 26, false); };
    hueso([ca, ro, to], M.gp + g * 2, tinta); hueso([ca, ro, to], M.gp, col);
    rel(pie, q.zapatos);
    dentro(pie, () => { c.fillStyle = oscurece(q.zapatos, 0.3); c.fillRect(to[0] - 120, to[1] + 12, 240, 30); });
  };
  const brazo = (ho, co, ma, lejos) => {
    const col = lejos ? oscurece(ropa, 0.12) : ropa, me = par(co, ma, 0.25);
    hueso([ho, co, ma], M.gb + g * 2, tinta); hueso([co, ma], M.gb, piel);
    hueso([ho, co, me], M.gb + g * 0.4, col);
    rel((h) => circulo(h, ma[0], ma[1], 39), piel);
    const d = Math.atan2(ma[1] - co[1], ma[0] - co[0]); // el pulgar
    raya([[ma[0] + C(d - 1.9) * 12, ma[1] + S(d - 1.9) * 12], [ma[0] + C(d - 1.1) * 34, ma[1] + S(d - 1.1) * 34]], g * 0.6, pielS);
  };
  const detras = P.perfil > 0.5;
  // los brazos, una vez cada uno: el lejano, detrás del cuerpo; el que lleva la mano a un sitio, delante de todo
  const hechos = new Set(), pon = (l, lejos) => { if (hechos.has(l)) return; hechos.add(l); l === "I" ? brazo(homI, coI, maI, lejos) : brazo(homD, coD, maD, lejos); };
  const fijo = { I: !!manoI, D: !!manoD };

  // ---- lo de detrás: el pelo largo, la mochila, el brazo lejano
  const cabG = P.cab + P.ladea * 0.5, mx = Math.max(-1, Math.min(1, mira)) * 50, my = Math.max(-1, Math.min(1, miraY)) * 34;
  const conCabeza = (pinta) => { c.save(); c.translate(...cen); c.rotate(cabG); pinta(); c.restore(); };
  const { rx, ry } = M;
  if (q.mochila) { const a = cuello, w = q.mochila === true ? "#5b6bd6" : q.mochila; rel((h) => rectRedondo(h, a[0] - 142 - mx * 0.8, a[1] - 5, 284, 262, 60), w); }
  if (q.pelo === "largo") conCabeza(() => rel((h) => { h.beginPath(); h.moveTo(-rx - 22, -30); h.bezierCurveTo(-rx - 30, -ry * 1.45, rx + 30, -ry * 1.45, rx + 22, -30); h.lineTo(rx + 14, 205); h.quadraticCurveTo(rx - 10, 238, rx - 60, 226); h.lineTo(-rx + 60, 226); h.quadraticCurveTo(-rx + 10, 238, -rx - 14, 205); h.closePath(); }, oscurece(pelo, 0.12)));
  if (q.pelo === "afro") conCabeza(() => { const b = (h, k) => { h.beginPath(); for (let i = 0; i < 11; i++) { const a = Math.PI * (0.86 + (1.28 * i) / 10), px = C(a) * 172, py = S(a) * 172 - 24; h.moveTo(px + 92 * k, py); h.arc(px, py, 92 * k, 0, TAU); } }; rel((h) => b(h, 1), pelo); });
  if (q.pelo === "mono") conCabeza(() => rel((h) => circulo(h, -mx * 0.35, -ry - 62, 66), pelo));
  // de lado se ve el costado de la espalda: ese brazo y esa pierna van por delante del cuerpo, y los otros, por detrás
  if (detras) { { const l = mira < 0 ? "I" : "D"; if (!fijo[l]) pon(l, true); } mira < 0 ? pierna(caI, roI, toI, true) : pierna(caD, roD, toD, true); mira < 0 ? pierna(caD, roD, toD) : pierna(caI, roI, toI); }
  else if (!P.rodillas) { pierna(caI, roI, toI); pierna(caD, roD, toD); }

  // ---- el cuello y el tronco
  hueso([[cuello[0], cuello[1] + 24], [cen[0], cen[1] + 120]], 74 + g * 2, tinta); hueso([[cuello[0], cuello[1] + 24], [cen[0], cen[1] + 120]], 74, pielS);
  c.save(); c.translate(...cad); c.rotate(P.ladea);
  const an = M.ancho * estrecha, tr = (h) => { h.beginPath(); h.moveTo(-an + 34, -tron); h.quadraticCurveTo(-an - 14, -tron + 4, -an - 12, -tron + 70); h.lineTo(-an - 2, 26); h.quadraticCurveTo(-an, 46, -an + 24, 46); h.lineTo(an - 24, 46); h.quadraticCurveTo(an, 46, an + 2, 26); h.lineTo(an + 12, -tron + 70); h.quadraticCurveTo(an + 14, -tron + 4, an - 34, -tron); h.quadraticCurveTo(0, -tron + 40, -an + 34, -tron); h.closePath(); };
  rel(tr, ropa);
  dentro(tr, () => {
    if (q.franja) { c.fillStyle = q.franja; c.fillRect(-200, -112, 400, 40); }
    c.fillStyle = "rgba(20,16,50,0.13)"; c.fillRect(an - 34, -tron - 20, 90, 320);
    c.fillStyle = oscurece(q.pantalon, 0.1); c.fillRect(-200, 24, 400, 40);
    if (q.mochila) { const w = q.mochila === true ? "#5b6bd6" : q.mochila; c.fillStyle = w; c.fillRect(-an + 14, -tron - 10, 34, 210); c.fillRect(an - 48, -tron - 10, 34, 210); }
  });
  c.restore();
  if (P.rodillas) { pierna(caI, roI, toI); pierna(caD, roD, toD); }
  if (!P.encima && !detras) for (const l of ["I", "D"]) if (!fijo[l]) pon(l);

  // ---- la cabeza
  conCabeza(() => {
    const cab = (h) => { h.beginPath(); h.moveTo(-rx, -20); h.bezierCurveTo(-rx, -ry * 1.32, rx, -ry * 1.32, rx, -20); h.bezierCurveTo(rx, ry * 0.78, rx * 0.6, ry, 0, ry); h.bezierCurveTo(-rx * 0.6, ry, -rx, ry * 0.78, -rx, -20); h.closePath(); };
    for (const l of [-1, 1]) if (l * mira < 0.75) { rel((h) => ovalo(h, l * (rx + 4) - mx * 0.25, 22, 34, 42), piel); plano((h) => ovalo(h, l * (rx + 8) - mx * 0.25, 24, 14, 20), pielS); }
    rel(cab, piel);
    dentro(cab, () => { c.fillStyle = "rgba(20,16,50,0.09)"; ovalo(c, -46, -40, rx + 24, ry + 32); c.rect(400, -400, -800, 800); c.fill("evenodd"); });
    // mejillas
    c.globalAlpha *= 0.5; for (const l of [-1, 1]) plano((h) => ovalo(h, l * 108 + mx * 0.75, 72 + my * 0.5, 34, 24), "#ff7d7d"); c.globalAlpha /= 0.5;
    // ojos
    const cierra = K.ojo > 0 && K.ojo < 1.2 && (t * 0.31 + (q.ropa.charCodeAt(2) % 7) / 7) % 1 > 0.965 ? 0.08 : 1, oy = 8 + my * 0.7;
    for (const l of [-1, 1]) {
      const ox = l * 76 + mx, ab = K.ojo * cierra;
      if (K.risa) raya([[ox - 36, oy + 10], [ox, oy - 40], [ox + 36, oy + 10]], 15, tinta);
      else if (K.prieto) { raya([[ox - l * 32, oy - 24], [ox + l * 28, oy]], 14, tinta); raya([[ox - l * 32, oy + 24], [ox + l * 28, oy]], 14, tinta); }
      else if (ab < 0.2) raya([[ox - 36, oy + 2], [ox, oy + 26], [ox + 36, oy + 2]], 14, tinta);
      else {
        const rr = (h) => ovalo(h, ox, oy, 46 * Math.min(1.1, 0.55 + ab * 0.45), 56 * ab);
        rel(rr, "#ffffff");
        dentro(rr, () => { const px = ox + mx * 0.24, py = oy + my * 0.42, r = 27 * K.pupila; plano((h) => ovalo(h, px, py, r, r * 1.12), "#2a1c2e"); plano((h) => circulo(h, px - r * 0.32, py - r * 0.4, r * 0.34), "#ffffff"); });
      }
    }
    // nariz
    raya([[mx * 1.3 - 12, 56 + my * 0.6], [mx * 1.3, 70 + my * 0.6], [mx * 1.3 + 12, 56 + my * 0.6]], 10, oscurece(piel, 0.3));
    // barba, por debajo de la boca
    if (q.barba) dentro(cab, () => { plano((h) => { h.beginPath(); h.moveTo(-rx - 10, 60); h.quadraticCurveTo(-110 + mx * 0.6, 92, -72 + mx * 0.8, 88); h.quadraticCurveTo(mx * 0.8, 70, 72 + mx * 0.8, 88); h.quadraticCurveTo(110 + mx * 0.6, 92, rx + 10, 60); h.lineTo(rx + 10, 260); h.lineTo(-rx - 10, 260); h.closePath(); }, pelo); plano((h) => ovalo(h, mx, 122 + my * 0.6, 74, 46), piel); });
    // boca
    let [tipo, z] = K.boca; const bx = mx, by = 118 + my * 0.6;
    if (habla) { tipo = "habla"; z = 0.35 + 0.65 * Math.abs(S(t * 17) * C(t * 7.3)); }
    const roja = "#7c2036", lengua = "#ff7f86";
    if (tipo === "sonrie") raya([[bx - 44 * z - 8, by - 6], [bx, by + 34 * z], [bx + 44 * z + 8, by - 6]], 13, tinta);
    else if (tipo === "triste") raya([[bx - 36 * z, by + 18], [bx, by - 20 * z], [bx + 36 * z, by + 18]], 13, tinta);
    else if (tipo === "recta") raya([[bx - 40, by + 6], [bx + 40, by + 6]], 13, tinta);
    else if (tipo === "lado") raya([[bx - 34, by + 8], [bx + 14, by + 20], [bx + 48 * z, by - 12]], 13, tinta);
    else if (tipo === "onda") { c.beginPath(); c.moveTo(bx - 46, by + 10); c.quadraticCurveTo(bx - 30, by - 16, bx - 12, by + 4); c.quadraticCurveTo(bx + 6, by + 24, bx + 20, by + 4); c.quadraticCurveTo(bx + 32, by - 12, bx + 46, by + 8); c.lineWidth = 13; c.strokeStyle = tinta; c.stroke(); }
    else {
      const f = tipo === "rie" ? (h) => { h.beginPath(); h.moveTo(bx - 56 * z, by - 18); h.quadraticCurveTo(bx, by - 6, bx + 56 * z, by - 18); h.bezierCurveTo(bx + 50 * z, by + 58 * z, bx - 50 * z, by + 58 * z, bx - 56 * z, by - 18); h.closePath(); }
        : tipo === "dientes" ? (h) => rectRedondo(h, bx - 48, by - 20, 96, 44, 20)
        : tipo === "grita" ? (h) => rectRedondo(h, bx - 46 * z, by - 38 * z, 92 * z, 88 * z, 42 * z)
        : tipo === "habla" ? (h) => ovalo(h, bx, by + 4, 34, Math.max(5, 32 * z)) : (h) => ovalo(h, bx, by + 6, 27 * z, 36 * z);
      rel(f, tipo === "dientes" ? "#ffffff" : roja);
      dentro(f, () => {
        if (tipo === "dientes") { c.fillStyle = tinta; c.fillRect(bx - 50, by, 100, 5); for (const k of [-24, 0, 24]) c.fillRect(bx + k - 2, by - 24, 5, 52); return; }
        if (tipo === "rie" || tipo === "grita") { c.fillStyle = "#ffffff"; c.fillRect(bx - 70, by - 46 * z, 140, tipo === "rie" ? 40 * z : 26 * z); }
        plano((h) => ovalo(h, bx, by + (tipo === "o" ? 40 : 52) * z, 34 * z, 22 * z), lengua);
      });
    }
    // el pelo de delante
    const fle = (h, bajo) => { h.beginPath(); h.moveTo(-rx - 12, 6); h.bezierCurveTo(-rx - 26, -ry * 1.46, rx + 26, -ry * 1.46, rx + 12, 6); h.quadraticCurveTo(rx - 4, -58, rx - 34, -78); bajo(h); h.quadraticCurveTo(-rx + 4, -58, -rx - 12, 6); h.closePath(); };
    const lado = mira < 0 ? -1 : 1;
    if (q.pelo === "largo" || q.pelo === "mono") rel((h) => fle(h, (k) => { k.quadraticCurveTo(70 * lado + 20, -96, 34 * lado, -150); k.quadraticCurveTo(-60, -84, -rx + 34, -78); }), pelo);
    else if (q.pelo === "corto" || (q.pelo === "punta" && q.gorro)) rel((h) => fle(h, (k) => { k.quadraticCurveTo(100, -128, 60, -104); k.quadraticCurveTo(10, -140, -30, -102); k.quadraticCurveTo(-80, -132, -rx + 34, -78); }), pelo);
    else if (q.pelo === "afro") rel((h) => fle(h, (k) => { k.quadraticCurveTo(80, -130, 0, -126); k.quadraticCurveTo(-80, -130, -rx + 34, -78); }), pelo);
    else if (q.pelo === "rizado") rel((h) => { h.beginPath(); for (const [a, b, r] of [[-182, -56, 40], [-150, -124, 58], [-92, -178, 64], [-18, -200, 66], [60, -192, 64], [122, -150, 60], [172, -92, 46], [186, -44, 32], [-60, -128, 46], [20, -136, 46], [92, -116, 42]]) { h.moveTo(a + r, b); h.arc(a, b, r, 0, TAU); } }, pelo);
    else if (q.pelo === "punta" && !q.gorro) rel((h) => { h.beginPath(); h.moveTo(-rx - 8, 0); h.lineTo(-rx - 30, -104); h.lineTo(-rx + 14, -96); h.lineTo(-150, -226); h.lineTo(-86, -186); h.lineTo(-48, -276); h.lineTo(4, -204); h.lineTo(66, -280); h.lineTo(92, -186); h.lineTo(164, -218); h.lineTo(rx - 8, -96); h.lineTo(rx + 32, -96); h.lineTo(rx + 8, 0); h.quadraticCurveTo(rx - 8, -70, rx - 44, -88); h.lineTo(76, -118); h.lineTo(30, -86); h.lineTo(-24, -122); h.lineTo(-74, -88); h.lineTo(-rx + 40, -96); h.closePath(); }, pelo);
    else if (q.pelo === "calvo") for (const l of [-1, 1]) if (l * mira < 0.75) rel((h) => { h.beginPath(); for (const [a, b, r] of [[rx - 6, -34, 34], [rx + 6, 2, 28]]) { h.moveTo(l * a + r, b); h.arc(l * a, b, r, 0, TAU); } }, pelo);
    // las cejas, por encima del pelo: la cara se lee siempre
    for (const l of [-1, 1]) {
      const [alt, inc] = K.ceja, ox = l * 76 + mx, cy = oy - 62 - 22 * Math.min(1, K.ojo) - alt - (K.tuerce && l > 0 ? 24 : 0), a = l * inc;
      raya([[ox - 36 * C(a), cy - 36 * S(a)], [ox + 36 * C(a), cy + 36 * S(a)]], 19, luminancia(pelo) < 0.2 ? "#0f0b18" : mezclaColor(pelo, "#2a1c2e", 0.45));
    }
    // lo que lleva puesto
    const casq = (h, y0 = -58) => { h.beginPath(); h.moveTo(-rx - 22, y0); h.bezierCurveTo(-rx - 30, -ry * 1.62, rx + 30, -ry * 1.62, rx + 22, y0); h.closePath(); }, colG = q.colorGorro || "#e8503a";
    if (q.gorro === "gorra") { rel((h) => casq(h, -76), colG); rel((h) => rectRedondo(h, lado > 0 ? -40 : -rx - 110, -104, rx + 150, 42, 21), oscurece(colG, 0.15)); rel((h) => circulo(h, 0, -ry - 48, 16), colG); }
    if (q.gorro === "lana") { rel((h) => circulo(h, 0, -ry - 70, 48), "#ffffff"); rel((h) => casq(h, -84), colG); rel((h) => rectRedondo(h, -rx - 30, -124, 2 * rx + 60, 66, 30), oscurece(colG, 0.14)); }
    if (q.gorro === "corona") rel((h) => { h.beginPath(); h.moveTo(-118, -ry + 34); h.lineTo(-138, -ry - 92); h.lineTo(-66, -ry - 36); h.lineTo(0, -ry - 118); h.lineTo(66, -ry - 36); h.lineTo(138, -ry - 92); h.lineTo(118, -ry + 34); h.quadraticCurveTo(0, -ry + 2, -118, -ry + 34); h.closePath(); }, q.colorGorro || "#ffcc33");
    if (q.gorro === "casco") { rel((h) => casq(h, -70), colG); plano((h) => rectRedondo(h, -26, -ry - 66, 52, 150, 20), oscurece(colG, 0.14)); rel((h) => rectRedondo(h, -rx - 48, -96, 2 * rx + 96, 36, 18), colG); }
    if (q.gafas) { for (const l of [-1, 1]) { c.lineWidth = 12; c.strokeStyle = tinta; circulo(c, l * 78 + mx, oy, 68); c.stroke(); } raya([[mx - 12, oy - 6], [mx + 12, oy - 6]], 12, tinta); }
    if (sudor) for (const [a, b, r, f] of [[-150, -70, 22, 0], [160, -40, 18, 0.5]]) { const u = (t * 0.8 * ritmo + f) % 1; c.save(); c.globalAlpha *= S(Math.PI * u); rel((h) => gota(h, a, b + u * 110, r), "#8fdcff"); c.restore(); }
  });
  const pts = { cabeza: aPantalla(cen), boca: aPantalla([cen[0] + mx, cen[1] + 118]), pecho: aPantalla(par(cad, cuello, 0.6)), manoI: aPantalla(maI), manoD: aPantalla(maD), codoI: aPantalla(coI), codoD: aPantalla(coD), hombroI: aPantalla(homI), hombroD: aPantalla(homD), pieI: aPantalla(toI), pieD: aPantalla(toD), radio: rx * s };
  if (delante) { c.restore(); c.save(); delante(c, pts); c.restore(); c.save(); c.setTransform(m0); c.lineJoin = c.lineCap = "round"; }
  pon("I"); pon("D");
  c.restore();
  return pts;
}
