// «All of Kevin's work. Kevin is on a beach now.» Kevin, en una hamaca en la playa, con coco y gafas de sol; un papel pasa volando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, entra, KEVIN, palmera, papel, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "all@13", KEV = f.en("kevin's"), PLATJA = f.en("beach");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [KEV, 1.06], [FIN + 0.4, 1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#ffe27a"; p.circulo(c, 860, 1010, 130 + 6 * w); c.fill(); c.fillStyle = "#3fa8e0"; c.fillRect(-900, 1450, 2900, 400); c.fillStyle = "rgba(255,255,255,0.6)"; for (let i = 0; i < 8; i++) { p.ovalo(c, ((i * 290 + t * 60) % 1500) - 200, 1510 + (i % 3) * 90, 90, 9); c.fill(); } c.fillStyle = "#ffe0a8"; c.fillRect(-900, 1800, 2900, 1200); palmera(c, 130, 2010, 900, t); palmera(c, 1000, 2010, 820, t + 2); const h = 40 * Math.sin(t * 2.2); c.save(); c.translate(540 + h * 0.5, 1640); c.rotate(h * 0.0012); e.objeto(c, (c) => { tira(c, [-380, -220, 0, 170, 380, -220], 14, "#c98a4c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-370, -200); g.quadraticCurveTo(0, 420, 370, -200); g.quadraticCurveTo(0, 210, -370, -200); g.closePath(); }, "#ff6b9c"); }); c.save(); c.translate(-20, 60); const g = gente(c, KEVIN, { x: 0, suelo: 330, alto: 700, pose: "sentado", cara: "contento", giro: 0.06 * Math.sin(t * 2.2), t, manoD: [190, -60] }), [x, y] = g.cabeza, R = g.radio; e.objeto(c, (c) => { for (const q of [-1, 1]) e.caja(c, x + q * R * 0.42 - R * 0.34, y - R * 0.12, R * 0.68, R * 0.46, R * 0.18, "#2b2a45"); e.caja(c, x - R * 0.2, y, R * 0.4, R * 0.1, 4, "#2b2a45"); e.bola(c, g.manoD[0] + 10, g.manoD[1] - 30, 62, "#8a5a3a"); tira(c, [g.manoD[0] + 20, g.manoD[1] - 90, g.manoD[0] + 50, g.manoD[1] - 170], 10, "#ff4f5c"); }); c.restore(); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-300, -40); g.quadraticCurveTo(0, 400, 300, -40); g.quadraticCurveTo(0, 330, -300, -40); g.closePath(); }, "#ff8fb4")); c.restore(); const q = p.rango(t, f.desde, FIN); papel(c, p.mezcla(1200, -200, q), 1200 + 60 * Math.sin(t * 4), 0.7, t * 2, t); letrero(c, 540, 850, t > PLATJA - 0.35 ? "bye!" : "Kevin's work", t > PLATJA - 0.35 ? 150 : 116, { fondo: t > PLATJA - 0.35 ? "#ffd23f" : "#fff", k: entra(t, t > PLATJA - 0.35 ? PLATJA - 0.35 : KEV - 0.2), ang: -0.03 });
  });
}
