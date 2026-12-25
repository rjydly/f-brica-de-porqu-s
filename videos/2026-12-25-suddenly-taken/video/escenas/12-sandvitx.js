// «And men? They didn’t care. A girlfriend or a sandwich, same answer.» Bruno ante dos fotos, se encoge de hombros; al lado de una aparece Samir y al lado de la otra un bocadillo; él solo mira el bocadillo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, bocadillo, corazones, fondo, gente, letrero, retrato, sandwich, sombra, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", IGUAL = f.en("care"), SAND = f.en("sandwich"), RESP = f.en("answer");
export function pinta(c, t) {
  const w = Math.sin(t * 6), a = p.rebota(p.rango(t, f.en("girlfriend") - 0.4, f.en("girlfriend") - 0.1)), s = p.rebota(p.rango(t, SAND - 0.3, SAND));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [IGUAL, 1.05], [SAND, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#bfe8c9", "#b2dfbd", 1950, "#7cb88a"); sombra(c, 540, 2156, 200); gente(c, BRUNO, { x: 540, suelo: 2110, alto: 930, pose: s > 0.3 ? "arriba" : t > IGUAL - 0.2 ? "jarras" : "quieto", cara: s > 0.3 ? "feliz" : t > IGUAL - 0.2 ? "normal" : "duda", mira: s > 0.3 ? 0.9 : 0.8 * Math.sin(t * 3), miraY: -0.4, giro: 0.05 * w, t }); if (a > 0.02) { retrato(c, 230, 990, 0.8 * a, IRIS, t, { cara: "contento", ang: -0.04 + 0.02 * w, marco: "#ff5c8a", fondo: "#ffd84d" }); } if (s > 0.02) { sandwich(c, 820, 1030 + 14 * w, 0.95 * s, t, { boca: "feliz" }); corazones(c, 820, 900, t, { n: 6, ancho: 380, alto: 260, tam: 36 }); } if (t > RESP - 0.35) bocadillo(c, 880, 1580, "Nice.", 100, p.rebota(p.rango(t, RESP - 0.35, RESP - 0.15)), { lado: -1 });
  });
}
