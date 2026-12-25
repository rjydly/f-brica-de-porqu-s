// «Antilock brakes? Then don’t pump. Press hard, and keep pressing. Like an elevator button, but this one does something.» El pie aprieta sin soltar; al lado, Lola machaca el botón del ascensor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, fondo, gente, letrero, ojos, pedal, sombra, tira, zapato } from "../comun.js";
const f = voz.frase(7);
export const empieza = "antilock@7", NO = f.en("don't"), APRIETA = f.en("press"), BOTON = f.en("elevator");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, APRIETA - 0.1, APRIETA + 0.12)), n = t > f.en("like") - 0.1 && t < f.en("but") - 0.05, w = Math.sin(t * 40), d = p.latido((t * 5) % 1, 0.4, 0.3);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [APRIETA, 1.03], [f.en("like") - 0.1, 1.08], [BOTON, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (n) { fondo(c, "#ffe0b8", "#ffd9aa", 1880, "#c98a5c"); e.objeto(c, (c) => { e.caja(c, 640, 960, 700, 930, 10, "#aeb9cc"); e.caja(c, 690, 1010, 640, 880, 6, "#dfe6f2"); e.caja(c, 520, 1330, 90, 190, 24, "#6f7896"); e.bola(c, 565, 1425, 34, "#ffd23f"); }); ojos(c, 565, 1370, 0.26, t, { boca: null, cejas: -0.9 }); sombra(c, 290, 1996, 170); gente(c, LOLA, { x: 290, suelo: 1990, alto: 900, pose: "senala", cara: "enfado", mira: 0.8, giro: 0.03 * d, t, manoD: [500 + 34 * d, 1440] }); letrero(c, 540, 860, "nothing.", 116, { k: p.rebota(p.rango(t, BOTON, BOTON + 0.2)), ang: 0.03 }); return; } fondo(c, "#4f5a86", "#566190", 2000, "#39426a"); const tr = u >= 1 ? 4 * w : 0; pedal(c, 540 + tr, 1750, 1.35, t, { baja: u, boca: u > 0.5 ? "risa" : "raya", cejas: u > 0.5 ? 0.6 : -0.2, nombre: "ABS" }); zapato(c, 470 + tr, 1420 + 235 * u, 1, 0.3); if (t > APRIETA - 0.1) letrero(c, 540, 860, t > f.en("but") ? "it works!" : "press + hold", 116, { fondo: "#8fe05c", k: p.rebota(p.rango(t, t > f.en("but") ? f.en("but") : APRIETA - 0.1, (t > f.en("but") ? f.en("but") : APRIETA - 0.1) + 0.2)), ang: -0.03 }); else if (t > NO - 0.1) letrero(c, 540, 860, "don't pump", 120, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, NO - 0.1, NO + 0.1)), ang: 0.03 }); void tira;
  });
}
