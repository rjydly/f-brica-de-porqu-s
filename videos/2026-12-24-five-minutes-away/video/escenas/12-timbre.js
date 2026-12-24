// «You said seven. And at seven, the doorbell rang.» El minutero llega a las siete en punto y el timbre, enorme, vibra bajo un dedo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bocadillo, reloj, texto, vez } from "../comun.js";
const f = voz.frase(14);
export const empieza = "you@14", PUNTO = vez(14, "seven", 1), TIMBRE = f.en("doorbell"), RING = f.en("rang");
export function pinta(c, t) {
  if (t < TIMBRE - 0.12) { p.pantalla(c, { x: 540, y: 1010, zoom: p.recorrido([[f.desde, 1], [PUNTO, 1.12], [TIMBRE, 1.3]])(t) }, () => { e.fondo(c, { rayos: t * 5 }); const h = 18.6 + 0.4 * p.recorrido([[f.desde, 0], [f.en("and"), 0.35], [PUNTO, 1]])(t); reloj(c, 540, 1090, 400, h, { ang: t > PUNTO ? 0.07 * Math.sin(t * 70) * Math.exp(-(t - PUNTO) * 4) : 0 }); }); bocadillo(c, 640, 640, "Dinner at 7!", 84, { mio: true, k: p.rebota(p.rango(t, f.en("said"), f.en("said") + 0.25)) * (1 - p.rango(t, f.en("and"), f.en("and") + 0.15)), ang: 0.04 * Math.sin(t * 9) }); return; }
  const pulsa = p.rango(t, RING - 0.18, RING - 0.04), v = t > RING - 0.04 ? 1 : 0, z = 14 * v * Math.sin(t * 100);
  p.pantalla(c, { x: 540 + z, y: 1010 + 8 * v * Math.cos(t * 90), zoom: p.entre(t, TIMBRE - 0.12, RING, 1.02, 1.14, p.suaviza) }, () => {
    c.fillStyle = "#c96f4a"; c.fillRect(-500, -300, 2200, 2700); c.fillStyle = "#b55f3d"; for (let j = -2; j < 18; j++) for (let i = -3; i < 9; i++) c.fillRect(i * 210 + (j % 2 ? 105 : 0) + 6, j * 110 + 6, 198, 98);
    e.objeto(c, (c) => { e.caja(c, 340, 760, 400, 640, 70, "metal"); e.bola(c, 540, 1130, 140, "#ffffff"); e.bola(c, 540, 1130 + 10 * pulsa, 100 - 8 * pulsa, v ? "#ffe05c" : "#ff5c5c"); texto(c, 540, 870, "7", 130, { color: "#1f1b3d" }); });
    for (let k = 0; k < 3 && v; k++) { const u = (t * 2.6 + k / 3) % 1; c.save(); c.globalAlpha = 1 - u; c.strokeStyle = "#fff"; c.lineWidth = 22 * (1 - u) + 4; for (const s of [-1, 1]) { c.beginPath(); c.arc(540, 1080, 260 + 330 * u, s < 0 ? 2.5 : -0.65, s < 0 ? 3.8 : 0.65); c.stroke(); } c.restore(); }
    // el dedo de Teo, con la manga del traje
    const dy = p.mezcla(560, 0, p.llega(p.rango(t, TIMBRE - 0.12, RING - 0.18))) - 14 * pulsa; e.objeto(c, (c) => { c.save(); c.translate(560, 1190 + dy); c.rotate(-0.16); e.caja(c, -44, -20, 88, 330, 44, "#b97a50"); e.caja(c, -130, 220, 270, 300, 80, "#b97a50"); e.caja(c, -150, 450, 310, 90, 24, "#ffffff"); e.caja(c, -170, 520, 350, 900, 30, "#23233f"); e.caja(c, -26, -8, 52, 60, 22, "#eab08a", { plano: true, sinBorde: true }); c.restore(); });
  });
}
