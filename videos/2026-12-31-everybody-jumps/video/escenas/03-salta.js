// «Three. Two. One. Jump.» Tres, dos, uno: todos en el aire.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, gentada, camp, sombra, rayas, letrero, TEO, IRIS, BRUNO } from "../comun.js";
const f = voz.frase(3);
export const empieza = "three@3", TRES = f.en("Three"), DOS = f.en("Two"), UN = f.en("One"), SALT = f.en("Jump");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SALT, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > SALT - 0.1, u = n ? Math.sin(Math.min(3.14, Math.max(0, t - SALT + 0.1) * 3.4)) : -0.08 * p.latido(t, t < DOS - 0.1 ? TRES : t < UN - 0.1 ? DOS : UN, 0.3); camp(c, t); gentada(c, t, { salt: 1.6 * u, y1: 1830 }); if (n) rayas(c, t, { y0: 1100, y1: 2050, n: 10, dir: 1, color: "rgba(255,255,255,0.35)" }); [[BRUNO, 170, 760], [IRIS, 540, 800], [TEO, 910, 760]].forEach(([Q, x, H], i) => { sombra(c, x, 2130, 140); gente(c, Q, { x, suelo: 2124 - 230 * Math.max(0, u), alto: H * (1 + 0.6 * Math.min(0, u)), pose: n ? "salta" : "quieto", cara: n ? "grito" : "listo", t: t + i }); }); const s = n ? "JUMP!" : t > UN - 0.1 ? "1" : t > DOS - 0.1 ? "2" : "3"; letrero(c, 540, 850, s, n ? 190 : 230, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? SALT - 0.08 : t > UN - 0.1 ? UN - 0.08 : t > DOS - 0.1 ? DOS - 0.08 : TRES - 0.02), ang: -0.04 });
  });
}
