// «Your car is sliding on ice. Never slam the brakes.» El coche patina girando como una peonza; el zapato va directo al freno; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, coche, gente, hielera, letrero, nieva, pedal, prohibido, zapato } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, HIELO = f.en("ice"), NUNCA = f.en("never"), PISA = f.en("slam"), FRENO = f.en("brakes");
export function pinta(c, t) {
  const g = t > NUNCA - 0.1, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.16], [HIELO, 1.02], [NUNCA - 0.1, 1.08], [NUNCA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (!g) { hielera(c, t, { avance: t * 700 }); nieva(c, t, 34, -300); c.strokeStyle = "#fff"; c.lineWidth = 14; c.lineCap = "round"; for (const q of [-1, 1]) { c.beginPath(); for (let i = 0; i <= 12; i++) { const x = 540 - i * 60; c.lineTo(x, 1990 + q * 40 + 44 * Math.sin(t * 6 - i * 0.5)); } c.stroke(); } coche(c, 560 + 70 * Math.sin(t * 3), 1990 + 30 * w, 1.16, t, { ang: 0.2 * w, gira: 0, boca: "o", cejas: -0.9, mira: w, dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 440, pose: "arriba", cara: "grito", mira: w, t }) }); letrero(c, 540, 880, "wheeeee?", 124, { fondo: "#bfe8ff", k: p.rebota(p.rango(t, HIELO - 0.2, HIELO)), ang: 0.05 * w }); return; }
    c.fillStyle = "#ffcf9e"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#e8a878"; c.fillRect(-900, 1960, 2900, 900); const u = p.rango(t, PISA - 0.25, PISA), k = p.rebota(p.rango(t, FRENO - 0.15, FRENO + 0.05)); pedal(c, 420, 1800, 1.7, t, { baja: 0.3 * u, boca: u > 0.5 ? "o" : "feliz", cejas: u > 0.5 ? -0.8 : 0, miraY: -0.6, nombre: "BRAKE" }); zapato(c, 430 + 6 * w, 1440 - 330 * (1 - u), 1, 0.25); prohibido(c, 470, 1500, 300, k);
  });
}
