// «So who needed you to be sad, on one exact day?» Rueda de reconocimiento: nube, factura, lunes y una maleta con gafas de sol; el foco pasa y se queda en la maleta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { comisaria, factura, letrero, lunes, maleta, nube, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", QUIEN = f.en("who"), DIA = f.en("day");
export function pinta(c, t) {
  const F = p.recorrido([[f.desde, 170], [QUIEN + 0.2, 170], [f.en("sad"), 420], [f.en("one"), 660], [DIA, 900], [f.hasta + 1, 900]])(t), w = Math.sin(t * 5), g = t > DIA - 0.2;
  p.pantalla(c, { x: p.recorrido([[f.desde, 540], [DIA - 0.2, 540], [f.hasta + 0.3, 660]])(t), y: 1200, zoom: p.recorrido([[f.desde, 1.08], [QUIEN, 1], [DIA - 0.2, 1.02], [f.hasta + 0.4, 1.24]])(t) }, () => {
    comisaria(c, t); for (const x of [150, 400, 650, 900]) sombra(c, x, 2004, 110); nube(c, 165, 1640 + 10 * w, 0.62, t, { mira: 0.8, llueve: 1 }); factura(c, 400, 2000, 0.72, t, { boca: "mal", cejas: -0.5, mira: 0.7 }); lunes(c, 650, 2000, 0.62, t, { mira: 0.7, boca: "o", cejas: -0.8 }); maleta(c, 905, 2000, 0.66, t, { boca: g ? "o" : "feliz", suda: g, mira: 0.5 }); c.save(); c.fillStyle = "rgba(20,20,50,0.42)"; c.beginPath(); c.rect(-900, -900, 2900, 3800); for (let i = 0; i <= 40; i++) { const a = -i * 0.15708, x = F + 175 * Math.cos(a), y = 1740 + 370 * Math.sin(a); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.closePath(); c.fill("evenodd"); c.restore(); letrero(c, g ? 660 : 540, 870, g ? "...hmm" : "WHO?", 140, { fondo: "#ffe04a", k: p.rebota(p.rango(t, g ? DIA - 0.2 : QUIEN - 0.1, (g ? DIA - 0.2 : QUIEN - 0.1) + 0.2)), ang: -0.03 });
  });
}
