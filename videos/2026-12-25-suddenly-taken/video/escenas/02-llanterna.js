// «For three years, your phone was a flashlight.» Teo, a oscuras, busca un calcetín con el móvil; el calcetín, solo, saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, fondo, gente, letrero, movil, ojos, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "for@2", AÑOS = f.en("years"), LUZ = f.en("flashlight");
export function pinta(c, t) {
  const a = p.recorrido([[f.desde, 0.05], [AÑOS, 0.35], [LUZ, 0.62], [f.hasta + 0.5, 0.58]])(t), w = Math.sin(t * 5), v = t > LUZ - 0.15;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.04], [LUZ, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#262350", "#2b285a", 1850, "#1c1940"); const mx = 440, my = 1560; sombra(c, 280, 1996, 180); gente(c, TEO, { x: 280, suelo: 1990, alto: 960, pose: "quieto", cara: v ? "contento" : "duda", mira: 0.8, giro: 0.04 * w, t, manoD: [mx - 10, my + 40] }); movil(c, mx + 20, my, 0.5, t, { cara: "raya", ang: a + 0.55, luz: 1 }); e.objeto(c, (c) => { c.save(); c.translate(860, 1330 + 12 * w); c.rotate(0.1 * w); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-70, -190); g.lineTo(60, -190); g.lineTo(60, 10); g.quadraticCurveTo(60, 100, -60, 100); g.lineTo(-150, 100); g.quadraticCurveTo(-210, 20, -110, 10); g.lineTo(-70, -10); g.closePath(); }, v ? "#ff8a3d" : "#4a4378"); if (v) { e.caja(c, -82, -200, 154, 44, 12, "#ffe04a"); } ojos(c, -4, -90, 0.72, t, { boca: v ? "feliz" : null, mira: -0.7 }); c.restore(); }); letrero(c, 540, 830, "3 years", 130, { k: t > AÑOS - 0.15 ? p.rebota(p.rango(t, AÑOS - 0.15, AÑOS + 0.05)) : 0, ang: -0.04 });
  });
}
