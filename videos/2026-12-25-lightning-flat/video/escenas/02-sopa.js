// «Lightning doesn’t stop at the ground. It spreads out, like spilled soup.» Corte del suelo: el rayo aterriza de un salto y se derrama en ondas amarillas que corren por la tierra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, rayo, texto, tiembla, lluvia } from "../comun.js";
const f = voz.frase(2);
export const empieza = "lightning@2", SUELO = f.en("ground"), REPARTE = f.en("spreads"), SOPA = f.en("soup");
export function pinta(c, t) {
  const L = p.rango(t, f.desde, f.desde + 0.45), y = p.mezcla(500, 1210, L * L), u = p.rango(t, REPARTE - 0.1, SOPA + 0.2), [a, b] = tiembla(t, f.desde + 0.45, 0.4, 26), w = Math.sin(t * 8);
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[f.desde, 1.1], [SUELO, 1.04], [REPARTE, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#4a5a8c"; c.fillRect(-900, -900, 2900, 3700); lluvia(c, t, { y1: 1200 }); c.fillStyle = "#4f9a5c"; c.fillRect(-900, 1200, 2900, 90); c.fillStyle = "#8a5a3c"; c.fillRect(-900, 1280, 2900, 1900); c.fillStyle = "#7a4d32"; for (let i = 0; i < 26; i++) { p.ovalo(c, ((i * 263) % 1500) - 200, 1360 + ((i * 131) % 760), 60, 26); c.fill(); } if (u > 0) for (let i = 5; i >= 0; i--) { const r = (130 + 640 * u) * ((i + 1) / 6) + 24 * Math.sin(t * 9 + i); c.fillStyle = i % 2 ? "#ffd23c" : "#fff0a0"; c.globalAlpha = 0.85; c.beginPath(); c.ellipse(540, 1282, r * 1.15, r * 0.72, 0, 0, Math.PI); c.fill(); c.globalAlpha = 1; } if (u > 0) { c.strokeStyle = "#fff"; c.lineWidth = 13; c.lineCap = "round"; for (let i = 0; i < 8; i++) { const g = 0.25 + i * 0.38, R = (200 + 560 * u) * (0.7 + 0.3 * Math.sin(t * 12 + i * 2)); c.beginPath(); c.moveTo(540 + 90 * Math.cos(g), 1290 + 70 * Math.sin(g)); for (let j = 1; j < 5; j++) c.lineTo(540 + R * (j / 4) * Math.cos(g) + (j % 2 ? 26 : -26), 1290 + R * 0.62 * (j / 4) * Math.sin(g) + (j % 2 ? -20 : 20)); c.stroke(); } } rayo(c, 520, y + (u > 0 ? 70 * u : 0), 0.8, t, { boca: u > 0 ? "risa" : "raya", miraY: 0.7, ang: 0.05 * w, brazos: [[-290, -330 - 60 * u + 20 * w], [330, -330 - 60 * u - 20 * w]] }); estallido(c, 520, 1220, 420, p.rango(t, f.desde + 0.42, f.desde + 0.65), "#fff"); if (t > SOPA - 0.1) texto(c, 540, 1640, "SOUP", 250, { color: "#ff7a3d", contorno: "#fff", k: p.rebota(p.rango(t, SOPA - 0.1, SOPA + 0.1)), ang: 0.04 * w });
  });
}
