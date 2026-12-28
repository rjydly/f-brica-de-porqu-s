// «You may only have minutes. And almost everyone forgets one thing. It's on a shelf in here.» Un cronómetro que corre; luego, el pasillo a oscuras con algo que brilla en un estante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, entra, LOL, passadis, sombra, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "you@2", MINUTS = f.en("minutes"), COSA = f.en("thing"), ESTANT = f.en("shelf");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MINUTS, 1.05], [f.en('and'), 1.0], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { rayos(c, t, "#ff8a8a", "#ff7a7a", 1520); const b = 10 * Math.abs(Math.sin(t * 10)); sombra(c, 540, 1990, 260); e.objeto(c, (c) => { e.caja(c, 490, 1110 - b, 100, 130, 16, "#8a92ab"); e.caja(c, 450, 1060 - b, 180, 70, 20, "#ff5c5c"); e.bola(c, 540, 1540 - b, 360, "#c9cfe0"); e.bola(c, 540, 1540 - b, 295, "#fff"); }); const a = -1.571 + 6.283 * p.rango(t, f.desde, f.en("and") + 0.6); c.fillStyle = "rgba(255,59,78,0.85)"; c.beginPath(); c.moveTo(540, 1540 - b); c.arc(540, 1540 - b, 262, a, -1.571 + 6.283); c.closePath(); c.fill(); for (let i = 0; i < 12; i++) { const q = i * 0.5236; c.strokeStyle = "#1f1b3d"; c.lineWidth = i % 3 ? 8 : 16; c.beginPath(); c.moveTo(540 + 270 * Math.cos(q), 1540 - b + 270 * Math.sin(q)); c.lineTo(540 + 236 * Math.cos(q), 1540 - b + 236 * Math.sin(q)); c.stroke(); } c.lineWidth = 18; c.lineCap = "round"; c.beginPath(); c.moveTo(540, 1540 - b); c.lineTo(540 + 215 * Math.cos(a), 1540 - b + 215 * Math.sin(a)); c.stroke(); letrero(c, 540, 850, "only MINUTES", 124, { fondo: "#fff", k: entra(t, MINUTS - 0.2), ang: -0.03 }); return; } passadis(c, t); gente(c, LOL, { x: 230, suelo: 2300, alto: 900, pose: "quieto", cara: "preocupado", mira: 0.8, miraY: -0.2, t }); letrero(c, 540, 850, t > ESTANT - 0.2 ? "it's in here" : "1 thing", 136, { fondo: "#ffd23f", k: entra(t, t > ESTANT - 0.2 ? ESTANT - 0.2 : COSA - 0.25), ang: -0.03 });
  });
}
