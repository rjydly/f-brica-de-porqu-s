// «So tonight, when it’s you against your brother, play scissors.» Mesa de por medio, puños arriba y sudor; uno, dos... tijera contra papel, y la pizza vuela a la boca del que sabe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, TITO, confeti, estallido, mano, pizza, salon, sombra } from "../comun.js";
const f = voz.frase(12);
export const empieza = "so@12", CONTRA = f.en("against"), JUEGA = f.en("play"), TIJERA = f.en("scissors");
export function pinta(c, t) {
  const w = Math.sin(t * 9), ya = t > TIJERA - 0.08, bom = ya ? 0 : Math.abs(Math.sin((t - f.desde) * 5.2)), k = p.rebota(p.rango(t, TIJERA - 0.08, TIJERA + 0.14)), v = p.suaviza(p.rango(t, TIJERA + 0.3, TIJERA + 0.65));
  p.pantalla(c, { x: 540 + (ya ? 0 : 3 * Math.sin(t * 40)), y: 1080, zoom: p.recorrido([[f.desde, 1.02], [CONTRA, 1.12], [TIJERA, 1.06], [f.hasta + 0.6, 1.14]])(t) }, () => {
    salon(c, t); [[215, TEO, 1], [865, TITO, -1]].forEach(([x, q, m]) => { const gana = m > 0; sombra(c, x, 1800, 180); e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 1790 - (ya && gana ? 50 * Math.abs(Math.sin(t * 9)) : 0), alto: 860, quien: q, pose: "sentado", cara: ya ? (gana ? "contento" : "grito") : "enfado", mira: m, giro: m * 0.05 * (ya && !gana ? -3 : 1), t: t + m }), [a, b] = r.cabeza; if (!ya) for (let i = 0; i < 2; i++) { const u = (t * 1.1 + i / 2) % 1; e.pieza(c, (g) => { const X = a - m * (r.radio * 0.8), Y = b - 60 + 170 * u; g.beginPath(); g.moveTo(X, Y - 28); g.quadraticCurveTo(X + 22, Y + 6, X, Y + 20); g.quadraticCurveTo(X - 22, Y + 6, X, Y - 28); g.closePath(); }, "#4cc9f0", { grosor: 6 }); } }); });
    e.objeto(c, (c) => { e.caja(c, 130, 1820, 820, 60, 20, "#c98a4b"); }); mano(c, 420, 1660 - 120 * bom, 0.76 * (ya ? 0.7 + 0.3 * k : 1), t, ya ? "tijera" : "piedra", { piel: "#b97a50", manga: TEO.ropa, ang: 0.32 - 0.04 * w, brazo: 330, corta: 0.5 + 0.5 * Math.sin(t * 16) }); mano(c, 660, 1660 - 120 * bom, 0.76, t, ya ? "papel" : "piedra", { piel: "#b97a50", manga: TITO.ropa, ang: -0.32 + 0.04 * w, lado: -1, brazo: 330 }); estallido(c, 540, 1560, 440, p.rango(t, TIJERA - 0.08, TIJERA + 0.1), "#ffffff");
    const px = p.mezcla(540, 250, v), py = p.mezcla(830, 1210, v) - 140 * Math.sin(Math.PI * v); c.save(); c.translate(px, py); c.rotate(t * 0.8); c.fillStyle = `rgba(255,246,184,${0.4 * (1 - v)})`; for (let i = 0; i < 10; i++) { c.rotate(0.6283); p.poligono(c, [[0, 0], [36, -200], [-36, -200]]); c.fill(); } c.restore(); pizza(c, px, py - 16 * Math.abs(w), 0.72 * (1 - 0.35 * v), t, 0.1 * w + v * 5.6); confeti(c, t, TIJERA + 0.6);
  });
}
