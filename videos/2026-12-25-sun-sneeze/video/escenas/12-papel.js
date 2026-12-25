// «That’s the thing. Three phone numbers. On paper. With a pen. Today.» El papel baja del cielo como un tesoro, el boli escribe los tres números solo y el sello dice TODAY.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { boli, estallido, letrero, papel, rayos } from "../comun.js";
const f = voz.frase(12);
export const empieza = "that's@12", TRES = f.en("three"), PAPEL = f.en("paper"), BOLI = f.en("pen"), HOY = f.en("today");
export function pinta(c, t) {
  const y = p.mezcla(2500, 1330, p.rebota(p.rango(t, f.desde - 0.1, TRES))), n = 3 * p.rango(t, TRES, HOY - 0.2), w = Math.sin(t * 5), i = Math.min(2, Math.floor(n)), u = n - i;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [TRES, 1.02], [HOY, 1.06], [f.hasta + 0.4, 1.16]])(t) }, () => {
    rayos(c, t * 2, "#ffb52e", "#ffc65c", 1330); papel(c, 540, y, 1.6, t, { ang: 0.03 * w, cara: 1, n }); if (t > TRES - 0.15 && t < HOY) boli(c, p.mezcla(290, 700, u), 1300 + i * 152 + 14 * Math.sin(t * 40), 1.05, 0.45); if (t > HOY - 0.1) { letrero(c, 580, 1770, "TODAY", 170, { fondo: "#ff3b4e", color: "#fff", k: p.mezcla(2.2, 1, p.rango(t, HOY - 0.1, HOY)), ang: -0.12 }); estallido(c, 580, 1770, 560, p.rango(t, HOY, HOY + 0.2), "#fff"); }
  });
}
