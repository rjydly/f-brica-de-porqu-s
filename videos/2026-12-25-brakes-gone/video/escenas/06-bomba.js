// «Pump the brake. Fast and hard. Three or four times. Sometimes the pressure comes back.» El zapato pisa el pedal rojo, uno, dos, tres, cuatro; la aguja del manómetro se despierta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, fondo, letrero, ojos, pedal, zapato } from "../comun.js";
const f = voz.frase(6);
export const empieza = "pump@6", RAPIDO = f.en("fast"), TRES = f.en("three"), VUELVE = f.en("back");
export const PISA = [f.desde + 0.2, RAPIDO, f.en("hard"), TRES, f.en("four"), f.en("times")];
export function pinta(c, t) {
  const b = PISA.reduce((a, T) => Math.max(a, p.latido(t, T + 0.05, 0.13)), 0), n = PISA.filter((T) => t > T && T >= TRES).length, pr = 0.08 + 0.75 * p.suaviza(p.rango(t, f.en("pressure") - 0.1, VUELVE + 0.1)), w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1200 + 14 * b, zoom: p.recorrido([[f.desde, 1.08], [TRES, 1], [VUELVE, 1.03], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#4f5a86", "#566190", 2000, "#39426a"); pedal(c, 660, 1750, 1.25, t, { baja: b, boca: b > 0.4 ? "o" : pr > 0.5 ? "risa" : "raya", cejas: b > 0.4 ? -0.8 : 0.1, nombre: "BRAKE" }); zapato(c, 600, 1610 - 170 * (1 - b) + 40 * b, 0.95, 0.3); estallido(c, 660, 1700, 330 * b + 1, b > 0.8 ? 0.5 : 0, "#ffe04a"); const x = 255, y = 1330; e.objeto(c, (c) => { e.bola(c, x, y, 170, "#2b2a45"); e.bola(c, x, y, 138, "#fff"); }); for (const [a, z, col] of [[0, 0.33, "#ff5c5c"], [0.33, 0.66, "#ffd23f"], [0.66, 1, "#5cd07a"]]) { c.strokeStyle = col; c.lineWidth = 24; c.beginPath(); c.arc(x, y, 112, Math.PI * (0.8 + 1.4 * a), Math.PI * (0.8 + 1.4 * z)); c.stroke(); } const an = Math.PI * (0.8 + 1.4 * pr) + 0.05 * w; c.strokeStyle = "#1f1b3d"; c.lineWidth = 15; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(an) * 94, y + Math.sin(an) * 94); c.stroke(); ojos(c, x, y + 66, 0.42, t, { boca: null, cierra: pr < 0.2 ? 1 : 0 }); if (n > 0 && t < f.en("sometimes")) letrero(c, 540, 860, `x${n + 1}`, 150, { fondo: "#ffd23f", k: 1 + 0.2 * b, ang: -0.04 }); else if (t > VUELVE - 0.2) letrero(c, 540, 860, "pressure!", 120, { fondo: "#8fe05c", k: p.rebota(p.rango(t, VUELVE - 0.2, VUELVE)), ang: 0.03 });
  });
}
