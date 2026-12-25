// «Send this to the friend who’d go back for the flamingo.» En lo alto del monte, Bruno alarga los brazos hacia el flamenco, chiquitín en la playa; Lola lo agarra del jersey.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, LOLA, bocadillo, corazones, flamenco, gente, playa, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", VOLVER = f.en("back"), FLAM = f.en("flamingo");
export function pinta(c, t) {
  const w = Math.sin(t * 6), g = p.rango(t, VOLVER - 0.2, VOLVER), q = 26 * Math.sin(t * 8) * g;
  p.pantalla(c, { x: 540, y: 1170, zoom: p.recorrido([[f.desde, 1.1], [VOLVER, 1], [f.hasta + 0.6, 1.08]])(t) }, () => {
    playa(c, t, { fuga: 0.6 }); flamenco(c, 930, 1590, 0.62, t, { boca: "mal", mira: -0.8, cejas: -0.9, llora: 1 }); e.objeto(c, (c) => e.pieza(c, (h) => { h.beginPath(); h.moveTo(-500, 1700); h.quadraticCurveTo(300, 1640, 640, 1800); h.quadraticCurveTo(760, 2000, 780, 2700); h.lineTo(-500, 2700); h.closePath(); }, "#6fbf5a")); gente(c, LOLA, { x: 170, suelo: 1960, alto: 860, pose: g > 0 ? "empuja" : "quieto", cara: g > 0 ? "dolor" : "duda", mira: 1, giro: -0.14 * g, t }); gente(c, BRUNO, { x: 400 + q, suelo: 1980, alto: 900, pose: g > 0 ? "empuja" : "quieto", cara: g > 0 ? "grito" : "triste", mira: 1, giro: 0.16 * g + 0.03 * w, t }); if (t > FLAM - 0.15) bocadillo(c, 430, 850, "KEVIN!", 160, p.rebota(p.rango(t, FLAM - 0.15, FLAM + 0.03)), { lado: 1, ang: -0.04 + 0.02 * Math.sin(t * 24) });
  });
}
