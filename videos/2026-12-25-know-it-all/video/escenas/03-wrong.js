// «And don’t tell him he’s wrong. That’s his favorite food.» Lola le lanza las letras W R O N G; Bruno, con babero, se las come una a una.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LISTO, gente, sala, texto, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "and@3", MAL = f.en("wrong"), COMIDA = f.en("food");
export function pinta(c, t) {
  const T = [0, 1, 2, 3, 4].map((i) => MAL + 0.35 + (i * (COMIDA - MAL - 0.1)) / 5), m = Math.max(0, ...T.map((q) => p.latido(t, q + 0.05, 0.28))), w = Math.sin(t * 6), fin = t > COMIDA + 0.1;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [MAL, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    sala(c, t, { a: "#ffc3a0", b: "#ffb78f", s: "#d98a5a" }); const r = gente(c, LISTO, { x: 540, suelo: 2140, alto: 1160, pose: "quieto", cara: fin ? "contento" : m > 0.3 ? "grito" : "listo", mira: fin ? 0 : 0.2, miraY: fin ? 0 : -0.3, giro: 0.04 * w, t, manoI: [330, 1660 - 40 * m], manoD: [750, 1660 - 40 * m] }), [bx, by] = r.boca; e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(450, 1520); g.lineTo(630, 1520); g.quadraticCurveTo(690, 1720, 540, 1740); g.quadraticCurveTo(390, 1720, 450, 1520); g.closePath(); }, "#fff"); for (const [q, d] of [[330, -1], [750, 1]]) { c.save(); c.translate(q, 1640 - 40 * m); c.rotate(d * 0.15); e.caja(c, -11, -190, 22, 230, 8, "#c5cbdd"); if (d < 0) { e.caja(c, -40, -270, 80, 30, 10, "#c5cbdd"); for (const z of [-34, -6, 22]) e.caja(c, z, -330, 13, 80, 5, "#c5cbdd"); } else e.pieza(c, (g) => p.poligonoRedondo(g, [[-16, -180], [-16, -340], [34, -300], [30, -180]], 12), "#c5cbdd"); c.restore(); e.bola(c, q, 1660 - 40 * m, 52, "#ffd2b0"); } e.caja(c, -200, 1900, 1500, 120, 16, "#c98a52"); e.pieza(c, (g) => p.ovalo(g, 540, 1890, 300, 44), "#fff"); }); "WRONG".split("").forEach((l, i) => { const q = T[i], u = p.rango(t, q - 0.18, q), k = p.rebota(p.rango(t, MAL - 0.25 + i * 0.05, MAL - 0.05 + i * 0.05)); if (t > q || k <= 0) return; const x0 = 540 + (i - 2) * 108, y0 = 1830 - 10 * Math.abs(Math.sin(t * 7 + i)); texto(c, p.mezcla(x0, bx, u), p.mezcla(y0, by, u) - 160 * Math.sin(Math.PI * u), l, 170 * (1 - 0.5 * u), { color: "#ff3b4e", contorno: "#fff", k, ang: 0.1 * Math.sin(t * 6 + i) + 3 * u }); }); if (fin) texto(c, 540, 850, "YUM!", 210, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, COMIDA + 0.1, COMIDA + 0.28)), ang: -0.06 + 0.03 * w });
  });
}
