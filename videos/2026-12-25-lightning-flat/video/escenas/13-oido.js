// «So if you can hear it, it can hit you.» Lola, con la mano en la oreja enorme; por detrás asoma el rayo y le toca el hombro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, estallido, gente, lluvia, rayo, sombra, texto, tormenta } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", OYE = f.en("hear"), DA = f.en("hit");
export function pinta(c, t) {
  const o = t > OYE - 0.1 ? p.rebota(p.rango(t, OYE - 0.1, OYE + 0.12)) : 0, r = p.suaviza(p.rango(t, OYE + 0.15, DA)), w = Math.sin(t * 7), s = t > DA;
  p.pantalla(c, { x: 540, y: 1120, zoom: p.recorrido([[f.desde, 1], [OYE, 1.08], [DA, 1.04], [f.hasta + 0.5, 1.2]])(t) }, () => {
    tormenta(c, t); rayo(c, p.mezcla(1400, 800, r), 1700, 1.3, t, { boca: "risa", mira: -0.8, cejas: 0.7, ang: -0.08 + 0.03 * w, brazos: [[-250, -250 + 24 * Math.sin(t * 13)], [240, -380]] }); sombra(c, 420, 1956, 180); const g = gente(c, LOLA, { x: 420, suelo: 1950 - (s ? 60 * Math.sin(Math.PI * p.rango(t, DA, DA + 0.3)) : 0), alto: 980, pose: "quieto", cara: s ? "susto" : "duda", mira: s ? 1 : -1, giro: s ? 0.02 * Math.sin(t * 40) : -0.05 + 0.03 * w, t, manoI: [250, 1310] }), [x, y] = g.cabeza, R = g.radio; if (o > 0 && !s) { e.objeto(c, (c) => { c.save(); c.translate(x - R * 1.0, y + 10); c.scale(o * (1 + 0.05 * Math.sin(t * 14)), o * (1 + 0.05 * Math.sin(t * 14))); e.pieza(c, (h) => p.ovalo(h, -50, 0, 105, 150), "#7d4b32"); e.pieza(c, (h) => p.ovalo(h, -56, 0, 56, 94), "#5f3623", { grosor: 7 }); c.restore(); }); for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; c.save(); c.globalAlpha = u; c.strokeStyle = "#fff"; c.lineWidth = 15; c.lineCap = "round"; c.beginPath(); c.arc(x - R * 1.4, y, 330 - 220 * u, Math.PI - 0.4, Math.PI + 0.4); c.stroke(); c.restore(); } } estallido(c, 560, 1480, 260, p.rango(t, DA, DA + 0.2), "#ffe04a");
  });
}
