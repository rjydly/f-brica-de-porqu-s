// «Light. People. Then home.» Tres fichas: luz, gente y, después, casa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, AVIA, casaMeva, fichas, TEO } from "../comun.js";
const f = voz.frase(17);
export const empieza = "light@17", LLUM = f.en("light"), GENT = f.en("people"), CASA = f.en("home");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4a43a0", "#453e98"); c.save(); c.translate(0, 230); fichas(c, t, [{ T: LLUM, dice: "LIGHT", color: "#ff8a1f", icono: (c, t) => { e.bola(c, 0, -14, 78, "#ffe27a"); e.caja(c, -34, 56, 68, 48, 10, "#8d95b3"); } }, { T: GENT, dice: "PEOPLE", color: "#2fae6b", icono: (c, t) => { c.save(); p.circulo(c, 0, 0, 118); c.fillStyle = "#ffe0b8"; c.fill(); c.clip(); gente(c, AVIA, { x: 46, suelo: 300, alto: 440, pose: "quieto", cara: "contento", t }); gente(c, TEO, { x: -50, suelo: 320, alto: 440, pose: "quieto", cara: "contento", t }); c.restore(); } }, { T: CASA, dice: "HOME", color: "#7a5cff", icono: (c) => casaMeva(c, 0, 100, 0.36, { llum: 1 }) }]); c.restore();
  });
}
