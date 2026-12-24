// «Bees are chasing you. Never jump in the water.» Bruno corre con la nube detrás hacia la piscina y salta en bomba; en el aire, el prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, agua, campo, gente, nube, polvo, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, NUNCA = f.en("never"), SALTA = f.en("jump");
export function pinta(c, t) {
  const u = p.rango(t, 0, NUNCA), s = p.rango(t, NUNCA, f.hasta + 0.2), w = Math.sin(t * 9), x = p.mezcla(p.mezcla(360, 500, u), 900, s), y = 1690 - 190 * Math.sin(Math.PI * 0.72 * s), dx = -Math.min(t, NUNCA) * 900;
  p.pantalla(c, { x: p.mezcla(540, 720, s), y: 1110, zoom: p.recorrido([[0, 1.12], [NUNCA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    campo(c, t, { dx }); c.save(); c.translate(p.mezcla(1700, 0, p.suaviza(p.rango(t, NUNCA - 0.6, NUNCA + 0.2))), 0); e.objeto(c, (c) => e.caja(c, 760, 1700, 1500, 60, 20, "#ffffff")); c.save(); c.beginPath(); c.rect(790, 1660, 1500, 1500); c.clip(); agua(c, 1760, t); c.restore(); c.restore(); if (s < 0.05) { sombra(c, x, 1706, 160); polvo(c, x - 100, 1700, 190, (t * 2.7) % 1, { dir: -1 }); } gente(c, BRUNO, { x, suelo: y, alto: 860, pose: s > 0 ? "cae" : "corre", ritmo: 1.5, cara: "grito", mira: 1, giro: s > 0 ? 0.25 * s : 0.05 * w, t }); nube(c, x - 330 + 40 * w, 1180 - 90 * s, t, { n: 17, rx: 210, ry: 260, s: 0.5 }); prohibido(c, 1010, 1730, 170, t > SALTA ? p.rebota(p.rango(t, SALTA, SALTA + 0.16)) : 0);
  });
}
