// «So you do the arm thing. The bag thing. The walk along the wall.» Tres golpes: el brazo cruzado, la bolsa enorme y el cangrejo contra la pared; la mancha asoma siempre.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, estallido, fondo, gente, mancha, manchado, oficina, planta, rayos, sombra } from "../comun.js";
const f = voz.frase(3);
export const empieza = "so@3", BRAZO = f.en("arm"), BOLSA = f.en("bag"), PARED = f.en("wall");
export function pinta(c, t) {
  const n = t < BOLSA - 0.2 ? 0 : t < PARED - 0.75 ? 1 : 2, T = [f.desde, BOLSA - 0.2, PARED - 0.75][n], u = t - T, w = Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: 1130, zoom: 1.14 - 0.12 * p.llega(p.rango(u, 0, 0.25)) + 0.05 * u }, () => {
    if (n < 2) { rayos(c, t, ["#ffb347", "#5fbf9f"][n], ["#ffbf62", "#70c9ab"][n]); sombra(c, 540, 1956, 200); const r = manchado(c, BRUNO, { x: 540, suelo: 1950, alto: 1100, pose: "quieto", cara: n ? "listo" : t > BRAZO + 0.5 ? "susto" : "contento", mira: n ? 0.8 * Math.sin(t * 5) : t > BRAZO + 0.5 ? -0.5 : 1, giro: 0.05 * w, t, ...(n ? { manoI: [430, 1590 + 10 * w], manoD: [650, 1590 + 10 * w] } : { manoI: [600, 1500] }) }, { boca: n ? "o" : "risa", miraY: -1, cejas: -0.4, s: 0.6 }); if (n) { e.objeto(c, (c) => { const Y = 1500 + 10 * w; c.strokeStyle = "#1f1b3d"; c.lineWidth = 38; c.beginPath(); c.arc(540, Y - 40, 110, Math.PI, 0); c.stroke(); c.strokeStyle = "#a8573c"; c.lineWidth = 20; c.stroke(); e.caja(c, 330, Y - 40, 420, 330, 44, "#d9774a"); e.caja(c, 500, Y - 10, 80, 60, 14, "#ffd23c"); }); mancha(c, 660, 1440 + 20 * Math.sin(t * 5), 0.4, t, { saluda: 1, boca: "risa" }); for (const q of [400, 680]) e.objeto(c, (c) => e.bola(c, q, 1630 + 10 * w, 46, "#ffd2b0")); } else { const [x, y] = r.pecho; e.objeto(c, (c) => { c.save(); c.translate(x, y + 50); c.rotate(-0.12); e.caja(c, -180, -44, 330, 88, 44, "#4b7bec"); e.bola(c, 162, 0, 50, "#ffd2b0"); c.restore(); }); const k = p.suaviza(p.rango(t, BRAZO + 0.35, BRAZO + 0.6)); if (k > 0) mancha(c, x - 70, y + 20 - 110 * k, 0.46 * k, t, { saluda: 1, boca: "risa", mira: 0.6 * w }); } return; }
    oficina(c, t, { y: 1780 }); const x = p.mezcla(170, 860, p.rango(t, T, f.hasta + 0.3)); planta(c, 960, 1860, 0.72, t, { mira: -1 }); sombra(c, x, 1916, 190); c.save(); c.translate(x, 1910); c.rotate(0.04 * Math.sin(t * 14)); manchado(c, BRUNO, { x: 0, suelo: -22 * Math.abs(Math.sin(t * 14)), alto: 940, pose: "quieto", cara: "preocupado", mira: 1, t, manoI: [-215, -390], manoD: [215, -390] }, { boca: "risa", mira: -1, saluda: 1 }); c.restore();
  });
}
