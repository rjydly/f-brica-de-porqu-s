// «Krakatoa is a volcano in Indonesia. In eighteen eighty-three, it made the loudest sound in history.» En el mar, el volcán coge aire, se hincha... y grita: anillos por toda la pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { anillos, letrero, mar, tiembla, volcan } from "../comun.js";
const f = voz.frase(3);
export const empieza = "krakatoa@3", INDO = f.en("indonesia"), FUERTE = f.en("loudest");
export function pinta(c, t) {
  const h = p.suaviza(p.rango(t, f.en("in", 2) - 0.1, FUERTE - 0.15)), g = t > FUERTE - 0.1, T = FUERTE - 0.1, dx = g ? 16 * Math.sin(t * 61) * Math.max(0.25, 1 - (t - T)) : 0, dy = g ? 16 * Math.sin(t * 47) * Math.max(0.25, 1 - (t - T)) : 0, w = Math.sin(t * 3);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1], [INDO, 1.03], [FUERTE - 0.15, 1.12], [FUERTE, 0.98], [f.hasta + 0.4, 1.06]])(t) }, () => {
    mar(c, t, g ? { a: "#ff9a6a", b: "#f07a50" } : {}); if (g) anillos(c, 540, 1540, t, T, { n: 16, cada: 0.2, v: 900, col: "#fff2c0" }); volcan(c, 540, 1800, 1.35, t, { boca: g ? "o" : h > 0.1 ? "raya" : "feliz", cejas: g ? 0.9 : h > 0.1 ? -0.4 : 0, cierra: h > 0.4 && !g ? 1 : 0, mira: g ? 0 : 0.4 * w, hincha: g ? 0.2 * Math.abs(Math.sin(t * 30)) : h, ruge: g ? 1 : 0 }); if (g) { c.fillStyle = "#7a1f34"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; p.ovalo(c, 540, 1610, 110 + 10 * Math.sin(t * 40), 100 + 14 * Math.sin(t * 34)); c.fill(); c.stroke(); c.fillStyle = "#ff8f9c"; p.ovalo(c, 540, 1660, 60, 34); c.fill(); } c.fillStyle = "#2f8fd0"; c.beginPath(); c.moveTo(-600, 2700); for (let i = 0; i <= 40; i++) c.lineTo(-600 + i * 60, 1790 + 18 * Math.sin(i * 0.8 + t * 2.4)); c.lineTo(1800, 2700); c.closePath(); c.fill(); if (!g) letrero(c, 540, 870, h > 0 ? "1883" : "Indonesia", h > 0 ? 130 : 110, { fondo: h > 0 ? "#ffd23f" : "#fff", k: p.rebota(p.rango(t, h > 0 ? f.en("in", 2) - 0.1 : INDO - 0.2, h > 0 ? f.en("in", 2) + 0.1 : INDO)), ang: -0.03 });
  });
  void tiembla;
}
