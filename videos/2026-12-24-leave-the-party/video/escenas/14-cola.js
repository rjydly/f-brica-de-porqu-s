// «Now you have to say goodbye to all of them. One by one. With hugs.» Una cola kilométrica con el turno en la pared; Samir abraza a uno tras otro, en cadena: el número sube.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, TODOS, corazones, estallido, fiesta, gente, gorro, sombra, texto } from "../comun.js";
const f = voz.frase(14);
export const empieza = "now@14", TODO = f.en("all"), UNO = f.en("one"), ABRAZOS = f.en("hugs");
export function pinta(c, t) {
  const T0 = f.desde + 0.25, D = 0.62, q = Math.max(0, (t - T0) / D), n = Math.floor(q), u = q - n, av = p.suaviza(p.rango(u, 0.55, 1)), ap = Math.sin(Math.PI * p.rango(u, 0, 0.6));
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1.08], [TODO, 1], [UNO, 1.04], [f.hasta + 0.4, 1.14]])(t) }, () => {
    fiesta(c, t, { luces: 0 }); e.objeto(c, (c) => { e.caja(c, 380, 640, 320, 190, 24, "#1f1b3d"); }); texto(c, 540, 742, String(1 + n).padStart(2, "0"), 160, { color: "#ff5c6c", k: 1 + 0.2 * p.latido(t, T0 + n * D, 0.16) }); for (let i = 7; i >= 0; i--) { const j = i - av, x = 500 + j * 150, y = 1900 - j * 34, q = TODOS[(i + n) % 5], s = Math.max(0.5, 1 - 0.055 * j), abr = i === 0; if (i > 0 || u < 0.62) { sombra(c, x, y + 6, 140 * s); const r = gente(c, q, { x, suelo: y - 14 * Math.abs(Math.sin(t * 7 + i)), alto: 850 * s, pose: i === 1 ? "arriba" : "quieto", cara: "contento", mira: -1, giro: abr ? -0.1 * ap : 0.05 * Math.sin(t * 6 + i), t: t + i, ...(abr ? { manoI: [330, 1590], manoD: [400, 1660] } : {}) }); if ((i + n) % 2 === 0) gorro(c, r, "#4cc9f0"); } else if (i === 0) { const v = p.rango(u, 0.62, 1), r = gente(c, q, { x: 500 - 700 * v, suelo: 1960, alto: 850, pose: "corre", cara: "contento", mira: -1, t }); } } sombra(c, 260, 1916, 160); gente(c, SAMIR, { x: 260 + 30 * ap, suelo: 1910, alto: 900, pose: "quieto", cara: ap > 0.4 ? "dolor" : "ahogo", mira: 1, giro: 0.09 * ap, t, manoD: ap > 0.2 ? [440, 1540] : [420, 1480] }); if (t > ABRAZOS) corazones(c, 380, 1230, t, { n: 5, ancho: 380, alto: 380, desde: ABRAZOS });
  });
}
