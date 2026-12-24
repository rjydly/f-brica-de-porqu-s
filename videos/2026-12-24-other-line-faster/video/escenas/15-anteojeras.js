// «So pick a line, and don’t look sideways.» Nora se cala unas anteojeras de caballo y sale al galope detrás de una zanahoria, mientras a los lados bailan las otras colas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, NORA, TEO, baila, carro, estallido, estantes, polvo, rayas, sombra, suelo } from "../comun.js";
const f = voz.frase(15);
export const empieza = "so@15", PONE = f.en("and"), CORRE = f.en("look");
export function pinta(c, t) {
  const v = 1400 * Math.max(0, t - PONE - 0.2), k = p.rebota(p.rango(t, PONE - 0.05, PONE + 0.16)), g = t > PONE + 0.2, b = g ? 40 * Math.abs(Math.sin(t * 11)) : 0;
  p.pantalla(c, { x: 540, y: 1040 - 0.4 * b, zoom: p.recorrido([[f.desde, 1], [PONE - 0.1, 1.24], [PONE + 0.2, 1.24], [CORRE, 1.02]])(t) }, () => {
    estantes(c, { x: v }); suelo(c); if (t > CORRE - 0.1) for (const [i, q] of [ABUELO, TEO].entries()) { const X = (((i * 760 + 900 - v * 0.7) % 1700) + 1700) % 1700 - 260; e.objeto(c, (c) => baila(c, t, { x: X, suelo: 1540, alto: 640, quien: q, fase: i })); }
    estallido(c, 420, 900, 470, p.rango(t, PONE + 0.05, PONE + 0.3), "#fff6b8");
    sombra(c, 420, 1756, 190); const r = {}; e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x: 420, suelo: 1750 - b, alto: 980, quien: NORA, pose: g ? "corre" : t < PONE ? "quieto" : "arriba", cara: g ? "enfado" : t < PONE ? "duda" : "listo", mira: g ? 0.8 : t < PONE ? Math.sin(t * 11) : 0, giro: g ? 0.1 : 0, t, ritmo: 1.6 })); const [x, y] = r.cabeza, R = r.radio, dy = p.mezcla(-900, 0, k); c.save(); c.translate(x, y + dy); c.rotate(g ? 0.1 : 0); for (const q of [-1, 1]) e.pieza(c, (h) => p.poligonoRedondo(h, [[q * R * 0.72, -R * 0.42], [q * R * 1.34, -R * 0.62], [q * R * 1.34, R * 0.46], [q * R * 0.72, R * 0.34]], 24), "#6b3a24"); c.strokeStyle = e.color.contorno; c.lineWidth = 30; c.beginPath(); c.moveTo(-R * 0.96, -R * 0.42); c.quadraticCurveTo(0, -R * 0.78, R * 0.96, -R * 0.42); c.stroke(); c.strokeStyle = "#a9623f"; c.lineWidth = 16; c.stroke(); c.restore(); });
    if (g) { carro(c, 770, 1760 - b * 0.4, 1.05, { t }); polvo(c, 280, 1750, 230, (t * 2.6) % 1, { dir: -1 }); c.strokeStyle = "#8a5a44"; c.lineWidth = 14; c.beginPath(); c.moveTo(r.cabeza[0], r.cabeza[1] - r.radio); c.quadraticCurveTo(700, 640, 860, 760); c.stroke(); c.save(); c.translate(860, 760); c.rotate(0.5 * Math.sin(t * 9)); c.lineWidth = 7; c.strokeStyle = "#1f1b3d"; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 110); c.stroke(); e.objeto(c, (c) => { for (const q of [-0.4, 0, 0.4]) { c.save(); c.translate(0, 126); c.rotate(q); e.caja(c, -10, -46, 20, 54, 8, "#63c132", { plano: true, grosor: 5 }); c.restore(); } e.pieza(c, (h) => p.poligonoRedondo(h, [[-42, 116], [42, 116], [0, 290]], 16), "#ff7a3d"); }); c.restore(); }
  });
  if (g) rayas(c, t, { dir: -1, n: 12 });
}
