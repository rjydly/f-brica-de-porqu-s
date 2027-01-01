// «So you call. Speaker on. Phone on the floor. You need both hands.» El móvil en el suelo, en altavoz, con el 911.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, texto, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "so@6", TRUCA = f.en("call"), ALT = f.en("Speaker"), TERRA = f.en("floor"), DUES = f.en("both");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > DUES - 0.3; c.fillStyle = "#c98a5a"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#b87a4c"; for (let i = 0; i < 9; i++) c.fillRect(-900, 260 + i * 230, 2900, 12); const u = p.llega(p.rango(t, f.desde, TERRA)), y = p.mezcla(1380, 1600, u); c.save(); c.translate(540, y); c.rotate(p.mezcla(0.3, -0.06, u)); const s = 1.5; c.scale(s, s); c.fillStyle = "rgba(31,27,61,0.25)"; c.beginPath(); c.roundRect(-140, -240, 310, 520, 40); c.fill(); e.objeto(c, (c) => e.caja(c, -150, -260, 300, 520, 40, "#2b2a45")); c.fillStyle = "#2fae6b"; c.beginPath(); c.roundRect(-128, -236, 256, 472, 24); c.fill(); texto(c, 0, -120, "911", 130, { color: "#fff" }); const on = t > ALT - 0.1; c.fillStyle = on ? "#ffd23f" : "rgba(255,255,255,0.4)"; p.circulo(c, 0, 80, 74 + (on ? 5 * Math.sin(t * 8) : 0)); c.fill(); c.fillStyle = "#1f1b3d"; p.poligono(c, [[-36, 62], [-14, 62], [14, 36], [14, 124], [-14, 98], [-36, 98]]); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; c.lineCap = "round"; for (const R of [24, 42]) { c.beginPath(); c.arc(14, 80, R, -0.7, 0.7); c.stroke(); } c.restore(); if (on) for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; c.strokeStyle = "rgba(255,255,255," + 0.8 * (1 - q) + ")"; c.lineWidth = 14; p.circulo(c, 540, 1710, 200 + 420 * q); c.stroke(); } const i = n ? 3 : t > TERRA - 0.3 ? 2 : on ? 1 : 0; letrero(c, 540, 850, ["CALL 911", "on SPEAKER", "on the FLOOR", "hands FREE"][i], [170, 146, 132, 150][i], { fondo: ["#fff", "#ffd23f", "#fff", "#8fe05c"][i], k: entra(t, [TRUCA - 0.15, ALT - 0.1, TERRA - 0.3, DUES - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
