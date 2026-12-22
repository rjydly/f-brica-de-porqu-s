// La gente del fondo y la pantalla de un móvil: lo que hace que una escena parezca de verdad y de hoy.
//
//   p.multitud(c, e, { x0, x1, suelo, alto, n, filas, pose, cara, t, semilla, hueco })
//     gente distinta en fila de x0 a x1, cada una a su ritmo; pose y cara: una o una lista para repartir. filas: de 1 a 3 (la de atrás,
//     más arriba y más pequeña). hueco: [x, ancho] deja sitio al protagonista. Se pinta antes que él y más pequeña: de 350 a 600 de alto.
//   p.movil(c, e, x, y, w, (c, s) => {}, { giro, fondo })
//     un móvil con el centro en x, y. Dentro se dibuja con el origen en la esquina de la pantalla: s.w y s.h son su tamaño, y lo que se sale se corta.
//   p.globo(c, e, x, y, "Miss you", { mio, tam, k })   un mensaje de chat; x: su borde (izquierdo, o derecho si es mio). k: de 0 a 1, para que salte
import { azar } from "./azar.js";
import { rectRedondo } from "./formas.js";
import { GENTE, persona } from "./persona.js";
import { rebota } from "./tiempo.js";

export function multitud(c, e, { x0 = 0, x1 = 1080, suelo, alto = 480, n = 7, filas = 1, pose = "quieto", cara = "normal", mira = 0, t = 0, semilla = 1, hueco } = {}) {
  const r = azar(semilla), quien = Object.keys(GENTE), desde = Math.floor(r() * 7), de = (l) => (Array.isArray(l) ? l[Math.floor(r() * l.length)] : l);
  for (let f = filas - 1; f >= 0; f--) for (let i = 0; i < n; i++) {
    const k = 1 - 0.13 * f, x = x0 + ((x1 - x0) * (i + 0.5 + (f % 2 ? 0.5 : 0) + (r() - 0.5) * 0.3)) / n, h = alto * k * (0.9 + 0.16 * r()), q = GENTE[quien[(desde + i * 3 + f * 2) % quien.length]], ropa = ["#ff7a3d", "#17b3a3", "#f2559a", "#4b7bec", "#ffc83d", "#63c132", "#9a6bd6"][Math.floor(r() * 7)];
    const op = { x, suelo: suelo - f * alto * 0.2 + r() * 14, alto: h, quien: { ...q, ropa }, pose: de(pose), cara: de(cara), mira, t: t + r() * 5 };
    if (!hueco || Math.abs(x - hueco[0]) > hueco[1] / 2) persona(c, e, op);
  }
}

export function movil(c, e, x, y, w, dentro, { giro = 0, fondo = "#ffffff" } = {}) {
  const h = w * 2.05, m = w * 0.05;
  c.save(); c.translate(x, y); c.rotate(giro); c.translate(-w / 2, -h / 2);
  e.objeto(c, (c) => e.pieza(c, (g) => rectRedondo(g, 0, 0, w, h, w * 0.14), "#23233f"));
  c.save(); rectRedondo(c, m, m, w - 2 * m, h - 2 * m, w * 0.1); c.clip(); c.fillStyle = fondo; c.fillRect(0, 0, w, h);
  c.translate(m, m); dentro(c, { w: w - 2 * m, h: h - 2 * m }); c.restore();
  c.fillStyle = "#23233f"; rectRedondo(c, w * 0.35, m * 1.7, w * 0.3, w * 0.065, w * 0.033); c.fill();
  c.restore();
}

export function globo(c, e, x, y, dice, { mio = false, tam = 46, k = 1 } = {}) {
  if (k <= 0) return;
  c.save(); c.font = e.letra("media", tam); const w = c.measureText(dice).width + tam * 1.3, h = tam * 1.9, z = rebota(k);
  c.translate(x, y); c.scale(z, z); c.fillStyle = mio ? "#3f8cff" : "#e6e6f0"; rectRedondo(c, mio ? -w : 0, -h / 2, w, h, h * 0.42); c.fill();
  c.fillStyle = mio ? "#ffffff" : "#23233f"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(dice, mio ? -w / 2 : w / 2, tam * 0.06); c.restore();
}
