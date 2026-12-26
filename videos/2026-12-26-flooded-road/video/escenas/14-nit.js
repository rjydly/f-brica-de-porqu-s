// «At night, slow down. Water on the road looks exactly like road.» De noche, los faros iluminan dos trozos negros iguales; uno parpadea y tiene ojos de agua.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, entra, az, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "at@14", LENTO = f.en("slow"), AGUA = f.en("water"), IGUAL = f.en("exactly");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [LENTO, 1.05], [AGUA, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, IGUAL - 0.15, IGUAL + 0.25)); c.fillStyle = "#1c2350"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#fff"; for (let i = 0; i < 26; i++) { p.circulo(c, az(i) * 1080, 560 + az(i + 9) * 560, 3 + 3 * Math.abs(Math.sin(t * 2 + i))); c.fill(); } c.fillStyle = "#141a3e"; for (let i = 0; i < 6; i++) { p.ovalo(c, i * 260 - 60, 1500, 220, 180 + 60 * (i % 2)); c.fill(); } c.fillRect(-900, 1500, 2900, 1400); c.fillStyle = "#3a4166"; p.poligono(c, [[440, 1420], [640, 1420], [1240, 2500], [-160, 2500]]); c.fill(); c.fillStyle = "rgba(255,240,170,0.35)"; p.poligono(c, [[170, 2000], [910, 2000], [700, 1430], [380, 1430]]); c.fill(); c.fillStyle = "#ffe27a"; for (let i = 0; i < 4; i++) { const q = ((i / 4 + t * 0.35) % 1), Y = 1430 + 900 * q * q, W = 8 + 30 * q; c.fillRect(540 - W / 2, Y, W, 20 + 90 * q); }
    c.fillStyle = p.mezcla(0, 1, u) > 0.02 ? "#4a6aa8" : "#3a4166"; c.globalAlpha = 0.2 + 0.8 * u; p.ovalo(c, 540, 1680, 310, 88); c.fill(); c.globalAlpha = 1; if (u > 0) { c.globalAlpha = u; ojos(c, 540, 1660, 1.5, t, { boca: "risa", cejas: 0.8, mira: 0.4 * w }); c.globalAlpha = 1; }
    e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-300, 2010); g.quadraticCurveTo(540, 1880, 1380, 2010); g.lineTo(1380, 2900); g.lineTo(-300, 2900); g.closePath(); }, "#ff5c5c")); for (const x of [230, 850]) { e.objeto(c, (c) => e.bola(c, x, 1996, 66, "#fff3b0")); } if (t > IGUAL - 0.1) letrero(c, 540, 880, "surprise", 140, { fondo: "#8fdcff", k: entra(t, IGUAL - 0.1), ang: -0.04 }); else if (t > LENTO - 0.1) letrero(c, 540, 880, "slow down", 130, { fondo: "#ffd23f", k: entra(t, LENTO - 0.1), ang: 0.02 });
  });
}
