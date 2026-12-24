// «Now you’re lying on top of it.» Teo flota boca arriba con los brazos detrás de la cabeza; a su lado flota un cangrejo con gafas de sol en una colchoneta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cangrejo, charco, playa } from "../comun.js";
import { tumbado } from "./09-cama.js";
const f = voz.frase(10);
export const empieza = "now@10", ENCIMA = f.en("top");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde + 0.1, ENCIMA)), b = (i) => 16 * Math.sin(t * 5 + i);
  p.pantalla(c, { x: 540 + 20 * Math.sin(t * 1.5), y: 1160, zoom: p.recorrido([[f.desde, 1.12], [ENCIMA, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    playa(c, t); charco(c, 540, 1760, 600, t, null, { h: 0.42 }); tumbado(c, 560, 1610 + b(0), t, { giro: 0.03 * Math.sin(t * 5), cara: "contento", manoI: [-210, -20], manoD: [210, -20] }); const x = p.mezcla(1400, 660, u); e.objeto(c, (c) => { c.save(); c.translate(x, 1900 + b(2)); c.rotate(0.04 * Math.sin(t * 5 + 2)); e.caja(c, -240, -30, 480, 76, 38, "#ff9ad0"); e.caja(c, -240, -56, 110, 60, 30, "#ff5c9c"); c.restore(); }); cangrejo(c, x + 20, 1812 + b(2), 1.05, t); c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; for (let i = 0; i < 3; i++) { const X = ((t * 170 + i * 420) % 1500) - 200, Y = 800 + i * 60, a = 18 * Math.sin(t * 9 + i); c.beginPath(); c.moveTo(X - 46, Y - a); c.quadraticCurveTo(X - 18, Y - 18 - a * 0.4, X, Y); c.quadraticCurveTo(X + 18, Y - 18 - a * 0.4, X + 46, Y - a); c.stroke(); }
  });
}
