// «Send this to the friend who was there. And still remembers.» Partida: Iris en su cama escribe; Nora, en la suya, se parte de risa; un corazón de burla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRP, NORA, bocadillo, cama, fondo, gente, nit, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", ALLI = f.en("there"), AUN = f.en("remembers");
export function pinta(c, t) {
  const g = t > ALLI - 0.2, w = Math.sin(t * 13), a = t > AUN - 0.3;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [ALLI, 1.05], [AUN, 1.02], [f.hasta + 0.6, 1.14]])(t) }, () => {
    nit(c, t, { a: "#8a4a86", b: "#925090", s: "#6a3568" }); cama(c, { ...NORA, ropa: "#ffd23f", franja: "#fff" }, t, { x: 500, s: 1.05, y: 60 - (g ? 10 * Math.abs(w) : 0), cara: g ? "contento" : "dormido", giro: g ? 0.07 * w : 0, mira: 0 }); const y = 1650 + (g ? 0 : 10 * Math.sin(t * 40)); e.objeto(c, (c) => { c.save(); c.translate(850, y); c.rotate(0.1); e.caja(c, -80, -150, 160, 290, 28, "#2b2a45"); e.caja(c, -64, -128, 128, 230, 10, "#bfe8ff"); e.caja(c, -50, -100, 90, 44, 16, "#fff"); e.caja(c, -36, -40, 90, 44, 16, "#8fe05c"); for (let i = 0; i < 3; i++) e.bola(c, -74, 20 + i * 38, 22, "#ffd2b0"); c.restore(); }); if (a) bocadillo(c, 540, 880, "hi, mom", 146, p.rebota(p.rango(t, AUN - 0.3, AUN - 0.1)) * (1 + 0.02 * w), { ang: -0.03, lado: -1 }); else if (g) bocadillo(c, 540, 880, "HA HA HA", 124, p.rebota(p.rango(t, ALLI - 0.2, ALLI)) * (1 + 0.03 * w), { ang: 0.03, lado: -1 }); void IRP; void fondo; void gente; void tira;
  });
}
