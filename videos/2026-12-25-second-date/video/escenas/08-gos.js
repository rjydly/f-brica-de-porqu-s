// «The good one is tiny. She says, I have a dog. And he says, what’s his name?» Un signo de interrogación diminuto; Nora: «I have a dog»; Samir: «His name?»; el perro entra de un salto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, NORA, SAMIR, bar, bocadillo, corazones, duda, estallido, gente, perro, rayos, sombra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "the@8", TINY = f.en("tiny"), PERRO = f.en("dog"), NOMBRE = f.en("name");
export function pinta(c, t) {
  const n = t > f.en("she") - 0.1, w = Math.sin(t * 6), u = p.rango(t, NOMBRE - 0.2, NOMBRE + 0.25);
  p.pantalla(c, { x: 540, y: n ? 1150 : 1250, zoom: p.recorrido([[f.desde, 1], [TINY, 1.2], [f.en("she") - 0.11, 1.26], [f.en("she") - 0.1, 1], [NOMBRE, 1.03], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!n) { rayos(c, t, "#ff9a5f", "#ffa76f", 1300); for (const [q, x, m] of [[BRUNO, 170, 0.8], [IRIS, 910, -0.8]]) { sombra(c, x, 1766, 170); gente(c, q, { x, suelo: 1760, alto: 860, pose: "agachado", cara: "contento", mira: m, miraY: 0.7, giro: 0.12 * Math.sign(m) + 0.03 * w, t }); } sombra(c, 540, 1770, 70); duda(c, 540, 1760, 0.62, t, { salta: 1 }); return; }
    bar(c, t, { a: "#ff9dbf", b: "#ff90b6", s: "#d0608c" }); sombra(c, 220, 1966, 150); sombra(c, 870, 1966, 150); gente(c, NORA, { x: 220, suelo: 1960, alto: 800, pose: u > 0 ? "arriba" : "saluda", cara: u > 0 ? "contento" : "feliz", mira: 0.8, giro: 0.04 * w, t }); gente(c, { ...SAMIR, ropa: "#b9b4a8", franja: "#a39e92" }, { x: 870, suelo: 1960, alto: 820, pose: t > f.en("he") - 0.1 ? "senala" : "quieto", cara: "normal", mira: -0.8, giro: 0.02 * w, t }); if (u > 0) { sombra(c, 545, 1986, 130); perro(c, 545, 1980 - 420 * Math.sin(Math.PI * Math.min(1, u)) - (u >= 1 ? 26 * Math.abs(Math.sin(t * 9)) : 0), 0.95 * Math.min(1, u * 2), t); corazones(c, 545, 1500, t, { n: 6, ancho: 340, alto: 340, tam: 44 }); } const e1 = t > PERRO - 0.35 && t < f.en("he") - 0.05, e2 = t > f.en("what's") - 0.1; if (e1) bocadillo(c, 420, 900, "I have a dog", 86, p.rebota(p.rango(t, PERRO - 0.35, PERRO - 0.1)), { lado: -1 }); if (e2) bocadillo(c, 680, 900, "His name?", 92, p.rebota(p.rango(t, f.en("what's") - 0.1, f.en("what's") + 0.1)), { lado: 1 });
  });
}
