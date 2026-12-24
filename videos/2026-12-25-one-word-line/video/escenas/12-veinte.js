// «But careful. With twenty pages, the silly reason stopped working.» Teo aparece con una torre de papel que se tambalea; el portero se baja las gafas y cierra el cordón.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO70, cerebro, estallido, gente, letrero, sombra, texto, tiembla, hoja } from "../comun.js";
import { cordon, noche } from "./11-portero.js";
const f = voz.frase(12);
export const empieza = "but@12", VEINTE = f.en("twenty"), DEJA = f.en("stopped");
export function pinta(c, t) {
  const w = Math.sin(t * 5), u = p.suaviza(p.rango(t, f.desde - 0.1, VEINTE - 0.1)), n = Math.round(20 * p.rango(t, f.desde + 0.1, VEINTE + 0.15)), z = p.suaviza(p.rango(t, DEJA - 0.25, DEJA + 0.05)), [a, b] = tiembla(t, DEJA, 0.35, 22), x = p.mezcla(-160, 230, u);
  p.pantalla(c, { x: 540 + a, y: 1150 + b, zoom: p.recorrido([[f.desde, 1.1], [VEINTE, 1], [DEJA, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    noche(c, t); cerebro(c, 780, 1900, 1.06, t, { gafas: p.mezcla(1, 0.35, z), mira: -1, boca: "raya", brazos: [[-250, -230 - 90 * z], [230, -250 + 12 * w]] }); cordon(c, 470, 1960, 0, t); sombra(c, x, 2016, 170); gente(c, TEO70, { x, suelo: 2010, alto: 880, pose: u < 1 ? "camina" : "tiembla", cara: z > 0.5 ? "susto" : "contento", mira: 1, giro: 0.03 * w, t, manoI: [x - 80, 1640], manoD: [x + 110, 1640] }); for (let i = 0; i < n; i++) { const q = i / 20; e.objeto(c, (c) => { c.save(); c.translate(x + 20 + 70 * q * Math.sin(t * 4 + q), 1630 - i * 32); c.rotate(0.06 * Math.sin(t * 4 + i * 0.4)); e.caja(c, -115, -14, 230, 30, 6, i % 2 ? "#fff" : "#e6ebf8", { grosor: 7 }); c.restore(); }); } for (const q of [-80, 110]) e.objeto(c, (c) => e.bola(c, x + q, 1645, 42, "#b97a50")); if (t > VEINTE - 0.1) letrero(c, 640, 775, "20 pages", 130, { fondo: "#ff5c6c", color: "#ffffff", k: p.rebota(p.rango(t, VEINTE - 0.1, VEINTE + 0.1)), ang: 0.04 + 0.015 * w }); if (t > DEJA) texto(c, 690, 985, "NOPE", 180, { color: "#ffe27a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, DEJA, DEJA + 0.15)), ang: -0.07 });
  });
}
