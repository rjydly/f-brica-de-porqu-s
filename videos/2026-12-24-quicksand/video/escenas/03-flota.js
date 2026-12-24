// «You’re not. You float.» Teo sale disparado hacia arriba como un corcho y se queda botando, con un flotador de pato puesto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aro, charco, chof, hombre, playa, texto, tiembla } from "../comun.js";
const f = voz.frase(3);
export const empieza = "you're@3", NO = f.en("not"), FLOTA = f.en("float");
export function pinta(c, t) {
  const u = p.rango(t, FLOTA - 0.2, FLOTA + 0.35), b = 22 * Math.sin(t * 7), y = p.mezcla(2380, 2010, u) - 330 * Math.sin(Math.PI * u) + b, ya = t > FLOTA - 0.2, [a, d] = tiembla(t, FLOTA + 0.3, 0.3, 20), w = Math.sin(t * 8);
  p.pantalla(c, { x: 540 + a, y: 1120 + d, zoom: p.recorrido([[f.desde, 1.16], [NO, 1.2], [FLOTA, 1.02], [f.hasta + 0.5, 1.12]])(t) }, () => {
    playa(c, t); charco(c, 540, 1700, 470, t, (c) => { const r = hombre(c, { x: 540, suelo: y, alto: 960, pose: ya ? "arriba" : "quieto", cara: ya ? "contento" : "duda", giro: 0.09 * w, t }); if (ya) e.objeto(c, (c) => { const Y = y - 330; e.pieza(c, (g) => p.ovalo(g, 540, Y, 270, 92), "#ffd23c"); e.pieza(c, (g) => p.ovalo(g, 790, Y - 150, 82, 78), "#ffd23c"); e.caja(c, 744, Y - 120, 80, 110, 30, "#ffd23c"); e.pieza(c, (g) => p.ovalo(g, 872, Y - 138, 48, 24), "#ff7a3d"); c.fillStyle = "#1f1b3d"; p.circulo(c, 806, Y - 172, 12); c.fill(); }); }); if (!ya) aro(c, 540, 1700, 130, t); chof(c, 540, 1690, 400, p.rango(t, FLOTA - 0.2, FLOTA + 0.5)); chof(c, 540, 1690, 260, p.rango(t, FLOTA + 0.3, FLOTA + 0.85)); if (t < FLOTA - 0.2 && t > NO - 0.05) texto(c, 540, 860, "NOPE", 200, { color: "#ffffff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, NO - 0.05, NO + 0.12)), ang: -0.05 });
  });
}
