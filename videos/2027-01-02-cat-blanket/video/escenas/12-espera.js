// «And then you wait. Ten o'clock. Eleven. Nothing.» Nora en la ventana, con una taza; el reloj corre y no viene nadie.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, caixa, calor, sala, rellotge, sombra, texto, rot, NORA } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", ESPERA = f.en("wait"), DEU = f.en("Ten"), ONZE = f.en("Eleven"), RES = f.en("Nothing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [RES, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    sala(c, t, { a: "#8f6fb0", b: "#8767aa", x: 560, w: 440, fora: (c) => caixa(c, 790, 1520, 0.5, t, { palla: 1, neuT: p.rango(t, f.desde, RES) }) }); const h = p.recorrido([[f.desde, 9], [DEU, 10], [ONZE - 0.1, 10.3], [ONZE + 0.2, 11], [FIN + 0.4, 11.4]])(t); rellotge(c, 180, 1110, 110, h); const son = t > RES - 0.15; sombra(c, 330, 2106, 180); gente(c, NORA, { x: 330, suelo: 2100, alto: 860, pose: "quieto", cara: son ? "dormido" : t > ONZE ? "preocupado" : "listo", mira: son ? 0.2 : 0.9, giro: son ? 0.07 * Math.sin(t * 1.8) : 0, t, manoD: [548, 1600], delante: (c, r) => { const [x, y] = r.manoD; e.objeto(c, (c) => { e.caja(c, x - 46, y - 96, 104, 116, 18, "#ff5c8a"); }); calor(c, x + 6, y - 110, t, { n: 2, alto: 60, col: "255,255,255", w: 30 }); } });
    if (son) for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, 480 + 60 * q, 1240 - 130 * q, "z", 70 + 50 * q, { color: "#fff", contorno: "#1f1b3d" }); c.globalAlpha = 1; }
    rot(c, t, [[ESPERA - 0.1, "you WAIT"], [DEU - 0.05, "10:00", "#1f1b3d", "#ffd23f"], [ONZE - 0.05, "11:00", "#1f1b3d", "#ffd23f"], [RES - 0.1, "NOTHING"]]);
  });
}
