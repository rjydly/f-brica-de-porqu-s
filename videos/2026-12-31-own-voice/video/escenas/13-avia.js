// «Your grandma has forty of your voice notes saved. She plays them twice.» La abuela en el sofá con el móvil en la oreja: suena dos veces.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, AVIA, nota, telefon, sofa, texto, corazones, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "your@13", AVIA2 = f.en("grandma"), QUARANTA = f.en("forty"), DOS = f.en("twice");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DOS, 1.08], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd9a8", "#ffd09a", 2060, "#c98a5a"); sofa(c, 2060); const n = t > DOS - 0.5; if (t > QUARANTA - 0.3 && !n) for (let i = 0; i < 4; i++) { const k = entra(t, QUARANTA - 0.3 + i * 0.1); nota(c, 740 + (i % 2) * 40, 1110 + i * 165, 0.72 * k, t + i, { col: ["#8fe05c", "#8fd0ff", "#ffd23f", "#ff9ec2"][i], ang: 0.03 * Math.sin(t * 3 + i) }); } const X = n ? 480 : 290; const g = 0.05 * Math.sin(t * 2.6); const h = gente(c, AVIA, { x: X, suelo: 2290, alto: 980, pose: "quieto", cara: n ? "feliz" : "contento", mira: n ? 0 : 0.5, giro: g, t, manoI: [X - 190, 1690] }); telefon(c, X - 205, 1650, 1.0, -0.12 + g); if (n) { corazones(c, X + 60, 1290, t, { n: 6, ancho: 520, alto: 260 }); const u = ((t - DOS + 0.5) * 0.8) % 1; nota(c, 730, 1900, 0.88, t, { u }); const k = entra(t, DOS - 0.05); e.objeto(c, (c) => e.bola(c, 935, 1770, 92 * k, "#ff3b4e")); texto(c, 935, 1776, "x2", 110 * k, { color: "#fff" }); } letrero(c, 540, 850, n ? "she plays them TWICE" : t > QUARANTA - 0.3 ? "40 voice notes" : "your GRANDMA", n ? 84 : t > QUARANTA - 0.3 ? 122 : 116, { fondo: n ? "#ff9ec2" : "#ffd23f", k: entra(t, n ? DOS - 0.45 : t > QUARANTA - 0.3 ? QUARANTA - 0.25 : AVIA2 - 0.15), ang: -0.03 });
  });
}
