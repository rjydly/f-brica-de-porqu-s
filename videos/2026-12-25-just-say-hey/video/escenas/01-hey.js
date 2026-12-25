// «If you miss someone, just text them hey.» Nora duda, el pulgar sobre un «hey» sin enviar; por la ventana se asoma un cohete con ganas de ayudar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NOR, cohete, fondo, gente, hey, letrero, movil, sombra, tira } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, ECHAS = f.en("miss"), ESCRIBE = f.en("text"), HEY = f.en("hey");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, ESCRIBE - 0.3, ESCRIBE + 0.15)), w = Math.sin(t * 5), k = p.rebota(p.rango(t, HEY - 0.15, HEY + 0.1));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.16], [ECHAS, 1.02], [HEY, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffd9e6", "#ffcddd", 1830, "#c98a9c"); e.objeto(c, (c) => e.caja(c, 610, 960, 420, 560, 20, "#8a5a34")); c.save(); c.beginPath(); c.roundRect(636, 986, 368, 508, 10); c.clip(); c.fillStyle = "#3a3f86"; c.fillRect(600, 900, 500, 700); c.fillStyle = "#fff"; for (let i = 0; i < 9; i++) { p.circulo(c, 660 + (i * 137) % 330, 1010 + (i * 211) % 430, 5); c.fill(); } cohete(c, 820, 1700 - 110 * p.rebota(p.rango(t, ECHAS - 0.2, ECHAS + 0.3)) + 8 * w, 0.8, t, { boca: "risa", mira: -0.8 }); c.restore(); sombra(c, 330, 2004, 180); const T = [360 + 6 * w, 1500]; const r = gente(c, NOR, { x: 330, suelo: 2000, alto: 980, pose: "quieto", cara: t > ESCRIBE ? "duda" : "triste", mira: t > ESCRIBE ? 0.6 : 0.2, miraY: 0.5, giro: 0.02 * w, t, manoD: [p.mezcla(480, 520, u), p.mezcla(1660, 1690, u)] }); void T; void r; movil(c, p.mezcla(540, 740, u), p.mezcla(1660, 1720, u), p.mezcla(0.34, 0.92, u), 0.05 + 0.02 * w, (c) => { c.fillStyle = "#d9d2f0"; for (let i = 0; i < 2; i++) { c.beginPath(); c.roundRect(-140, -240 + i * 80, 200 - i * 50, 54, 24); c.fill(); } hey(c, 10, 60, 0.72 * (1 + 0.12 * Math.sin(k * 3.14)), t, { cejas: -0.5, mira: -0.4 }); c.fillStyle = "#8fe05c"; c.beginPath(); c.roundRect(-110, 190, 220, 74, 34); c.fill(); }); if (u > 0.9) e.objeto(c, (c) => { const y = 1905 + 14 * Math.sin(t * 9); tira(c, [900, 2200, 860, 2060, 770, y], 62, "#ffd2b0"); }); letrero(c, 540, 870, t > HEY - 0.15 ? "hey" : "miss you...", t > HEY - 0.15 ? 170 : 116, { fondo: t > HEY - 0.15 ? "#4f8cff" : "#fff", color: t > HEY - 0.15 ? "#fff" : "#1f1b3d", k: t > HEY - 0.15 ? k : p.rebota(p.rango(t, ECHAS - 0.1, ECHAS + 0.1)), ang: -0.03 });
  });
}
