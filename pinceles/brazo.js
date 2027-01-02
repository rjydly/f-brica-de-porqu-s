// Cómo se mueve un brazo de p.persona. No se usa desde una escena: persona.js pasa por aquí cada brazo de cada fotograma, así que
// ninguna escena puede dibujar uno imposible. guia/dibujo.md («Los brazos») lo cuenta con palabras.
//
// Un brazo es un hueso de hombro a codo y otro igual de codo a mano. Se mide desde el hombro de su lado: u hacia fuera del cuerpo,
// v hacia abajo. El ángulo del hombro es el del hueso de arriba (0 colgando, 90 en cruz, 180 arriba; negativo, hacia el pecho o la
// espalda). El del codo es lo que se dobla (0 recto).
export const LIMITES = {
  largo: 146,          // cada hueso, en un cuerpo de 1000
  codo: [23, 140],     // nunca del todo recto; doblado del todo, la mano queda a 0,1 del hombro; más cerca, está delante
  senala: 60,          // al señalar, el codo se dobla esto como mucho: la mano se aleja de la cara
  cara: 140,           // al señalar hacia arriba, la mano no pasa por delante de la cabeza
  detras: -65,         // de perfil, lo que va el hombro hacia atrás
  delante: 175,        // de perfil, lo que sube por delante
  dentro: 105,         // de frente, lo que el codo cruza hacia el pecho (el pecho mide 104 de hombro a centro)
  pausa: 0.3,         // segundos que tarda una mano en llegar cuando la escena la cambia de sitio de golpe
};
const RAD = Math.PI / 180, L = LIMITES.largo, S = Math.sin, C = Math.cos;
const alcance = (codo) => 2 * L * C((codo * RAD) / 2), LEJOS = alcance(LIMITES.codo[0]), CERCA = alcance(LIMITES.codo[1]), SENALA = alcance(LIMITES.senala);
const suave = (x) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); }, mez = (a, b, u) => a + (b - a) * u;
const hacia = (u, v) => { const g = Math.atan2(u, v) / RAD; return g < -150 ? g + 360 : g; }; // de -150 (cruzada hacia arriba) a 210

// La mano de un brazo de perfil, por sus ángulos: hombro (hacia delante, positivo) y codo.
export const porAngulos = (hombro, codo, m) => { const a = hombro * RAD, b = (hombro + codo) * RAD; return [m * L * (S(a) + S(b)), L * (C(a) + C(b))]; };

// Hacia qué lado cae el codo según dónde está la mano: hacia fuera si cuelga, hacia abajo si está en cruz, hacia fuera si está arriba.
// De 1 a -1 y sin saltos: en medio, el brazo pasa de frente a la cámara y se ve más corto.
export function ladoLibre([u, v]) {
  const g = hacia(u, v);
  return g < 45 ? 1 - 2 * suave((g - 12) / 33) : -1 + 2 * suave((g - 185) / 25);
}

// Entre dos posturas la mano hace un arco por fuera, como un brazo de verdad; hacia el pecho o la cara, va recta por delante.
const porFuera = (a, b) => [a, b].reduce((w, m) => { const g = hacia(...m); return w * suave((g + 65) / 30) * suave((208 - g) / 18); }, 1);
export function arco(a, b, k, fuera = porFuera(a, b)) {
  const ga = hacia(...a), gb = hacia(...b), borde = (g) => suave((g + 150) / 40) * suave((210 - g) / 15), w = fuera * borde(ga) * borde(gb), r = [mez(a[0], b[0], k), mez(a[1], b[1], k)];
  if (!w) return r;
  // si el brazo sube o baja mucho, por el camino se encoge: nadie pasa por la cruz con el brazo estirado
  const g = mez(ga, gb, k) * RAD, d = mez(Math.hypot(...a), Math.hypot(...b), k) * (1 - 0.38 * S(Math.PI * k) * suave((Math.abs(gb - ga) - 50) / 70));
  return [mez(r[0], d * S(g), w), mez(r[1], d * C(g), w)];
}

// La mano que se pide, llevada a donde un brazo puede. perfil: de 0 a 1; f: 1 si «fuera» es hacia delante, -1 si es hacia atrás.
export function limita([u, v], lado, { perfil = 0, f = 1, senala = false } = {}) {
  let d = Math.hypot(u, v);
  if (d < 1) [u, v, d] = [0, 1, 1];
  const g = hacia(u, v);
  if (senala && (g > LIMITES.cara || g < -50)) { const a = (g < 0 ? -50 : LIMITES.cara) * RAD; u = d * S(a); v = d * C(a); }
  const k = Math.max(senala ? SENALA : 0, Math.min(LEJOS, d)) / d;
  let mano = [u * k, v * k];
  if (perfil <= 0.5) mano[0] = Math.max(mano[0], -2 * LIMITES.dentro); // de frente, la mano llega hasta el otro hombro
  if (perfil > 0.5) {
    const [co] = codoDe(mano, lado), a = Math.atan2(co[0] * f, co[1]) / RAD, b = Math.atan2((mano[0] - co[0]) * f, mano[1] - co[1]) / RAD;
    const min = LIMITES.detras, max = LIMITES.delante, fuera = a < min || a > max;
    if (fuera) {
      const a2 = a > max || a < min - 120 ? max : min, x = L * S(a2 * RAD), y = L * C(a2 * RAD);
      const quiere = Math.atan2(u * f - x, v - y) / RAD, dobla = (((quiere - a2) % 360) + 360) % 360; // el codo solo se dobla hacia delante
      const b2 = a2 + Math.max(LIMITES.codo[0], dobla > 250 ? 0 : Math.min(LIMITES.codo[1], dobla));
      mano = [f * (x + L * S(b2 * RAD)), y + L * C(b2 * RAD)];
    }
  }
  return mano;
}

// El codo y la mano. lado, de 1 a -1: cuánto y hacia dónde se aparta el codo de la línea del hombro a la mano.
export function codoDe([u, v], lado, { perfil = 1 } = {}) {
  let d = Math.hypot(u, v);
  if (d < CERCA) { // la mano delante del hombro: el codo cae hacia abajo, y así pasa de un lado a otro sin dar un latigazo
    const k = d / CERCA, [co] = d > 0.01 ? codoDe([(u * 1.0001) / k, (v * 1.0001) / k], lado, { perfil }) : [[0, 0]], w = suave(k);
    return [[mez(20, co[0], w), mez(0.9 * L, co[1], w)], [u, v]];
  }
  const lejos = Math.min(LEJOS, d) / d;
  u *= lejos; v *= lejos; d *= lejos;
  const h = Math.sqrt(Math.max(0, L * L - (d * d) / 4)), n = [v / d, -u / d];
  let s = Math.max(-1, Math.min(1, lado));
  // de frente, el codo no cruza el pecho: el brazo se dobla hacia la cámara
  const cruza = s * h * n[0], cabe = -LIMITES.dentro - u / 2;
  if (cruza < 0 && cruza < cabe) s *= mez(Math.max(0, cabe < 0 ? cabe / cruza : 0), 1, suave(perfil * 2));
  const co = [u / 2 + s * h * n[0], v / 2 + s * h * n[1]];
  // de frente, con la mano cerca de la cara, el codo cuelga hacia delante: el antebrazo sube casi recto hasta la mano
  const cerca = (1 - suave((d - 165) / 50)) * suave(-v / 60) * (1 - suave((u - 20) / 60)), dentro = suave((-u - 10) / 60) * suave((20 - v) / 80) * (1 - suave((d - 205) / 45)), w = Math.max(cerca, dentro) * (1 - suave(perfil * 2));
  if (w) { const k = mez(45, 68, suave((u + 60) / 90)), y = Math.sqrt(L * L - k * k); co[0] = mez(co[0], Math.max(-LIMITES.dentro, u + k), w); co[1] = mez(co[1], v + y, w); const z = Math.hypot(...co) / L; if (z > 1) { co[0] /= z; co[1] /= z; } }
  return [co, [u, v]];
}

// ---------------------------------------------------------------- la memoria
// Una escena dibuja cada fotograma por separado: si en uno la mano está en la cadera y en el siguiente en la cabeza, se teletransporta.
// Aquí se guarda lo que ha hecho cada brazo en el último instante y, si salta, el salto se reparte en LIMITES.pausa. Si no salta, no
// cambia nada. La abre nucleo/fotograma.mjs, que dibuja antes los instantes que falten.
const PASO = 1 / 30;
export const memoria = { escena: null, t: 0, veces: new Map(), historia: new Map(), ultimo: null, quejas: null };

export function abreMemoria(escena, t) {
  if (memoria.nombre !== escena || (memoria.ultimo !== null && t < memoria.ultimo - 1e-6)) { memoria.historia.clear(); memoria.ultimo = null; }
  Object.assign(memoria, { nombre: escena, escena, t, ultimo: t });
  memoria.veces.clear();
}
export const cierraMemoria = () => { memoria.escena = null; };
// Los instantes que hay que dibujar antes de t para saber de dónde viene cada mano.
export function faltan(escena, desde, t) {
  if (memoria.nombre === escena && memoria.ultimo !== null && memoria.ultimo <= t && t - memoria.ultimo < 0.05) return [];
  return Array.from({ length: Math.ceil(LIMITES.pausa / PASO) + 1 }, (_, i, n = Math.ceil(LIMITES.pausa / PASO) + 1) => t - (n - i) * PASO).filter((x) => x >= desde);
}
// Quién es, entre las personas de este fotograma: la primera vestida así, la segunda...
export function quienEs(q) {
  if (!memoria.escena) return null;
  const k = `${q.piel}|${q.pelo}|${q.colorPelo}`, n = (memoria.veces.get(k) || 0) + 1;
  memoria.veces.set(k, n);
  return `${k}|${n}`;
}
// valores: [números]; salto: cuánto cambia uno de los primeros en un fotograma para ser un salto; veloz: lo que puede correr por segundo;
// mezcla: cómo se va de unos valores a otros.
const recta = (a, b, k) => a.map((x, j) => mez(x, b[j], k));
export const enArco = (a, b, k, s) => [...arco(a, b, k, porFuera(s.antes, s.luego)), mez(a[2], b[2], k)]; // la mano y el lado del codo
export function sinSaltos(clave, valores, salto, veloz, mezcla = recta) {
  if (!memoria.escena || !clave) return valores;
  const h = memoria.historia.get(clave) || [], { t } = memoria;
  while (h.length && h[0].t < t - LIMITES.pausa - 0.1) h.shift();
  if (!h.length || h.at(-1).t < t) h.push({ t, valores });
  memoria.historia.set(clave, h);
  const saltos = [];
  for (let i = 1; i < h.length; i++) {
    const a = h[i - 1], b = h[i], dt = b.t - a.t, k = (t - b.t) / LIMITES.pausa;
    if (k < 1 && dt <= 0.05 && salto.some((x, j) => x && Math.abs(b.valores[j] - a.valores[j]) > Math.max(x, x * veloz * dt))) saltos.push({ antes: a.valores, luego: b.valores, k: suave(k) });
  }
  if (!saltos.length) return valores;
  return saltos.reduce((va, x, i) => mezcla(va, saltos[i + 1]?.antes ?? valores, x.k, x), saltos[0].antes);
}
