// «Bleeding? Press hard. And somebody else makes the call.» Iris, sentada en la arena, con la toalla en la pierna; Bruno aprieta con las dos manos; Lola llama.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, gente, letrero, playa, sombra, tiembla } from "../comun.js";
const f = voz.frase(11);
export const empieza = "bleeding@11", APRIETA = f.en("press"), LLAMA = f.en("call");
export function pinta(c, t) {
  const n = t > f.en("somebody") - 0.2, g = p.latido(t, APRIETA + 0.05, 0.25), u = p.llega(p.rango(t, f.en("somebody") - 0.25, LLAMA - 0.1)), w = Math.sin(t * 6), [dx, dy] = tiembla(t, APRIETA, 0.25, 14);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.1], [APRIETA, 1.15], [f.en("somebody"), 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    playa(c, t, { y: 1400 }); sombra(c, 330, 1996, 210); gente(c, IRIS, { x: 330, suelo: 1990, alto: 800, pose: "sentado", cara: t > APRIETA ? "dolor" : "preocupado", mira: 0.6, miraY: 0.5, giro: 0.02 * w, t }); e.objeto(c, (c) => { c.save(); c.translate(430, 1900); c.rotate(-0.05); e.caja(c, -80, -56 + 12 * g, 170, 112 - 18 * g, 30, "#fff"); c.restore(); }); c.fillStyle = "#ff5c6c"; p.circulo(c, 440, 1896, 26); c.fill(); const X = p.mezcla(720, 660, p.rango(t, f.desde, APRIETA)); sombra(c, X, 1996, 170); gente(c, BRUNO, { x: X, suelo: 1990, alto: 760, pose: "agachado", cara: "enfado", mira: -0.8, giro: -0.06 - 0.06 * g, t, manoI: [510, 1870 + 14 * g], manoD: [530, 1890 + 14 * g] }); if (u > 0) { const x = p.mezcla(1400, 900, u); sombra(c, x, 1866, 130); const r = gente(c, LOLA, { x, suelo: 1860, alto: 700, pose: "quieto", cara: "preocupado", mira: -0.5, giro: 0.03 * w, t, manoI: [x - 105, 1420] }), [a, b] = r.manoI; e.objeto(c, (c) => { c.save(); c.translate(a, b - 10); c.rotate(-0.2); e.caja(c, -28, -76, 56, 130, 14, "#2b2a45"); c.restore(); }); } if (t > APRIETA - 0.15) letrero(c, 480, 930, n ? "she calls" : "PRESS", 130, { fondo: n ? "#8fdcff" : "#ff3b4e", color: n ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, (n ? f.en("somebody") - 0.2 : APRIETA - 0.15), (n ? f.en("somebody") : APRIETA + 0.05))), ang: -0.03 });
  });
}
