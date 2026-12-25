// «And the cat? Don’t go back for it. Tell the firefighters.» En la calle, Nora quiere volver y se frena; señala la ventana; el bombero sale con el gato en alto, que está dignísimo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bombero, gato, sombra, texto, confeti } from "../comun.js";
import { edificio } from "./12-linterna.js";
const f = voz.frase(13);
export const empieza = "and@13", NO = f.en("don't"), DILO = f.en("tell"), BOMBEROS = f.en("firefighters");
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, BOMBEROS - 0.45, BOMBEROS + 0.1)), w = Math.sin(t * 8), corre = p.rango(t, f.desde, NO), x = 300 + 60 * Math.sin(Math.PI * corre), k = t > NO - 0.05 ? p.rebota(p.rango(t, NO - 0.05, NO + 0.14)) : 0, m = t < DILO;
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1.06], [NO, 1.14], [DILO, 1.04], [BOMBEROS, 1.06], [f.hasta + 0.5, 1.18]])(t) }, () => {
    edificio(c, t); if (g < 0.4) { e.objeto(c, (c) => e.caja(c, 420, 1070, 240, 300, 12, "#fff")); c.fillStyle = "#ffe9a8"; c.fillRect(440, 1090, 200, 260); c.save(); c.beginPath(); c.rect(440, 1090, 200, 260); c.clip(); gato(c, 540, 1360, 0.62, t); c.restore(); } sombra(c, x, 1956, 160); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1950, alto: 860, quien: NORA, pose: m && t < NO ? "corre" : "quieto", cara: g > 0.7 ? "contento" : "preocupado", mira: 1, giro: 0.04 * w, t, ...(m && t < NO ? {} : { manoD: g > 0.5 ? [x + 130, 1500] : [x + 200, 1430 + 14 * w] }) })); const bx = p.mezcla(1350, 780, g); sombra(c, bx, 1966, 170); bombero(c, { x: bx, suelo: 1960, alto: 940, pose: g < 1 ? "camina" : "quieto", cara: "contento", mira: -1, t, giro: 0.03 * w, ...(g >= 1 ? { manoI: [bx - 100, 1640], manoD: [bx + 100, 1640] } : {}) }); if (g > 0) gato(c, bx, 1770 + 8 * w, 0.82, t); if (k > 0 && t < DILO) texto(c, 540, 830, "NOPE", 170, { color: "#ff5c6c", contorno: "#fff", k, ang: -0.05 }); if (g >= 1) for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; { const k = Math.sin(Math.PI * q); if (k > 0.05) e.objeto(c, (c) => e.pieza(c, (g) => p.corazon(g, bx + [-215, 225, -190][i], 1200 - 220 * q, 80 * k), "#ff5c9c")); } }
  });
}
