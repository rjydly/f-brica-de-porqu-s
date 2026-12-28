// «Send this to the friend who would go down there with a baseball bat.» Samir, en pijama y con un bate, decidido, baja la escalera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, escala, letrero, SAMIR } from "../comun.js";
const f = voz.frase(18);
export const empieza = "send@18", AMIC = f.en("friend"), BAIX = f.en("down"), BAT = f.en("baseball");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BAIX, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    escala(c); const u = p.rango(t, f.desde, FIN), i = Math.min(2.4, u * 3), x = 900 - i * 110, y = 1364 + Math.floor(i) * 92 + 92 * p.suaviza(Math.min(1, (i % 1) * 2)) * 0; gente(c, { ...SAMIR, ropa: "#ff9ec2", franja: "#fff" }, { x, suelo: y, alto: 780, pose: "camina", cara: "enfado", mira: -0.9, t, ritmo: 0.9, manoI: [x - 150, y - 330 + 8 * w] }); c.save(); c.translate(x - 158, y - 320 + 8 * w); c.rotate(-0.35 + 0.06 * w); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-18, 60], [18, 60], [46, -330], [0, -380], [-46, -330]], 18), "#e0a868"); e.caja(c, -24, 20, 48, 50, 10, "#33324f"); }); c.restore(); letrero(c, 540, 1930, t > BAT - 0.2 ? "put it down" : "this friend", 124, { fondo: t > BAT - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > BAT - 0.2 ? BAT + 0.2 : AMIC - 0.1), ang: -0.03 });
  });
}
