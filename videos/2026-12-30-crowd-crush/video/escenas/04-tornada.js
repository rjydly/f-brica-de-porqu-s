// «But you stay for the chorus.» Iris y Lola cantan el estribillo con los brazos arriba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, COLS, concert, espatlles, letrero, IRIS, LOLA } from "../comun.js";
const f = voz.frase(4);
export const empieza = "but@4", QUEDES = f.en("stay"), TORNADA = f.en("chorus");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    concert(c, t); espatlles(c, t, 1600, 0.75, 0, 9); espatlles(c, t, 1880, 1.0, 40, 8); const b = Math.abs(Math.sin(t * 7)); gente(c, LOLA, { x: 760, suelo: 2190 - 34 * b, alto: 900, pose: "arriba", cara: "grito", giro: 0.07 * Math.sin(t * 7), t }); gente(c, IRIS, { x: 330, suelo: 2190 - 34 * (1 - b), alto: 960, pose: "arriba", cara: "grito", giro: -0.07 * Math.sin(t * 7), t }); for (let i = 0; i < 5; i++) { const q = (t * 0.7 + i / 5) % 1; c.save(); c.globalAlpha = Math.sin(q * 3.14); c.translate(540 + (i - 2) * 150 + 40 * Math.sin(q * 6), 1500 - 440 * q); c.scale(1.6, 1.6); e.caja(c, 14, -84, 12, 84, 4, COLS[i + 2], { grosor: 4 }); e.bola(c, 0, 0, 24, COLS[i + 2]); c.restore(); } letrero(c, 540, 850, "ONE more chorus", 104, { fondo: "#ff9ec2", k: entra(t, QUEDES - 0.1), ang: 0.03 });
  });
}
