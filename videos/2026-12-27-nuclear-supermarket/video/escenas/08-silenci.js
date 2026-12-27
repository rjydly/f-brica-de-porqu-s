// «Boom. Then silence. Now everybody wants to go home. Don't.» Todo tiembla; después, silencio y una lata que rueda; la gente mira la salida.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, LOL, botiga, llaunaRoda, sombra, letrero, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(8);
export const empieza = "boom@8", SILENCI = f.en("silence"), CASA = f.en("home"), NO = f.en("don't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.05], [SILENCI, 1.0], [CASA, 1.04], [FIN + 0.4, 1.0]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const s = Math.max(0, 1 - p.rango(t, f.desde, SILENCI - 0.1)), n = t > f.en("now") - 0.05; c.save(); c.translate(26 * s * Math.sin(t * 47), 20 * s * Math.cos(t * 41)); botiga(c); if (!n) { sombra(c, 700, 1956, 210); gente(c, LOL, { x: 700, suelo: 1950, alto: 960, pose: "cubierto", cara: t > SILENCI - 0.2 ? "duda" : "dolor", mira: t > SILENCI - 0.2 ? -0.8 : 0, t }); for (let i = 0; i < 7; i++) { const u = p.rango(t, f.desde + i * 0.04, f.desde + 0.6 + i * 0.05), x = 80 + i * 155; if (u < 1 || i !== 3) { c.save(); c.translate(x, p.mezcla(1000 + (i % 3) * 200, 2010, u * u)); c.rotate(u * (i % 2 ? 5 : -4.7)); e.objeto(c, (c) => e.caja(c, -50, -70, 100, 140, 18, ["#ff7a3d", "#4cc9f0", "#ffc93c", "#a895ff"][i % 4])); c.restore(); } } const R = p.rango(t, SILENCI - 0.2, f.en("now")), X = p.mezcla(-140, 330, p.llega(R)); if (R > 0) llaunaRoda(c, X, 1920, t, R); } else { [[SAMIR, 190, 0], [LOL, 540, 1], [IRIS, 880, 2]].forEach(([q, x, d]) => { sombra(c, x, 1996, 150); gente(c, q, { x, suelo: 1990 - 10 * Math.abs(Math.sin(t * 5 + d)), alto: 860, pose: "quieto", cara: t > NO - 0.05 ? "triste" : "contento", mira: 0.9, t: t + d, manoD: t > NO - 0.05 ? undefined : [x + 190, 1400 + 12 * w] }); }); } c.restore(); if (!n) { if (t < SILENCI - 0.25) letrero(c, 540, 850, "BOOM", 190, { fondo: "#ff5c2e", color: "#fff", k: entra(t, f.desde - 0.05), ang: 0.05 * Math.sin(t * 40) }); else letrero(c, 540, 860, "...", 150, { k: entra(t, SILENCI - 0.2) }); } else letrero(c, 540, 850, t > NO - 0.08 ? "DON'T." : "home time?", t > NO - 0.08 ? 180 : 126, { fondo: t > NO - 0.08 ? "#ff3b4e" : "#fff", color: t > NO - 0.08 ? "#fff" : undefined, k: entra(t, t > NO - 0.08 ? NO - 0.06 : CASA - 0.25), ang: -0.03 });
  });
}
