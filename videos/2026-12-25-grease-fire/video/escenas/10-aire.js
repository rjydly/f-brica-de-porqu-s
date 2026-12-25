// «No air, no fire. That’s it. It just goes out.» Bajo la tapa de cristal, la llama boquea, encoge y queda en un hilillo de humo con cara de angelito.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cocina, letrero, llama, ojos, rayos, sarten, tapa } from "../comun.js";
const f = voz.frase(10);
export const empieza = "no@10", AIRE = f.en("air"), FUEGO = f.en("fire"), APAGA = f.en("out");
export function pinta(c, t) {
  const k = 1 - p.suaviza(p.rango(t, FUEGO - 0.1, APAGA)), n = k < 0.06, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1250, zoom: p.recorrido([[f.desde, 1.1], [FUEGO, 1.04], [APAGA, 1.1], [f.hasta + 0.4, 1.16]])(t) }, () => {
    rayos(c, t, "#4cb8a0", "#58c4ac", 1450); if (k > 0.02) llama(c, 540, 1640, 440 * k + 30, t, { boca: "o", cejas: -0.9, mira: 0.4 * w }); if (n) { e.objeto(c, (c) => e.pieza(c, (g) => { const y = 1500 + 14 * w; g.beginPath(); g.moveTo(480, y + 110); g.quadraticCurveTo(430, y - 90, 540, y - 90); g.quadraticCurveTo(650, y - 90, 600, y + 110); g.quadraticCurveTo(570, y + 80, 540, y + 112); g.quadraticCurveTo(510, y + 80, 480, y + 110); g.closePath(); }, "#e4e8f4")); ojos(c, 540, 1490 + 14 * w, 0.8, t, { boca: "raya", cierra: 1 }); c.strokeStyle = "#ffd23f"; c.lineWidth = 12; p.ovalo(c, 540, 1372 + 14 * w, 56, 16); c.stroke(); } c.fillStyle = "rgba(225,242,255,0.28)"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 13; c.beginPath(); c.moveTo(180, 1640); c.quadraticCurveTo(200, 1170, 540, 1170); c.quadraticCurveTo(880, 1170, 900, 1640); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 22; c.lineCap = "round"; c.beginPath(); c.moveTo(250, 1520); c.quadraticCurveTo(280, 1300, 400, 1240); c.stroke(); e.objeto(c, (c) => { e.bola(c, 540, 1130, 44, "#2b3048"); }); sarten(c, 540, 1650, 1.62, t, { cara: "x" }); if (t > AIRE - 0.15) letrero(c, 540, 930, n ? "out." : "no air", 120, { fondo: n ? "#8fe05c" : "#fff", k: p.rebota(p.rango(t, n ? APAGA - 0.12 : AIRE - 0.15, n ? APAGA + 0.1 : AIRE + 0.05)), ang: -0.03 });
  });
}
