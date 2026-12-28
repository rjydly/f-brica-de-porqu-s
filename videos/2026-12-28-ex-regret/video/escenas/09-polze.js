// «And your thumb slips.» Primerísimo plano: el pulgar resbala y cae sobre el corazón.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, cor, platja, estallido, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "and@9", DIT = f.en("thumb"), CAU = f.en("slips");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAU, 1.12], [FIN + 0.4, 1.2]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#eef2ff"; c.fillRect(-900, -900, 2900, 3800); platja(c, -200, -400, 1500, 1500, t, { alto: 1000 }); c.fillStyle = "#d5dae6"; c.fillRect(560, 1370, 600, 50); c.fillRect(560, 1470, 420, 50); const on = t > CAU - 0.02; cor(c, 330, 1440, on ? 1.35 + 0.35 * p.latido(t, CAU, 0.35) : 1.25, on ? "#ff3b6b" : "#d5dae6"); if (on) estallido(c, 330, 1440, 260, p.rango(t, CAU, CAU + 0.4)); const u = p.rango(t, DIT + 0.05, CAU), X = p.mezcla(720, 400, u * u) + (u ? 0 : 8 * Math.sin(t * 26)), Y = p.mezcla(1640, 1540, u * u); c.save(); c.translate(X, Y); c.rotate(-0.5); e.objeto(c, (c) => { e.caja(c, -120, -40, 240, 1100, 120, "#7d4b32"); e.caja(c, -74, -10, 148, 170, 66, "#ff5c8a"); }); c.restore(); if (on) letrero(c, 540, 850, "NO NO NO", 134, { fondo: "#ff3b4e", color: "#fff", k: entra(t, CAU + 0.05), ang: 0.04 * Math.sin(t * 18) });
  });
}
