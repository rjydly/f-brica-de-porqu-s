// «They loved it. You're the boss now.» Ovación: lluvia de rosas y confeti; a Teo le cae una corona.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, rayos, entra, corona, TEU, sombra, confeti, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "they@16", ENCANTA = f.en("loved"), CAP = f.en("boss");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [ENCANTA, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.llega(p.rango(t, CAP - 0.35, CAP)), b = 30 * Math.abs(Math.sin(t * 7)); rayos(c, t * 1.6, "#ffd23f", "#ffc21f", 1500); confeti(c, t); sombra(c, 540, 2044, 190); const g = gente(c, { ...TEU, ...(u > 0.9 ? { ropa: "#3a4468", franja: "#4a5682" } : {}) }, { x: 540, suelo: 2010 - (u > 0 ? 0 : b), alto: 940, pose: u > 0.9 ? "jarras" : "arriba", cara: u > 0.9 ? "listo" : "contento", giro: 0.04 * w, t }); if (u > 0) { c.save(); c.translate(0, -500 * (1 - u)); corona(c, g, t, 1); c.restore(); } for (let i = 0; i < 7; i++) { const q = (t * 0.8 + i / 7) % 1, X = 80 + i * 154; e.objeto(c, (c) => { c.save(); c.translate(X, 1000 + 1100 * q); c.rotate(q * 6 + i); tira(c, [0, 0, 0, 90], 12, "#3fae68"); e.bola(c, 0, -10, 30, "#ff4f5c"); c.restore(); }); } for (let i = 0; i < 6; i++) for (const q of [-1, 1]) e.objeto(c, (c) => { const X = 100 + i * 180, k = 30 + 26 * Math.abs(Math.sin(t * 13 + i)); tira(c, [X + q * 60, 2300, X + q * k, 2060], 44, ["#8fe05c", "#ff9cc0", "#5cc0ff"][i % 3]); e.bola(c, X + q * k, 2036, 34, ["#ffd2b0", "#b97a50", "#7d4b32"][i % 3]); }); letrero(c, 540, 850, t > CAP - 0.3 ? "the BOSS" : "genius!!!", 136, { fondo: "#fff", k: entra(t, t > CAP - 0.3 ? CAP - 0.3 : ENCANTA - 0.2), ang: -0.03 });
  });
}
