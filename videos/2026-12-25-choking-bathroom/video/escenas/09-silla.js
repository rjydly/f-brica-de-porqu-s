// «Then find a chair. Lean over the back of it, and push your belly into it. Hard.» La silla se remanga y se pone delante; Samir se dobla sobre el respaldo y empuja; ¡paf!
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, estallido, flecha, fondo, gente, silla, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(9);
export const empieza = "then@9", SILLA = f.en("chair"), DOBLA = f.en("lean"), EMPUJA = f.en("push"), FUERTE = f.en("hard");
export function pinta(c, t) {
  const n = t > DOBLA - 0.15, u = p.suaviza(p.rango(t, DOBLA - 0.15, DOBLA + 0.3)), h = Math.max(p.latido(t, EMPUJA + 0.12, 0.35), p.latido(t, EMPUJA + 0.62, 0.35), 1.3 * p.latido(t, FUERTE + 0.1, 0.4)), w = Math.sin(t * 6), [a, b] = tiembla(t, FUERTE + 0.05, 0.4, 26);
  p.pantalla(c, { x: 540 + a, y: 1170 + b, zoom: p.recorrido([[f.desde, 1.1], [SILLA, 1.04], [DOBLA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#3f4c8c", "#3a4684", 1830, "#2a3160"); if (!n) { silla(c, p.mezcla(980, 540, p.suaviza(p.rango(t, f.desde - 0.2, SILLA))), 2010 - 40 * Math.abs(Math.sin(t * 9)), 1.35, t, { boca: "risa", cejas: 0.7 }); return; } sombra(c, 520, 2036, 330); const x = p.mezcla(160, 370, u) + 40 * h; gente(c, SAMIR, { x, suelo: 2030, alto: 1060, pose: "empuja", cara: h > 0.4 ? "dolor" : "ahogo", mira: 1, giro: 0.3 * u + 0.14 * h, t, tinte: ["#c04aa0", 0.35], manoI: [x + 210, 1590], manoD: [x + 330, 1590] }); silla(c, 650 + 14 * h, 2024, 0.68, t, { brazos: 0, boca: h > 0.4 ? "o" : "raya", mira: -0.9, cejas: 0.8, ang: 0.05 * h }); e.objeto(c, (c) => { e.bola(c, 580 + 14 * h, 1572, 42, "#eeb083"); e.bola(c, 710 + 14 * h, 1572, 42, "#eeb083"); }); estallido(c, 520, 1640, 220, h > 0.5 ? 0.4 : 0, "#ffe04a"); if (t > EMPUJA - 0.2 && t < FUERTE - 0.1) flecha(c, 90, 1620, 230, 0, "#ffe04a", { ancho: 48, k: p.rebota(p.rango(t, EMPUJA - 0.2, EMPUJA)) }); if (t > FUERTE - 0.05) texto(c, 560, 850, "HARD!", 210, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, FUERTE - 0.05, FUERTE + 0.12)), ang: -0.06 });
  });
}
