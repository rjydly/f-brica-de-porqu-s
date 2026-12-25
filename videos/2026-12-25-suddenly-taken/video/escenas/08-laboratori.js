// «In two thousand nine, they tested it. They showed single women a photo of a man.» El profesor descubre la foto de Teo en un caballete; tres mujeres toman notas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, NORA, SAMIR, TEO, fondo, gente, letrero, retrato, sombra, texto, tira } from "../comun.js";
const f = voz.frase(8);
export const empieza = "in@8", NUEVE = f.en("nine"), PRUEBA = f.en("tested"), FOTO = f.en("photo");
export const CIEN = { ...SAMIR, gafas: true, ropa: "#ffffff", franja: null, pantalon: "#5f6f96" };
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, FOTO - 0.35, FOTO + 0.1)), w = Math.sin(t * 6), x = 620, y = 1180;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [PRUEBA, 1.03], [FOTO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#cdeef5", "#c0e7f0", 1720, "#8fb9c6"); e.objeto(c, (c) => { for (const q of [-1, 1]) tira(c, [x + q * 60, y, x + q * 190, 1800], 30, "#a8703c"); e.caja(c, x - 220, y + 268, 440, 40, 10, "#a8703c"); }); retrato(c, x, y, 1.05, TEO, t, { cara: "contento" }); if (u < 1) e.objeto(c, (c) => { c.save(); c.translate(x + 700 * u, y - 300 * u); c.rotate(u); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-260, -300); g.lineTo(260, -300); g.lineTo(280, 290); for (let i = 0; i < 6; i++) g.quadraticCurveTo(235 - i * 93, 340 + 8 * w, 187 - i * 93, 290); g.lineTo(-280, 290); g.closePath(); }, "#ff5c8a"); c.restore(); }); sombra(c, 215, 1806, 150); gente(c, CIEN, { x: 215, suelo: 1800, alto: 840, pose: "quieto", cara: "contento", mira: 0.8, giro: 0.04 * w, t, manoD: [380, 1300 + 14 * w] }); [[NORA, 250], [LOLA, 560], [IRIS, 870]].forEach(([q, X], i) => { gente(c, q, { x: X, suelo: 2400 - 26 * Math.abs(Math.sin(t * 5 + i)), alto: 740, pose: "piensa", cara: u > 0.8 ? "listo" : "duda", mira: [0.6, 0, -0.6][i], miraY: -0.8, t: t + i }); }); if (t > NUEVE - 0.15) letrero(c, 850, 760, "2009", 120, { k: p.rebota(p.rango(t, NUEVE - 0.15, NUEVE + 0.05)), ang: 0.05 });
  });
}
