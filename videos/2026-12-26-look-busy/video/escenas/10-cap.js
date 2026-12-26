// «And everything was going perfectly, until the boss noticed.» Todo va sobre ruedas hasta que se abre la puerta: la silueta de la jefa, con los ojos encendidos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, fondo, rayos, entra, TEU, JEFA, papel, sombra, confeti, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", PERFECTE = f.en("perfectly"), CAP = f.en("boss"), VIST = f.en("noticed");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [PERFECTE, 1.05], [CAP - 0.15, 1], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("until") - 0.05; if (!n) { rayos(c, t * 2, "#ffe08a", "#ffd76a", 1500); confeti(c, t); const b = 40 * Math.abs(Math.sin(t * 8)); sombra(c, 540, 2064, 180); const g = gente(c, TEU, { x: 540, suelo: 2060 - b, alto: 1060, pose: "arriba", cara: "contento", giro: 0.06 * w, t }); papel(c, g.manoD[0] + 10, g.manoD[1] - 90, 0.9, 0.2 + 0.1 * w, t, { pizza: 1 }); letrero(c, 540, 850, "perfect plan", 124, { fondo: "#8fe05c", k: entra(t, f.desde + 0.15), ang: 0.03 }); return; }
    const u = p.suaviza(p.rango(t, CAP - 0.25, CAP + 0.1)); fondo(c, "#2a2f55", "#2f3560", 1960, "#1e2244"); c.fillStyle = "#ffe9a8"; p.poligono(c, [[540 - 210 * u, 1000], [540 + 210 * u, 1000], [540 + 210 * u, 1960], [540 - 210 * u, 1960]]); c.fill(); c.fillStyle = "rgba(255,233,168,0.35)"; p.poligono(c, [[540 - 210 * u, 1960], [540 + 210 * u, 1960], [540 + 460 * u, 2700], [540 - 460 * u, 2700]]); c.fill(); if (u > 0.3) { const N = "#1a1c38"; gente(c, { ...JEFA, ropa: N, franja: N, pantalon: N, piel: N, colorPelo: N, zapatos: N }, { x: 540, suelo: 1980, alto: 880, pose: "jarras", cara: "dormido", t }); c.fillStyle = N; p.circulo(c, 540, 1300, 128); c.fill(); ojos(c, 540, 1270, 1.15, t, { boca: null, cejas: 0.7 }); } gente(c, TEU, { x: 190, suelo: 2260, alto: 900, pose: "tiembla", cara: "susto", mira: 0.8, miraY: -0.3, t }); if (t > VIST - 0.2) letrero(c, 540, 850, "uh-oh", 150, { fondo: "#ff4f5c", color: "#fff", k: entra(t, VIST - 0.2), ang: -0.04 });
  });
}
