// «Just don’t say no every time. Because then they stop asking.» Los NO se apilan delante de la puerta; la invitación, con maleta, da media vuelta y se va.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PIJ, fondo, gente, letrero, no, sobre, sombra } from "../comun.js";
const f = voz.frase(11);
export const empieza = "just@11", SIEMPRE = f.en("every"), PARAN = f.en("stop");
export function pinta(c, t) {
  const g = t > f.en("because") - 0.1, u = p.rango(t, PARAN - 0.2, f.hasta + 0.4), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [SIEMPRE, 1], [PARAN, 1.03], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#bcd8ff", "#afcffb", 1880, "#7a9ad0"); e.objeto(c, (c) => { e.caja(c, 40, 1080, 420, 830, 20, "#fff"); e.caja(c, 70, 1110, 360, 800, 12, "#5a4a94"); }); gente(c, PIJ, { x: 250, suelo: 1960, alto: 780, pose: g ? "boca" : "jarras", cara: g ? "preocupado" : "listo", mira: 0.8, giro: 0.03 * w, t }); sombra(c, p.mezcla(790, 1400, u), 1996, 170); sobre(c, p.mezcla(790, 1400, u), 1920 - 26 * Math.abs(Math.sin(t * 7)) * (u > 0 ? 1 : 0.2), 0.85, t, { boca: g ? "mal" : "feliz", cejas: g ? -0.8 : 0, mira: u > 0 ? 0.8 : -0.8, maleta: g ? 1 : 0 }); for (let i = 0; i < 5; i++) { const T = f.en("say") - 0.1 + i * (SIEMPRE + 0.4 - f.en("say")) / 5, k = t > T ? p.rebota(p.rango(t, T, T + 0.16)) : 0; if (k > 0.02) no(c, 100 + i * 118, 2060 - (i % 2) * 36, 0.46 * k, t + i, { boca: "risa", ang: (i % 2 ? 1 : -1) * 0.08 }); } letrero(c, 540, 870, g ? "okay... bye" : "no no no no", 114, { fondo: g ? "#fff" : "#ff5c5c", color: g ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, g ? PARAN - 0.2 : f.en("say"), (g ? PARAN - 0.2 : f.en("say")) + 0.2)) * (g && t < PARAN - 0.2 ? 0 : 1), ang: -0.03 });
  });
}
