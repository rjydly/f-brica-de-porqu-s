// «And the Earth moves. By less than the width of an atom.» La Tierra en el espacio; la lupa baja hasta un átomo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, espai, terra, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", MOU = f.en("moves"), MENYS = f.en("less"), ATOM = f.en("atom");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    espai(c, t); const n = t > f.en("by") - 0.05; if (!n) { const d = t > MOU - 0.1 ? 60 * Math.sin((t - MOU) * 30) * Math.exp(-(t - MOU + 0.1) * 5) : 0; terra(c, 540, 1550 + d, 400, t); for (const y of [1080, 2020]) { c.setLineDash([24, 20]); c.strokeStyle = "#ffd23f"; c.lineWidth = 9; c.beginPath(); c.moveTo(120, y); c.lineTo(960, y); c.stroke(); c.setLineDash([]); } letrero(c, 540, 850, "it MOVES!", 170, { fondo: "#ffd23f", k: entra(t, MOU - 0.1), ang: -0.03 }); return; } const u = p.suaviza(p.rango(t, f.en("by"), ATOM - 0.2)); c.save(); c.translate(540, 1560); const s = 0.72 + 0.48 * u; c.scale(s, s); for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * 1.047 + t * 0.25); c.strokeStyle = "#8fd0ff"; c.lineWidth = 13; p.ovalo(c, 0, 0, 400, 150); c.stroke(); const a = t * 3.4 + i * 2; e.bola(c, 400 * Math.cos(a), 150 * Math.sin(a), 36, "#ffd23f"); c.restore(); } for (const [a, b, col] of [[-36, -24, "#ff5c8a"], [36, -20, "#7a5cff"], [0, 34, "#ff5c8a"], [-4, -52, "#7a5cff"]]) e.bola(c, a, b, 48, col); c.restore(); letrero(c, 540, 850, t > ATOM - 0.15 ? "ONE atom" : "by LESS than...", t > ATOM - 0.15 ? 170 : 116, { fondo: t > ATOM - 0.15 ? "#8fe05c" : "#fff", k: entra(t, t > ATOM - 0.15 ? ATOM - 0.15 : MENYS - 0.15), ang: 0.03 });
  });
}
