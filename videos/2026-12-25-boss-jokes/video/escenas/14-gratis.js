// «Send this to the friend who laughs at your terrible jokes for free.» Lola, por el suelo de risa; la taza atracada, con el ojo morado, saluda orgullosa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, confeti, gente, jajas, letrero, oficina, sombra, taza } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", RIE = f.en("laughs"), GRATIS = f.en("free");
export function pinta(c, t) {
  const w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [RIE, 1.05], [GRATIS, 1.02], [f.hasta + 0.6, 1.12]])(t) }, () => {
    oficina(c, t, { a: "#ffe08a", b: "#ffd76a", s: "#e8a04c" }); sombra(c, 780, 1890, 220); taza(c, 780, 1880 - 14 * Math.abs(Math.sin(t * 5)), 1.25, t, { arriba: 1, tirita: 1, boca: "risa", mira: -0.6, miraY: 0.4 }); sombra(c, 330, 2010, 250); gente(c, LOLA, { x: 330, suelo: 2000 - 20 * Math.abs(w), alto: 880, pose: "sentado", cara: "contento", giro: 0.16 * w, t, manoI: [250, 1810], manoD: [410, 1810] }); jajas(c, 400, 1280, t, { n: 6, ancho: 760, alto: 330, tam: 92 }); confeti(c, 540, 1300, t, GRATIS, { n: 26, fuerza: 700 }); if (t > GRATIS - 0.2) letrero(c, 540, 860, "for free", 130, { fondo: "#8fe05c", k: p.rebota(p.rango(t, GRATIS - 0.2, GRATIS)), ang: -0.03 });
  });
}
