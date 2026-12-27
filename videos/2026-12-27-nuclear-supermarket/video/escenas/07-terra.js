// «Get down. Face down. Cover your head. And don't look at the flash.» Lola, encogida en el suelo con las manos en la cabeza; a su lado, una piña con gafas de sol.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, entra, LOL, botiga, sombra, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "get@7", AVALL = f.en("down"), CARA = f.en("face"), CAP = f.en("cover"), FLASH = f.en("flash");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAP, 1.06], [FLASH, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    botiga(c); const n = t > f.en("and") - 0.05, a = t > AVALL - 0.1; c.save(); sombra(c, 400, 1956, 230); gente(c, LOL, { x: 400, suelo: 1950, alto: 1000, pose: t > CARA - 0.1 ? "cubierto" : a ? "agachado" : "quieto", cara: n ? "ahogo" : "preocupado", mira: 0, miraY: 0.7, t }); const y = 1960 - 12 * Math.abs(w); sombra(c, 830, 1966, 130); e.objeto(c, (c) => { for (let i = -2; i < 3; i++) e.pieza(c, (g) => { g.beginPath(); g.moveTo(830 + i * 12 - 26, y - 330); g.quadraticCurveTo(830 + i * 40, y - 430, 830 + i * 62, y - 500 + Math.abs(i) * 40); g.quadraticCurveTo(830 + i * 44 + 20, y - 400, 830 + i * 12 + 26, y - 330); g.closePath(); }, "#63c132"); e.pieza(c, (g) => p.ovalo(g, 830, y - 170, 130, 180), "#ffc93c"); }); c.strokeStyle = "#d99520"; c.lineWidth = 7; for (let i = -1; i < 2; i++) { c.beginPath(); c.moveTo(830 + i * 70 - 40, y - 40); c.lineTo(830 + i * 70 + 40, y - 90); c.stroke(); } ojos(c, 830, y - 220, 1, t, { boca: "raya" }); if (n) { const g = p.llega(p.rango(t, f.en("and"), FLASH - 0.1)), Y = p.mezcla(y - 520, y - 222, g); e.objeto(c, (c) => { e.caja(c, 726, Y - 36, 94, 70, 24, "#1f1b3d"); e.caja(c, 840, Y - 36, 94, 70, 24, "#1f1b3d"); e.caja(c, 800, Y - 26, 60, 18, 6, "#1f1b3d"); }); const l = p.latido(t, FLASH + 0.15, 0.9); c.fillStyle = "rgba(255,250,215," + 0.5 * l + ")"; c.fillRect(-900, -900, 2900, 3800); } c.restore(); letrero(c, 540, 850, n ? "don't look" : t > CAP - 0.15 ? "cover your head" : "get DOWN", n ? 130 : 116, { fondo: n ? "#ff5c5c" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? f.en("don't") - 0.05 : t > CAP - 0.15 ? CAP - 0.15 : f.desde + 0.05), ang: -0.03 });
  });
}
