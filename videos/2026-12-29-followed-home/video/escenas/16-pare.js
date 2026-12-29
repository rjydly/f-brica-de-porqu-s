// «And tonight you don't walk home. Your dad comes to get you. In his slippers.» El padre llega en zapatillas de conejo y la abraza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PARE, dins, sombra, corazones, letrero, NORA } from "../comun.js";
const f = voz.frase(16);
export const empieza = "and@16", NO = f.en("don't"), PARE2 = f.en("dad"), SABATILLES = f.en("slippers");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PARE2, 1.0], [SABATILLES, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t); const u = p.llega(p.rango(t, PARE2 - 0.5, PARE2 + 0.3)), x = p.mezcla(1240, 735, u), j = t > PARE2 + 0.3; sombra(c, x, 2050, 180); sombra(c, 360, 2050, 170); gente(c, PARE, { x, suelo: 2044 - (u < 1 ? 14 * Math.abs(Math.sin(t * 9)) : 0), alto: 1020, pose: u < 1 ? "corre" : "quieto", cara: j ? "contento" : "susto", mira: -0.9, t, manoI: j ? [535, 1620 + 5 * w] : undefined }); for (const q of [-1, 1]) if (u >= 1) { const X = x + q * 72 - 10; e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, X, 2030, 78, 40), "#ff8fc0"); for (const z of [-1, 1]) e.pieza(c, (g) => p.ovalo(g, X + z * 18, 1974, 13, 38, z * 0.25), "#ff8fc0"); }); c.fillStyle = "#1f1b3d"; p.circulo(c, X - 30, 2022, 7); c.fill(); } gente(c, NORA, { x: 360, suelo: 2044, alto: 960, pose: "quieto", cara: j ? "contento" : "ahogo", mira: 0.9, t, manoD: j ? [545, 1660 + 5 * w] : undefined }); if (j) corazones(c, 540, 1250, t); const s = t > SABATILLES - 0.25 ? 2 : t > PARE2 - 0.3 ? 1 : 0; letrero(c, 540, 850, ["you don't walk", "DAD!", "in his SLIPPERS"][s], [116, 170, 108][s], { fondo: ["#fff", "#8fe05c", "#ffd23f"][s], k: entra(t, [NO - 0.1, PARE2 - 0.2, SABATILLES - 0.15][s]), ang: s % 2 ? 0.03 : -0.03 });
  });
}
