// «That air explodes. And that explosion is what you call thunder.» Una bola de aire con cara se infla, tiembla y revienta: THUNDER.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { destello, estallido, ojos, rayos, relampago, texto, tiembla } from "../comun.js";
const f = voz.frase(12);
export const empieza = "that@12", PUM = f.en("explodes"), TRUENO = f.en("thunder");
export function pinta(c, t) {
  const u = p.rango(t, f.desde - 0.2, PUM), T = PUM + 0.12, ya = t > T, [a, b] = ya ? tiembla(t, t > TRUENO ? TRUENO : T, 0.5, 34) : [0, 0], w = Math.sin(t * 40) * u, F = Math.max(relampago(t, T), relampago(t, TRUENO));
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[f.desde, 1], [PUM, 1.12], [TRUENO, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, ya ? t * 3 : t, "#4a3a9c", "#5645ac"); if (!ya) e.objeto(c, (c) => { const r = 190 + 250 * u; e.bola(c, 540 + 9 * w, 1200, r, p.mezclaColor("#bfe9ff", "#ff7a5c", u)); ojos(c, 540 + 9 * w, 1190, r / 135, t, { boca: "raya", cejas: -1, mira: 0.3 * w }); for (const q of [-1, 1]) e.bola(c, 540 + q * r * 0.62, 1200 + r * 0.3, r * 0.15, "#ff9d9d", { grosor: 6 }); }); else { for (let i = 0; i < 4; i++) { const q = p.rango(t, T + i * 0.1, T + 0.9 + i * 0.1); if (q <= 0 || q >= 1) continue; c.save(); c.globalAlpha = 1 - q; c.strokeStyle = "#fff"; c.lineWidth = 40 * (1 - q) + 4; p.circulo(c, 540, 1200, 1000 * p.llega(q)); c.stroke(); c.restore(); } for (let i = 0; i < 3; i++) { const q = (t * 1.1 + i / 3) % 1; c.save(); c.globalAlpha = 0.5 * (1 - q); c.strokeStyle = "#ffe04a"; c.lineWidth = 24 * (1 - q) + 3; p.circulo(c, 540, 1200, 300 + 640 * q); c.stroke(); c.restore(); } for (let i = 0; i < 12; i++) { const g = i * 0.5236, d = 260 + 900 * p.rango(t, T, T + 0.9); e.bola(c, 540 + d * Math.cos(g), 1200 + d * Math.sin(g), 60 * (1 - p.rango(t, T, T + 0.9)) + 1, i % 2 ? "#ff7a5c" : "#ffe04a", { grosor: 7 }); } texto(c, 540, 1160, t > TRUENO - 0.1 ? "THUNDER" : "BOOM", t > TRUENO - 0.1 ? 185 : 270, { color: "#ffe04a", contorno: "#1f1b3d", k: (t > TRUENO - 0.1 ? p.rebota(p.rango(t, TRUENO - 0.1, TRUENO + 0.1)) : p.rebota(p.rango(t, T, T + 0.16))) * (1 + 0.02 * Math.sin(t * 30)), ang: -0.06 + 0.012 * Math.sin(t * 36) }); } estallido(c, 540, 1200, 900, p.rango(t, T, T + 0.25), "#ffe04a"); destello(c, F);
  });
}
