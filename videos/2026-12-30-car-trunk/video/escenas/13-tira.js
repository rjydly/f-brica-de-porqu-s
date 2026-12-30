// «But you found the handle. So you pull.» La mano agarra el tirador y tira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, entra, tirador, dins, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "but@13", TROBAT = f.en("found"), TIRA = f.en("pull");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TIRA - 0.1, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t, { llum: 0.45, b: 1 }); const u = p.llega(p.rango(t, TROBAT - 0.1, TROBAT + 0.5)), v = p.rango(t, TIRA - 0.05, TIRA + 0.2), Y = 1440 + 130 * v; tirador(c, 560, Y, 1.9, t, 1); const hx = p.mezcla(120, 520, u), hy = p.mezcla(2160, 1600, u) + 130 * v; tira(c, [hx - 420, hy + 640, hx - 160, hy + 260, hx, hy], 130, "#17b0a4"); tira(c, [hx - 60, hy + 100, hx, hy], 104, "#b97a50"); e.objeto(c, (c) => e.bola(c, hx + 10, hy - 10, 92, "#b97a50")); if (u >= 1) for (let i = 0; i < 4; i++) tira(c, [hx - 60 + i * 48, hy - 20, hx - 54 + i * 48, hy - 96 + (i % 2) * 8], 42, "#b97a50"); if (v > 0) for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.42; c.strokeStyle = "#ffd23f"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(560 + 260 * Math.cos(a), 1330 + 260 * Math.sin(a)); c.lineTo(560 + (260 + 90 * v) * Math.cos(a), 1330 + (260 + 90 * v) * Math.sin(a)); c.stroke(); } letrero(c, 540, 850, t > TIRA - 0.2 ? "PULL" : "you FOUND it", t > TIRA - 0.2 ? 170 : 130, { fondo: t > TIRA - 0.2 ? "#9dff6a" : "#fff", k: entra(t, t > TIRA - 0.2 ? TIRA - 0.1 : TROBAT - 0.1), ang: -0.03 });
  });
}
