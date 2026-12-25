// «Step one. Put your alarm far from the bed. So you have to get up.» Teo lleva el despertador de puntillas hasta la cocina; el despertador, encantado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PJ, alarma, gente, letrero, nevera, nit, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "step@2", ALARMA = f.en("alarm"), LEJOS = f.en("far"), ARRIBA = f.en("get");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.en("put") - 0.1, LEJOS + 0.4)), X = p.mezcla(170, 420, u), g = u >= 1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [ALARMA, 1], [LEJOS, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    nit(c, t, { luna: 0, a: "#4a5298", b: "#525ba4" }); c.strokeStyle = "#fff"; c.lineWidth = 12; c.lineCap = "round"; c.setLineDash([4, 44]); c.beginPath(); c.moveTo(60, 2110); c.lineTo(60 + 640 * u, 2110); c.stroke(); c.setLineDash([]); nevera(c, 900, 1980, 1, t, { boca: g ? "feliz" : "raya", mira: -0.8 }); sombra(c, X, 1996, 160); const r = gente(c, PJ, { x: X, suelo: 1990 - (g ? 0 : 14 * Math.abs(Math.sin(t * 8))), alto: 860, pose: g ? "quieto" : "camina", cara: g ? "listo" : "contento", mira: 0.8, giro: 0.03 * Math.sin(t * 4), t, manoI: [X + 90, 1590], manoD: [X + 170, 1590] }); alarma(c, X + 170, 1500, 92, t, { boca: "risa", mira: g ? -0.6 : 0.6 }); void r; letrero(c, 540, 870, t > ARRIBA - 0.2 ? "genius" : t > LEJOS - 0.2 ? "far far away" : "step 1", 118, { fondo: t > LEJOS - 0.2 ? "#fff" : "#ffd23f", k: p.rebota(p.rango(t, t > ARRIBA - 0.2 ? ARRIBA - 0.2 : t > LEJOS - 0.2 ? LEJOS - 0.2 : f.desde, (t > ARRIBA - 0.2 ? ARRIBA - 0.2 : t > LEJOS - 0.2 ? LEJOS - 0.2 : f.desde) + 0.2)), ang: -0.03 });
  });
}
