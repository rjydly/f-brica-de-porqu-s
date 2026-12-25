// «How to become a morning person, in five easy steps.» Teo ronca con antifaz; el gallo, con carpeta, lo mira muy de cerca y canta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PJ, cama, gallo, gente, letrero, manta, nit, tira } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MANANA = f.en("morning"), CINCO = f.en("five"), PASOS = f.en("steps");
export function pinta(c, t) {
  const g = t > CINCO - 0.15, w = Math.sin(t * 2.4), u = p.llega(p.rango(t, 0, 0.5));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.14], [MANANA, 1.02], [CINCO, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    nit(c, t); cama(c, 440, 2040, 1); const r = gente(c, PJ, { x: 420, suelo: 1840, alto: 820, pose: "tumbado", cara: g ? "susto" : "dormido", t }); if (!g) { const [x, y] = r.cabeza, R = r.radio; e.objeto(c, (c) => e.pieza(c, (h) => p.ovalo(h, x + R * 0.0, y, R * 0.34, R * 0.86), "#ff5c8a")); } manta(c, 440, 2040, 1, t); for (let i = 0; i < 3; i++) { if (g) break; const q = (t * 0.5 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.translate(260 + 90 * q, 1560 - 260 * q); c.scale(0.7 + q, 0.7 + q); letra(c); c.restore(); } gallo(c, p.mezcla(1240, 850, u), 2040 - 20 * Math.abs(Math.sin(t * 5)) * (1 - u), 1.05, t, { mira: -0.8, miraY: 0.4, carpeta: 1, canta: g ? 1 : 0, cejas: 0.7, ang: -0.06 - 0.03 * w }); if (g) letrero(c, 540, 870, "5 easy steps", 122, { fondo: "#ffd23f", k: p.rebota(p.rango(t, CINCO - 0.15, CINCO + 0.05)), ang: -0.03 }); void tira;
  });
}
function letra(c) { c.strokeStyle = "#fff"; c.lineWidth = 14; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(-24, -28); c.lineTo(24, -28); c.lineTo(-24, 28); c.lineTo(24, 28); c.stroke(); }
