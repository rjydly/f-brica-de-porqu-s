// «He doesn’t notice. He says it finally has some taste.» El abuelo, con sopa en las gafas, prueba una cucharada; se le iluminan los ojos y da un pulgar; el filete flota feliz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, bocadillo, corazones, filete, gente, mesa, resto } from "../comun.js";
import { sopa } from "./12-vuela.js";
const f = voz.frase(13);
export const empieza = "he@13", DICE = f.en("says"), SABOR = f.en("taste");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde + 0.1, DICE - 0.1)), n = t > DICE - 0.05, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1160, zoom: p.recorrido([[f.desde, 1.04], [DICE, 1.1], [f.hasta + 0.4, 1.2]])(t) }, () => {
    resto(c, t); const y = p.mezcla(1700, 1440, u * (n ? 0.4 : 1)), r = gente(c, ABUELO, { x: 540, suelo: 2130, alto: 1160, pose: "quieto", cara: n ? "contento" : u > 0.5 ? "duda" : "normal", mira: n ? 0 : 0.4, giro: 0.05 * w, t, manoD: [740, y] }), [x, Y] = r.cabeza; c.fillStyle = "#ff9d4c"; for (const [a, b, q] of [[-90, -70, 26], [70, -110, 20], [120, 10, 24], [-30, -150, 18]]) { p.ovalo(c, x + a, Y + b + 6 * w, q, q * 1.3); c.fill(); } mesa(c, 540, 1900, 1.35, t, { plato: 0 }); sopa(c, 480, 1840, 1.0, t); filete(c, 470 + 10 * w, 1760 + 8 * Math.sin(t * 4), 0.6, t, { cara: 1, boca: "feliz" }); e.objeto(c, (c) => { const [a, b] = r.manoD; c.save(); c.translate(a, b); c.rotate(-0.5); e.caja(c, -170, -14, 210, 28, 12, "#c5cbdd"); e.pieza(c, (g) => p.ovalo(g, -190, 0, 54, 34), "#c5cbdd"); c.restore(); e.bola(c, a, b, 50, "#ffd2b0"); }); if (t > SABOR - 0.35) bocadillo(c, 640, 860, "Finally!", 120, p.rebota(p.rango(t, SABOR - 0.35, SABOR - 0.15)), { lado: -1, ang: 0.03 }); if (n) corazones(c, 250, 1230, t, { n: 4, ancho: 240, alto: 340 });
  });
}
