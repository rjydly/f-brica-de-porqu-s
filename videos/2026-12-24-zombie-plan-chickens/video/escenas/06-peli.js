// «Phase three. Dominate. That’s the movie part.» Lola camina hacia la cámara con gafas de sol, a cámara lenta; detrás explota todo... en confeti.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, calle, confeti, fase, sombra, zombi, tiembla } from "../comun.js";
const f = voz.frase(6);
export const empieza = "phase@6", DOMINA = f.en("dominate"), PELI = f.en("movie");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, f.desde - 0.05, f.desde + 0.18)), u = p.rango(t, DOMINA, DOMINA + 0.5), S = p.recorrido([[f.desde, 640], [PELI, 900], [f.hasta + 0.5, 1040]])(t), [a, b] = tiembla(t, DOMINA, 0.8, 22), w = Math.sin(t * 5), q = p.suaviza(p.rango(t, PELI - 0.2, PELI + 0.15));
  p.pantalla(c, { x: 540 + a, y: 1060 + b, zoom: 1.04 }, () => {
    calle(c, t, { noche: 1 }); if (u > 0) { for (const [d, x, R, C] of [[0, 540, 640, "#ff7a3d"], [0.12, 300, 420, "#ffb03c"], [0.2, 800, 440, "#ffb03c"], [0.28, 540, 420, "#ffe27a"]]) { const v = p.llega(p.rango(t, DOMINA + d, DOMINA + d + 0.45)), r = R * v * (1 + 0.04 * Math.sin(t * 13 + d * 40)); if (v <= 0) continue; e.pieza(c, (g) => p.estrella(g, x, 1300 - 60 * v, 14, r, r * 0.74, t * 0.6 + d * 9), C); } [0, 1, 2].forEach((i) => { const v = p.rango(t, DOMINA + i * 0.1, DOMINA + 1.5 + i * 0.1); if (v >= 1) return; c.save(); c.translate(540 + (i - 1) * (250 + 420 * v), 1240 - 760 * v + 900 * v * v); c.rotate((i - 1 || 0.6) * 5 * v); zombi(c, i, { x: 0, suelo: 230, alto: 460, t, dir: 1, cara: "susto", anda: 0 }); c.restore(); }); } confeti(c, 540, 1300, t, DOMINA); confeti(c, 540, 1300, t, DOMINA + 0.7); if (q < 1) { c.save(); c.globalAlpha = 1 - q; fase(c, 3, "DOMINATE", k, t, 700); c.restore(); }
    sombra(c, 540, 1906, S * 0.2); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540 + 14 * w, suelo: 1900 - 26 * Math.abs(w), alto: S, quien: LOLA, pose: "camina", ritmo: 0.55, cara: "listo", mira: 0, giro: 0.04 * w, t }), [X, Y] = r.cabeza, R = r.radio; c.fillStyle = "#1f1b3d"; c.fillRect(X - R, Y - R * 0.12, R * 2, R * 0.12); for (const m of [-1, 1]) { e.caja(c, X + m * R * 0.42 - R * 0.35, Y - R * 0.2, R * 0.7, R * 0.46, R * 0.14, "#1f1b3d"); c.fillStyle = "rgba(255,255,255,0.8)"; const z = ((t * 0.9) % 1) * R * 0.5; c.fillRect(X + m * R * 0.42 - R * 0.3 + z, Y - R * 0.13, R * 0.08, R * 0.3); } });
    if (q > 0) { c.fillStyle = "#0b0d1f"; c.fillRect(-200, -100, 1500, 400 * q); c.fillRect(-200, 2060 - 260 * q, 1500, 500); }
  });
}
