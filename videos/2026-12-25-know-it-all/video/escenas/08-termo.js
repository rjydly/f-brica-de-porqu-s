// «And after trying, they admitted they knew a lot less than they thought.» Teo dibuja garabatos en una pizarra; el medidor «I KNOW THIS» cae del verde al rojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, cremallera, fondo, gente, letrero, ojos, sombra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", INTENTA = f.en("trying"), MENOS = f.en("less");
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, MENOS - 0.35, MENOS + 0.25)), w = Math.sin(t * 6), u = p.rango(t, f.desde, MENOS - 0.3), v = p.mezcla(0.92, 0.2, g) + 0.012 * Math.sin(t * 11);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [INTENTA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    fondo(c, "#8fc7b5", "#83bdaa", 1850, "#5d9483"); e.objeto(c, (c) => e.caja(c, 60, 740, 600, 560, 16, "#c98a52")); c.fillStyle = "#fff"; c.fillRect(88, 768, 544, 504); c.save(); c.beginPath(); c.rect(88, 768, 544, 504); c.clip(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 11; c.lineCap = "round"; c.beginPath(); for (let i = 0; i <= 130 * u; i++) { const a = i * 0.32, r = 26 + i * 1.35; c[i ? "lineTo" : "moveTo"](350 + r * Math.cos(a) * (1 + 0.25 * Math.sin(i * 1.7)), 1010 + r * 0.9 * Math.sin(a) * (1 + 0.25 * Math.cos(i * 1.3))); } c.stroke(); c.restore(); if (u > 0.5) letrero(c, 200, 850, "zip??", 80, { fondo: "#fff", color: "#ff3b4e", k: p.rebota(p.rango(u, 0.5, 0.6)), ang: -0.1 }); sombra(c, 340, 2076, 180); const X = 350 + (1 - g) * 120 * Math.sin(t * 9); gente(c, TEO, { x: 340, suelo: 2070, alto: 900, pose: g > 0.3 ? "cabeza" : "quieto", cara: g > 0.3 ? "triste" : "duda", mira: g > 0.3 ? 0.8 : 0.3, miraY: g > 0.3 ? 0 : -0.9, giro: 0.03 * w, t, ...(g > 0.3 ? {} : { manoD: [545 + 0.2 * (X - 350), 1420] }) }); e.objeto(c, (c) => { e.caja(c, 770, 800, 180, 1050, 90, "#fff"); c.save(); c.beginPath(); c.roundRect(796, 826, 128, 998, 64); c.clip(); c.fillStyle = "#e9ecff"; c.fillRect(780, 800, 200, 1100); c.fillStyle = v > 0.6 ? "#3fbf7f" : v > 0.4 ? "#ffb52e" : "#ff3b4e"; c.fillRect(780, 1824 - 998 * v, 200, 1100); c.restore(); ojos(c, 860, 1640, 1.0, t, { boca: g > 0.5 ? "mal" : "risa", cejas: g > 0.5 ? -0.8 : 0 }); }); letrero(c, 830, 1940, "I KNOW THIS", 56, { fondo: "#1f1b3d", color: "#fff", ang: -0.02 }); if (g > 0.6) letrero(c, 640, 1500, "oh.", 130, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(g, 0.6, 0.9)), ang: 0.08 });
  });
}
