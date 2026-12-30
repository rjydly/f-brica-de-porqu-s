// «You lost. And you've never been so happy to lose.» Teo levanta al pequeño y lo abraza; el helado cae.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, garatge, gelat, sombra, corazones, letrero, TEO } from "../comun.js";
const f = voz.frase(16);
export const empieza = "you@16", PERDUT = f.en("lost"), FELIC = f.en("happy"), PERDRE = f.en("lose");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    garatge(c, t); const b = 18 * Math.abs(Math.sin(t * 5)), j = p.suaviza(p.rango(t, FELIC - 0.6, FELIC)); sombra(c, 420, 2096, 190); sombra(c, 640, 2100, 130); gente(c, PETIT, { x: p.mezcla(760, 640, j), suelo: 2094 - b * j, alto: 760, pose: "quieto", cara: "contento", mira: -0.8, t, manoI: j > 0.3 ? [500, 1790] : undefined }); gente(c, TEO, { x: 390, suelo: 2090 - b * j, alto: 1000, pose: "quieto", cara: j > 0.4 ? "contento" : "triste", mira: 0.7, miraY: 0.3, t, manoD: j > 0.3 ? [600, 1780] : undefined }); if (j > 0.6) corazones(c, 520, 1380, t); const q = p.rango(t, FELIC, FELIC + 0.6); gelat(c, p.mezcla(860, 930, q), p.mezcla(1660, 2060, q * q), 0.9, 0.1 + 2.4 * q); const n = t > FELIC - 0.4; letrero(c, 540, 850, n ? "happy to LOSE" : "you LOST", n ? 122 : 160, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? FELIC - 0.3 : PERDUT - 0.1), ang: -0.03 });
  });
}
