// «Then go to the window, and wave something white. A towel. Not the robe. A towel.» Desde fuera: Samir en la ventana; coge el cinturón del albornoz… no; ondea una toalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { albornoz, letrero, prohibido, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "then@11", BLANCO = f.en("white"), NO = f.en("not"), BATA = f.en("robe"), TOALLA2 = f.en("towel", 2);
export function pinta(c, t) {
  const w = Math.sin(t * 8), b = t > NO - 0.15 && t < TOALLA2 - 0.2, tw = (t > f.en("towel") - 0.2 && !b), k = p.rebota(p.rango(t, b ? NO - 0.15 : t > NO ? TOALLA2 - 0.2 : f.en("towel") - 0.2, (b ? NO - 0.15 : t > NO ? TOALLA2 - 0.2 : f.en("towel") - 0.2) + 0.2));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [BLANCO, 1], [NO, 1.08], [TOALLA2, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    c.fillStyle = "#d9845c"; c.fillRect(-900, -900, 2900, 3700); c.strokeStyle = "rgba(120,60,40,0.4)"; c.lineWidth = 6; for (let j = 0; j < 22; j++) { c.beginPath(); c.moveTo(-200, 600 + j * 74); c.lineTo(1300, 600 + j * 74); c.stroke(); for (let i = 0; i < 9; i++) { const x = -100 + i * 160 + (j % 2) * 80; c.beginPath(); c.moveTo(x, 600 + j * 74); c.lineTo(x, 674 + j * 74); c.stroke(); } } e.objeto(c, (c) => { e.caja(c, 210, 1010, 660, 830, 20, "#fff"); e.caja(c, 250, 1050, 580, 750, 8, "#ffe9b8"); }); c.save(); c.beginPath(); c.rect(256, 1056, 568, 738); c.clip(); albornoz(c, { x: 540, suelo: 2130, alto: 1010, pose: b ? "quieto" : tw ? "arriba" : "saluda", cara: b ? "duda" : "contento", mira: b ? 0 : 0.5 * w, miraY: b ? 0.6 : 0, giro: 0.04 * w, t }); c.restore(); e.objeto(c, (c) => { e.caja(c, 170, 1790, 740, 70, 16, "#fff"); }); if (tw) { const X = 820, Y = 1190; e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(690, 1300); g.quadraticCurveTo(X, Y - 80 + 60 * w, 1010, Y + 30 * w); g.lineTo(1020, Y + 240 + 30 * w); g.quadraticCurveTo(X + 20, Y + 160 + 60 * w, 700, 1400); g.closePath(); }, "#fff"); }); } if (b) prohibido(c, 540, 1640, 170, p.rebota(p.rango(t, BATA - 0.2, BATA))); if (tw || b) letrero(c, 540, 880, b ? "NOT the robe" : "towel", b ? 106 : 130, { fondo: b ? "#ff3b4e" : "#8fe05c", color: b ? "#fff" : "#1f1b3d", k, ang: -0.03 }); else if (t > BLANCO - 0.2) letrero(c, 540, 880, "white?", 124, { k: p.rebota(p.rango(t, BLANCO - 0.2, BLANCO)), ang: 0.03 }); void tira;
  });
}
