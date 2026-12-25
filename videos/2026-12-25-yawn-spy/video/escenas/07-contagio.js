// «Because yawns are contagious. See one, and about half of us catch it.» Los bostezos, bocas con patas, saltan de cabeza en cabeza por una cuadrícula de diez caras: caen cinco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, IRIS, LOLA, NORA, PELOS, SAMIR, TEO, bosteza, bostezo, gente, letrero, rayos } from "../comun.js";
const f = voz.frase(7);
export const empieza = "because@7", CONTAGIA = f.en("contagious"), MITAD = f.en("half"), PILLA = f.en("catch");
export function pinta(c, t) {
  const G = [NORA, SAMIR, IRIS, TEO, LOLA, ABUELO, BRUNO, PELOS], cae = [0, 3, 5, 6], w = Math.sin(t * 6), T = (i) => p.mezcla(CONTAGIA, PILLA, i / 3), P = (i) => [180 + (i % 4) * 240, 1330 + Math.floor(i / 4) * 560];
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [CONTAGIA, 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    rayos(c, t, "#3fa7a0", "#4ab5ad", 1300); G.forEach((q, i) => { const [x, y] = P(i), j = cae.indexOf(i), u = j < 0 ? 0 : p.suaviza(p.rango(t, T(j), T(j) + 0.3)); const r = gente(c, q, { x, suelo: y + 330, alto: 560, pose: u > 0.4 ? "arriba" : "quieto", cara: u > 0.2 ? "dormido" : t > CONTAGIA ? "duda" : "normal", mira: 0.8 * Math.sin(t * 3 + i), giro: 0.05 * Math.sin(t * 5 + i), t: t + i }); bosteza(c, r, u); }); for (let j = 0; j < 4; j++) { const a = j ? P(cae[j - 1]) : [-260, 1200], b = P(cae[j]), t0 = j ? T(j - 1) + 0.12 : CONTAGIA - 0.55, u = p.rango(t, t0, T(j) + 0.02); if (u > 0 && u < 1) bostezo(c, p.mezcla(a[0], b[0], u), p.mezcla(a[1], b[1], u) - 120 - 240 * Math.sin(Math.PI * u), 0.85, t, { ang: 0.4 * w }); } if (t > MITAD - 0.1) letrero(c, 540, 860, "ABOUT HALF", 130, { fondo: "#1f1b3d", color: "#ffe04a", k: p.rebota(p.rango(t, MITAD - 0.1, MITAD + 0.1)), ang: -0.03 + 0.01 * w });
  });
}
