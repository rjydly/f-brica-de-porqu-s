// «It’s not you. Well. It’s a little bit you. But mostly, it’s the mirror.» Iris se señala; se encoge; el foco cae sobre el espejo, que silba y mira para otro lado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, bano, bocadillo, espejo, gente, sombra, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it's@2", POCO = f.en("little"), CULPA = f.en("mirror");
export function pinta(c, t) {
  const n = t > CULPA - 0.5, u = p.suaviza(p.rango(t, CULPA - 0.5, CULPA)), w = Math.sin(t * 6), P = t > POCO - 0.3;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [POCO, 1.05], [CULPA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    bano(c, t); espejo(c, 750, 1300, 1.1, t, { ang: n ? 0.03 * Math.sin(t * 5) : 0, cara: n ? { boca: "o", mira: 0.95, miraY: -0.5, cejas: -0.5 } : { boca: "feliz", mira: -0.8, cierra: !P && t < f.desde + 0.5 } }); sombra(c, 260, 2016, 170); gente(c, IRIS, { x: 260, suelo: 2010, alto: 1000, pose: n ? "senala" : P ? "piensa" : "arriba", cara: n ? "enfado" : P ? "duda" : "contento", mira: n ? 1 : 0.3, giro: 0.04 * w, t }); if (u > 0) { c.save(); c.globalAlpha = 0.5 * u; c.fillStyle = "#1c1240"; c.beginPath(); c.rect(-900, -900, 2900, 3700); c.moveTo(1110, 1300); c.ellipse(740, 1300, 370, 560, 0, 0, Math.PI * 2, true); c.fill("evenodd"); c.restore(); } if (n) for (let i = 0; i < 2; i++) { const q = (t * 0.8 + i / 2) % 1; texto(c, 880 + 90 * q, 1330 - 330 * q, "♪", 120, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q), ang: 0.2 * Math.sin(t * 6 + i) }); }
  });
}
