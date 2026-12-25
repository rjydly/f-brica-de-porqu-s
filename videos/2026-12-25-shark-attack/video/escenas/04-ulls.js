// «Go for the eyes. And the gills. Those hurt.» Primer plano del tiburón: diana en el ojo, diana en las branquias; bizquea de dolor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { burbujas, diana, estallido, letrero, mar, tibu, tiembla } from "../comun.js";
const f = voz.frase(4);
export const empieza = "go@4", OJOS = f.en("eyes"), BRANQUIAS = f.en("gills"), DUELE = f.en("hurt");
export function pinta(c, t) {
  const h = t > DUELE - 0.15, [dx, dy] = tiembla(t, DUELE - 0.1, 0.45, 34), w = Math.sin(t * 5), Y = 1480 + 8 * w;
  p.pantalla(c, { x: 540 + dx, y: 1230 + dy, zoom: p.recorrido([[f.desde, 1], [OJOS, 1.08], [BRANQUIAS, 1.08], [DUELE, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    mar(c, t, { arena: 0 }); tibu(c, 330, Y, 1.35, t, { cara: h ? "mal" : "feliz", cejas: h ? -0.9 : 0.5, cierra: h && Math.sin(t * 10) > 0 ? 1 : 0, dolor: h ? 1 : 0, abre: h ? 0.5 : 0, pupila: t > BRANQUIAS ? -0.7 : 0.4 }); diana(c, 330 + 290 * 1.35, Y - 92 * 1.35, 150, t, h ? 0 : p.rebota(p.rango(t, OJOS - 0.15, OJOS + 0.05))); diana(c, 330 + 80 * 1.35, Y - 14, 150, t, h ? 0 : p.rebota(p.rango(t, BRANQUIAS - 0.15, BRANQUIAS + 0.05))); if (h) { estallido(c, 722, Y - 124, 300, p.rango(t, DUELE - 0.15, DUELE + 0.12), "#ffe04a"); estallido(c, 438, Y, 260, p.rango(t, DUELE - 0.02, DUELE + 0.25), "#ff8f3d"); } burbujas(c, 860, 1500, t, { alto: 380 }); if (h) letrero(c, 540, 900, "OW! OW!", 140, { fondo: "#fff", k: p.rebota(p.rango(t, DUELE - 0.1, DUELE + 0.1)), ang: 0.03 }); else if (t > OJOS - 0.15) letrero(c, 540, 900, t > BRANQUIAS - 0.15 ? "2. gills" : "1. eyes", 120, { fondo: "#ffd23f", k: p.rebota(p.rango(t, (t > BRANQUIAS - 0.15 ? BRANQUIAS : OJOS) - 0.15, (t > BRANQUIAS - 0.15 ? BRANQUIAS : OJOS) + 0.05)), ang: -0.03 });
  });
}
