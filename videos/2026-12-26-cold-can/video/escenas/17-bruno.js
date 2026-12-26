// «Send this to the friend who says, I'll bring the drinks. And brings them warm.» Bruno llega orgulloso con una caja de latas que echan humo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, bocadillo, entra, llauna, vapor, sombra, letrero, BRUNO } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", AMIC = f.en("friend"), PORTO = f.en("bring"), CALENTES = f.en("warm");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [PORTO, 1.04], [CALENTES, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > CALENTES - 0.2, u = p.llega(p.rango(t, f.desde - 0.05, f.desde + 0.4)), X = p.mezcla(-200, 540, u); fondo(c, n ? "#ffb27a" : "#bfe6ff", n ? "#ffa566" : "#b0dcfa", 1960, n ? "#c9704a" : "#7fa8d8"); sombra(c, X, 2064, 210); gente(c, { ...BRUNO, ropa: "#8fe05c", franja: "#fff" }, { x: X, suelo: 2060 - 16 * Math.abs(Math.sin(t * 7)), alto: 1080, pose: "quieto", cara: n ? "listo" : "contento", mira: 0.3 * w, giro: 0.04 * w, t, manoI: [X - 200, 1730], manoD: [X + 200, 1730] }); for (let i = 0; i < 4; i++) { llauna(c, X - 210 + i * 140, 1750 + 6 * Math.sin(t * 8 + i), 0.52, t + i, { frio: 0, boca: n ? "mal" : "o", cejas: -0.7, mira: 0.6 * Math.sin(t * 2 + i) }); vapor(c, X - 210 + i * 140, 1490, t + i * 0.4, n ? 1 : 0.6, n ? "255,90,60" : "255,160,110"); } e.objeto(c, (c) => { e.caja(c, X - 300, 1690, 600, 210, 24, "#c98a4c"); e.caja(c, X - 90, 1750, 180, 56, 26, "#8a5a3a"); for (const q of [-1, 1]) e.bola(c, X + q * 300, 1780, 46, "#ffd2b0"); }); if (n) letrero(c, 540, 895, "extra WARM", 130, { fondo: "#ff4f5c", color: "#fff", k: entra(t, CALENTES - 0.2), ang: -0.03 }); else bocadillo(c, 540, 870, "I'll bring the drinks!", 84, entra(t, PORTO - 0.25), { ang: -0.02 });
  });
}
