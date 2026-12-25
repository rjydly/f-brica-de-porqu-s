// «In a meeting. With your camera on.» Videollamada de cuatro: tres caras pasmadas y Teo, frente contra el teclado, con burbuja de sueño.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COR, IRIS, LOLA, SAMIR, gente, letrero, tira } from "../comun.js";
const f = voz.frase(9);
export const empieza = "in@9", REUNION = f.en("meeting"), CAMARA = f.en("camera");
export function pinta(c, t) {
  const g = t > REUNION, w = Math.sin(t * 2.5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [REUNION, 1], [CAMARA, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    c.fillStyle = "#3a3f6a"; c.fillRect(-900, -900, 2900, 3700); e.objeto(c, (c) => { e.caja(c, 20, 980, 1040, 1080, 40, "#1c1f3d"); }); const Q = [[IRIS, "#ffd0a8"], [SAMIR, "#c6efe0"], [LOLA, "#ffc6d8"], [COR, "#d6ecff"]]; Q.forEach(([K, col], i) => { const x = 54 + (i % 2) * 496, y = 1014 + Math.floor(i / 2) * 520; c.save(); c.beginPath(); c.roundRect(x, y, 476, 490, 30); c.clip(); c.fillStyle = col; c.fillRect(x, y, 476, 490); if (i < 3) gente(c, K, { x: x + 238, suelo: y + 850, alto: 780, pose: g && i === 1 ? "boca" : "quieto", cara: g ? ["susto", "preocupado", "duda"][i] : "normal", mira: g ? [0.6, -0.2, 0.9][i] : 0, miraY: g ? [0.8, 0.9, 0.1][i] : 0, giro: 0.03 * Math.sin(t * 4 + i), t: t + i }); else { gente(c, K, { x: x + 90, suelo: y + 930 + 6 * w, alto: 800, pose: "quieto", cara: "dormido", giro: 0.16 + 0.02 * w, t }); e.objeto(c, (c) => { e.caja(c, x - 20, y + 380, 520, 160, 10, "#8a5a34"); e.caja(c, x + 60, y + 350, 360, 50, 12, "#4c5570"); }); const b = 40 + 26 * (0.5 + 0.5 * w); c.fillStyle = "rgba(160,220,255,0.75)"; p.circulo(c, x + 250 + b * 0.7, y + 285 - b * 0.3, b); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 6; c.stroke(); } c.restore(); if (i === 3) { c.strokeStyle = "#5cff8f"; c.lineWidth = 12; c.beginPath(); c.roundRect(x, y, 476, 490, 30); c.stroke(); } }); letrero(c, 540, 870, t > CAMARA - 0.2 ? "camera: ON" : "MEETING", 120, { fondo: t > CAMARA - 0.2 ? "#ff3b4e" : "#fff", color: t > CAMARA - 0.2 ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, t > CAMARA - 0.2 ? CAMARA - 0.2 : f.desde, (t > CAMARA - 0.2 ? CAMARA - 0.2 : f.desde) + 0.2)), ang: -0.03 }); void tira;
  });
}
