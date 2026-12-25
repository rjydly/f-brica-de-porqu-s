// «Now the good news. Sharks kill about six people a year. In the whole world.» El globo con sol; el tiburón enseña un cartel con el 6, algo avergonzado; al lado, una vaca y una tostadora silban.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { letrero, ojos, rayos, sombra, texto, tibu, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "now@12", SEIS = f.en("six"), MUNDO = f.en("world");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, SEIS - 0.15, SEIS + 0.1)), w = Math.sin(t * 5), g = p.llega(p.rango(t, f.en("whole") - 0.3, MUNDO));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.04], [SEIS, 1], [MUNDO, 1.05], [f.hasta + 0.4, 1.1]])(t) }, () => {
    rayos(c, t, "#3fb8a8", "#4cc4b4", 1350); if (g > 0) { c.save(); c.globalAlpha = 1; e.objeto(c, (c) => e.bola(c, 540, p.mezcla(2900, 1780, g), 480, "#3fa0f0")); c.save(); p.circulo(c, 540, p.mezcla(2900, 1780, g), 474); c.clip(); c.fillStyle = "#63c132"; const Y = p.mezcla(2900, 1780, g), o = (t * 60) % 900; for (const [a, b, l, h] of [[-300, -200, 170, 110], [80, -260, 210, 100], [260, 40, 150, 120], [-160, 60, 100, 150], [600, -180, 170, 110]]) { p.ovalo(c, 540 + a + o - 300, Y + b, l, h); c.fill(); p.ovalo(c, 540 + a + o - 1200, Y + b, l, h); c.fill(); } c.restore(); c.restore(); } tibu(c, 360, 1500 + 14 * w, 0.74, t, { cara: "feliz", cejas: -0.4, pupila: 0.4 }); if (k > 0.02) { c.save(); c.translate(820, 1230 + 8 * w); c.rotate(0.05 * w); c.scale(k, k); e.objeto(c, (c) => { tira(c, [0, 120, -10, 320], 26, "#c98a52"); e.caja(c, -150, -170, 300, 300, 24, "#fff"); }); texto(c, 0, -20, "6", 270, { color: "#ff3b4e" }); c.restore(); } if (t < SEIS - 0.2) letrero(c, 540, 870, "good news", 130, { fondo: "#8fe05c", k: p.rebota(p.rango(t, f.desde, f.desde + 0.25)), ang: -0.03 }); else if (t > f.en("year") - 0.15) letrero(c, 400, 870, "per year", 120, { fondo: "#ffd23f", k: p.rebota(p.rango(t, f.en("year") - 0.15, f.en("year") + 0.05)), ang: -0.03 });
  });
}
