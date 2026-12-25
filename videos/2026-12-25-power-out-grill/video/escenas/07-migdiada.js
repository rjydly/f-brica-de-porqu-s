// «You get a headache. You feel dizzy. You think, it’s the flu. I’ll take a nap.» Lola se toca la cabeza; da vueltas; bosteza y se echa en el sofá.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, bocadillo, gente, letrero, manta, sala, sofa, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "you@7", DOLOR = f.en("headache"), MAREO = f.en("dizzy"), GRIPE = f.en("flu"), SIESTA = f.en("nap");
export function pinta(c, t) {
  const d = t > MAREO - 0.3 ? 1 : 0, s = t > f.en("i'll") - 0.1, w = Math.sin(t * 4), a = t * 5;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [DOLOR, 1.02], [MAREO, 1.06], [GRIPE, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.save(); c.translate(540, 1500); c.rotate(d && !s ? 0.05 * w : 0); c.translate(-540, -1500); sala(c, t, { vela: 540 }); sofa(c, 560, 2020, 2, "#6a78c8", t, 0); if (s) { gente(c, LOL, { x: 560, suelo: 1830, alto: 760, pose: "tumbado", cara: "dormido", t }); e.objeto(c, (c) => e.caja(c, 520, 1700, 400, 170, 60, "#8fb4ff")); } else { const r = gente(c, LOL, { x: 540 + 40 * d * w, suelo: 1990, alto: 980, pose: "cabeza", cara: d ? "ahogo" : "dolor", mira: d ? w : 0, giro: d ? 0.12 * w : 0, t }); manta(c, r); if (d) { c.fillStyle = "#ffd23f"; const [X, Y] = r.cabeza, R = r.radio; for (let i = 0; i < 5; i++) { p.estrella(c, X + Math.cos(a + i * 1.256) * R * 1.25, Y - R * 1.0 + Math.sin(a + i * 1.256) * R * 0.3, 5, 28, 12, a); c.fill(); } } } c.restore(); if (s) bocadillo(c, 520, 880, "just five minutes", 92, p.rebota(p.rango(t, f.en("i'll") - 0.1, SIESTA)), { ang: -0.03, lado: -1 }); else letrero(c, 540, 870, t > GRIPE - 0.2 ? "flu?" : d ? "whoa" : "ouch", 134, { fondo: "#ffd23f", k: p.rebota(p.rango(t, t > GRIPE - 0.2 ? GRIPE - 0.2 : d ? MAREO - 0.3 : DOLOR - 0.2, (t > GRIPE - 0.2 ? GRIPE - 0.2 : d ? MAREO - 0.3 : DOLOR - 0.2) + 0.2)), ang: 0.03 }); void sombra;
  });
}
