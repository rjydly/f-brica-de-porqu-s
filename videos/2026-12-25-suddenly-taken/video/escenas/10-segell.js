// «Same man. Same photo. The only new thing was a girlfriend.» La misma foto dos veces; un sello gigante cae: APPROVED.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, estallido, ojos, rayos, retrato, texto, tiembla } from "../comun.js";
const f = voz.frase(10);
export const empieza = "same@10", FOTO = f.en("photo"), UNICA = f.en("only"), NOVIA = f.en("girlfriend");
export function pinta(c, t) {
  const g = NOVIA - 0.05, u = p.rango(t, g - 0.4, g), v = p.rango(t, g + 0.12, g + 0.55), n = t > g, w = Math.sin(t * 5), [dx, dy] = tiembla(t, g, 0.4, 30), y = n ? 1250 - 900 * p.suaviza(v) : p.mezcla(420, 1250, u * u);
  p.pantalla(c, { x: 540 + dx, y: 1150 + dy, zoom: p.recorrido([[f.desde, 1.12], [f.desde + 0.2, 1], [FOTO - 0.1, 1.06], [FOTO + 0.1, 1.14], [UNICA, 1], [g, 1.08], [f.hasta + 0.4, 1.02]])(t) }, () => {
    rayos(c, t, "#ff9a5c", "#ffa76c", 1300); retrato(c, 540, 1360 - (n && v < 1 ? 0 : 6 * w), 1.75, TEO, t, { cara: n ? "contento" : "normal", ang: 0.02 * w }); if (n) { c.save(); c.translate(540, 1500); c.rotate(-0.16); c.strokeStyle = "#e8233f"; c.lineWidth = 18; c.beginPath(); c.roundRect(-380, -92, 760, 184, 30); c.stroke(); texto(c, 0, 0, "APPROVED", 138, { color: "#e8233f", contorno: "#fff" }); c.restore(); } estallido(c, 540, 1480, 620, p.rango(t, g, g + 0.25), "#ffe04a"); if (t > g - 0.4 && v < 1) e.objeto(c, (c) => { e.caja(c, 160, y + 130, 760, 110, 24, "#e8233f"); e.caja(c, 190, y - 10, 700, 150, 26, "#8a5a34"); e.caja(c, 480, y - 190, 120, 200, 40, "#a8703c"); e.bola(c, 540, y - 230, 90, "#a8703c"); ojos(c, 540, y + 40, 1, t, { boca: null, cejas: 0.8 }); });
  });
}
