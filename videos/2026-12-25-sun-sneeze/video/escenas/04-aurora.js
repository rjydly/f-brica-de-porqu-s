// «Hour eighteen. It lands. And the sky turns green and pink. Over your supermarket.» El moco choca y el cielo se enciende sobre el súper; los carritos miran arriba con la boca abierta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aurora, cosmos, estallido, letrero, moco, ojos, tiembla } from "../comun.js";
const f = voz.frase(4);
export const empieza = "hour@4", CAE = f.en("lands"), CIELO = f.en("sky"), SUPER = f.en("supermarket");
export function pinta(c, t) {
  const u = p.rango(t, f.desde - 0.2, CAE), a = p.rango(t, CAE, CIELO + 0.4), [x, y] = tiembla(t, CAE + 0.05, 0.6, 30), w = Math.sin(t * 6), k = p.rebota(p.rango(t, SUPER - 0.3, SUPER - 0.05));
  p.pantalla(c, { x: 540 + x, y: 1130 + y, zoom: p.recorrido([[f.desde, 1.1], [CAE, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    cosmos(c, t, "#1a1a48"); if (a > 0) aurora(c, t, { a, y: 760 }); if (u < 1) moco(c, p.mezcla(1000, 560, u), p.mezcla(560, 1000, u), 80, t, { ang: 2.36 }); c.fillStyle = "#3c3a72"; c.fillRect(-900, 1760, 2900, 1700); e.objeto(c, (c) => { e.caja(c, 90, 1270, 900, 500, 24, "#ffcf5c"); e.caja(c, 60, 1210, 960, 90, 20, "#ff5c6c"); for (let i = 0; i < 4; i++) e.caja(c, 140 + i * 200, 1470, 170, 210, 10, a > 0.5 ? "#b8ffe0" : "#fff3b0"); e.caja(c, 250, 1080 + 20 * (1 - k), 580, 150, 24, k > 0.1 ? "#3fbf7f" : "#56538c"); }); c.textAlign = "center"; c.fillStyle = "#fff"; c.font = e.letra("fuerte", 110); c.fillText("MARKET", 540, 1195 + 20 * (1 - k)); for (let i = 0; i < 4; i++) { const X = 140 + i * 265, Y = 1960 + 12 * Math.sin(t * 7 + i * 1.5) - 40 * p.latido(t, CAE + 0.15, 0.3); e.objeto(c, (c) => { c.save(); c.translate(X, Y); c.rotate(a > 0.4 ? -0.16 : 0); e.pieza(c, (g) => p.poligonoRedondo(g, [[-115, -190], [115, -190], [85, -20], [-85, -20]], 16), ["#8fb0ff", "#ff9ccf", "#9fe8b0", "#ffd28a"][i]); for (const q of [-60, 60]) e.bola(c, q, 20, 28, "#2b2a45"); ojos(c, 0, -120, 0.72, t + i, { boca: a > 0.3 ? "o" : "raya", miraY: a > 0.3 ? -1 : 0, mira: a > 0.3 ? 0 : 0.7 }); c.restore(); }); } if (u < 1) letrero(c, 330, 860, "18 h", 170, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, f.desde, f.desde + 0.2)), ang: -0.05 }); estallido(c, 560, 1000, 900, p.rango(t, CAE - 0.02, CAE + 0.25), "#7dffc0");
  });
}
