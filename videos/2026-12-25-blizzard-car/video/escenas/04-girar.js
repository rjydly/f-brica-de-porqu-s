// «You turn around, and your car is gone. It was right behind you.» Samir gira y gira en medio de la nada; a dos pasos, el coche asoma de la nieve y saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, coche, gente, nieve, paramo, sombra, texto, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "you@4", GIRA = f.en("turn"), NOESTA = f.en("gone"), DETRAS = f.en("behind");
export function pinta(c, t) {
  const k = p.suaviza(p.rango(t, DETRAS - 0.35, DETRAS)), g = p.rango(t, f.desde, NOESTA), w = Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.2], [NOESTA, 1.1], [DETRAS, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    c.fillStyle = "#eef5ff"; c.fillRect(-1600, -1200, 4800, 4400); c.fillStyle = "#dbe8f8"; for (let i = 0; i < 20; i++) { p.ovalo(c, ((i * 263) % 1500) - 200, 1650 + ((i * 97) % 420), 80, 14); c.fill(); } if (k > 0) { c.save(); c.globalAlpha = k; coche(c, 300, 1700 + 200 * (1 - k), 0.74, t, { cara: 1, boca: "risa", mira: 0.9, nieva: 0.5 }); tira(c, [560, 1560, 620, 1540, 640, 1450 + 26 * Math.sin(t * 13)], 26, "#ffb52e"); c.restore(); } sombra(c, 700, 2016, 180); gente(c, FRIO, { x: 700, suelo: 2010, alto: 940, pose: t < NOESTA ? "camina" : "cabeza", ritmo: 1.2, cara: t < NOESTA ? "duda" : "grito", mira: t < NOESTA ? (Math.floor(g * 5) % 2 ? -1 : 1) : 1, giro: 0.05 * w, t }); if (t > NOESTA && t < DETRAS) for (let i = 0; i < 4; i++) texto(c, 440 + i * 170, 860 + 60 * Math.sin(t * 4 + i * 2), "?", 170, { color: "#4c8dff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, NOESTA + i * 0.08, NOESTA + 0.2 + i * 0.08)), ang: 0.3 * Math.sin(t * 3 + i) }); nieve(c, t, { n: 50, viento: 1.1, a: 0.9 }); c.save(); c.globalAlpha = 0.5; c.strokeStyle = "#9db9dc"; c.lineWidth = 8; c.lineCap = "round"; for (let i = 0; i < 16; i++) { const X = ((((i * 337 - t * 1900) % 2400) + 2400) % 2400) - 700, Y = 620 + ((i * 191) % 1300); c.beginPath(); c.moveTo(X, Y); c.lineTo(X + 190, Y - 12); c.stroke(); } c.restore();
  });
}
