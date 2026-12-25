// «And the Sun leaves at five. Without saying goodbye.» El Sol, con maletín, de puntillas por la oficina; el reloj marca las cinco; Nora se queda a oscuras con el flexo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, fondo, gente, letrero, sol, sombra, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", CINCO = f.en("five"), ADIOS = f.en("goodbye");
export function pinta(c, t) {
  const u = p.rango(t, f.desde - 0.1, ADIOS), x = p.mezcla(380, 1180, u), o = p.suaviza(p.rango(t, CINCO, ADIOS + 0.1)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.04], [CINCO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#ffd9a0", "#ffd294", 1880, "#c98a5c"); e.objeto(c, (c) => { e.caja(c, 760, 1030, 330, 860, 10, "#8a5a34"); e.caja(c, 800, 1070, 260, 820, 6, "#2a2460"); e.bola(c, 540, 960, 116, "#fff"); }); c.strokeStyle = "#1f1b3d"; c.lineCap = "round"; const h = p.mezcla(4, 5, p.rango(t, f.desde, CINCO)); for (const [a, l, g] of [[h / 12 * Math.PI * 2, 52, 16], [h * Math.PI * 2, 80, 11]]) { c.lineWidth = g; c.beginPath(); c.moveTo(540, 960); c.lineTo(540 + l * Math.sin(a), 960 - l * Math.cos(a)); c.stroke(); } sombra(c, 220, 1996, 170); gente(c, NORA, { x: 220, suelo: 1990, alto: 800, pose: o > 0.5 ? "saluda" : "piensa", cara: o > 0.5 ? "triste" : "duda", mira: 0.8, giro: 0.03 * w, t }); if (x < 1150) { c.save(); if (x > 900) { c.beginPath(); c.rect(-200, 500, 1260, 1700); c.clip(); } const y = 1600 - 30 * Math.abs(Math.sin(t * 6.5)); sol(c, x, y, 190, t, { piernas: 2, boca: "raya", mira: 0.8, cejas: 0.5, brazoI: [-1.3, 0.1], brazoD: [1.05, 0.75] }); e.objeto(c, (c) => { e.caja(c, x + 120, y + 160, 160, 116, 16, "#7a4a2c"); e.caja(c, x + 172, y + 130, 56, 36, 10, "#5a3520"); }); c.restore(); } c.fillStyle = `rgba(24,18,66,${0.6 * o})`; c.fillRect(-900, -900, 2900, 3700); if (t > CINCO - 0.15) letrero(c, 540, 1180, "5:00 PM", 110, { fondo: "#1f1b3d", color: "#ff5c5c", k: p.rebota(p.rango(t, CINCO - 0.15, CINCO + 0.05)), ang: 0.02 });
  });
}
