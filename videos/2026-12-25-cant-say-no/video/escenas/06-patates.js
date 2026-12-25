// «And the other one? A little sad. For a second. Then she ate the chips.» Iris, normal, en su sofá: puchero de un segundo con cronómetro, encogida de hombros y patatas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRI, gente, letrero, patatas, sala, sofa } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", TRISTE = f.en("sad"), SEGUNDO = f.en("second"), PATATAS = f.en("chips");
export function pinta(c, t) {
  const g = t > f.en("then") - 0.1, s = t > TRISTE - 0.25 && !g, m = Math.sin(t * 13), k = p.rebota(p.rango(t, f.en("then") - 0.1, f.en("then") + 0.15));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [TRISTE, 1.02], [SEGUNDO, 1.05], [f.en("then"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    sala(c, t, { a: "#ffe0c2", b: "#ffd8b4", s: "#d99a6a" }); sofa(c, 540, 2000, 1.2, "#5cc0a8"); const r = gente(c, IRI, { x: 540, suelo: 1980, alto: 1000, pose: "quieto", cara: g ? (m > 0 ? "feliz" : "contento") : s ? "triste" : "normal", mira: g ? 0.2 : 0, miraY: s ? 0.5 : 0, giro: g ? 0.04 * m : s ? -0.06 : 0, t, ...(g ? { manoI: [430, 1690], manoD: [m > 0 ? 610 : 560, m > 0 ? 1480 : 1640] } : {}) }); if (g) { patatas(c, 430, 1800, 0.95 * k); if (m > 0) e.objeto(c, (c) => e.pieza(c, (h) => p.ovalo(h, r.manoD[0] - 10, r.manoD[1] - 30, 40, 28, 0.4), "#ffd98a")); c.fillStyle = "#ffc95c"; for (let i = 0; i < 9; i++) { const q = (t * 1.7 + i / 9) % 1; p.circulo(c, 540 + (i - 4) * 40 * q, 1500 + 330 * q * q, 8); c.fill(); } } if (s) { c.fillStyle = "#4cb4ff"; const q = p.rango(t, TRISTE, SEGUNDO + 0.4); p.ovalo(c, r.cabeza[0] + r.radio * 0.5, r.cabeza[1] + r.radio * (0.35 + 0.6 * q), 15, 24); c.fill(); } if (t > TRISTE - 0.2) letrero(c, 540, 870, g ? "crunch" : t > SEGUNDO - 0.3 ? "1 second" : "aww", 130, { fondo: g ? "#ffd23f" : "#8fd0ff", k: p.rebota(p.rango(t, g ? PATATAS - 0.3 : t > SEGUNDO - 0.3 ? SEGUNDO - 0.3 : TRISTE - 0.2, (g ? PATATAS - 0.3 : t > SEGUNDO - 0.3 ? SEGUNDO - 0.3 : TRISTE - 0.2) + 0.2)) * (g && t < PATATAS - 0.3 ? 0 : 1), ang: -0.03 });
  });
}
