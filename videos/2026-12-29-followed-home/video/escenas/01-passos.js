// «Someone is following you. Never go home.» Nora camina de noche; detrás, una silueta bajo la farola; al fondo, su casa, prohibida.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, silueta, SEU, carrer, casaMeva, sombra, letrero, prohibido, NORA } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MAI = f.en("never"), CASA = f.en("home");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [MAI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > MAI - 0.12; carrer(c, t, 200 + t * 230); if (n) { const k = entra(t, MAI - 0.1); casaMeva(c, 880, 1900, 0.9 * k); prohibido(c, 880, 1690, 230, entra(t, CASA - 0.1)); } sombra(c, 150, 2010, 110); silueta(c, 150 + (n ? 0 : 40 * Math.sin(t * 1.4)), 2000 - 10 * Math.abs(Math.sin(t * 5)), 640, SEU); const x = n ? 450 : 640; sombra(c, x, 2046, 170); gente(c, NORA, { x, suelo: 2040, alto: 960, pose: "camina", cara: "susto", mira: n ? 0.8 : 0.6, t, ritmo: 1.2 }); letrero(c, 540, 850, n ? "NEVER GO HOME" : "behind you", n ? 100 : 134, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? MAI - 0.1 : 0.15), ang: -0.03 });
  });
}
