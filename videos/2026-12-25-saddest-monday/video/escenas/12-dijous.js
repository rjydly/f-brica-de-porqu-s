// «Send this to the friend who blames Monday. Even on Thursday.» Teo, despeinado, señala al lunes; detrás, el calendario de pared dice jueves; el lunes enseña las manos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, fondo, gente, letrero, lunes, sombra, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "send@12", CULPA = f.en("blames"), JUEVES = f.en("thursday");
export function pinta(c, t) {
  const g = t > JUEVES - 0.25, w = Math.sin(t * 6), k = p.rebota(p.rango(t, JUEVES - 0.25, JUEVES));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [CULPA, 1], [f.hasta + 0.6, 1.12]])(t) }, () => {
    fondo(c, "#c2d6ff", "#b6ccfa", 1900, "#7a92cc"); c.save(); c.translate(770, 1210); c.rotate(0.02 * w); c.scale(1 + 0.25 * k, 1 + 0.25 * k); e.objeto(c, (c) => { e.caja(c, -150, -140, 300, 270, 16, "#fff"); e.caja(c, -150, -140, 300, 70, 16, "#e8334f"); }); texto(c, 0, 50, "THU", 120, { color: "#1f1b3d" }); c.restore(); sombra(c, 260, 2004, 170); gente(c, { ...TEO, ropa: "#ffb52e" }, { x: 260, suelo: 2000, alto: 920, pose: g ? "cuello" : "senala", cara: g ? "duda" : "enfado", mira: g ? 0.4 : 0.8, giro: 0.03 * w, t }); sombra(c, 790, 2004, 200); lunes(c, 790, 2000, 0.96, t, { boca: g ? "raya" : "o", cejas: g ? 0.7 : -0.9, mira: -0.7, brazos: [[-250, -330 + 10 * w], [250, -330 - 10 * w]] }); letrero(c, 540, 870, g ? "it's THURSDAY" : t > CULPA - 0.2 ? "YOU." : "that friend", g ? 104 : 126, { fondo: g ? "#ffe04a" : "#fff", k: g ? k : p.rebota(p.rango(t, t > CULPA - 0.2 ? CULPA - 0.2 : f.desde + 0.15, (t > CULPA - 0.2 ? CULPA - 0.2 : f.desde + 0.15) + 0.2)), ang: -0.03 });
  });
}
