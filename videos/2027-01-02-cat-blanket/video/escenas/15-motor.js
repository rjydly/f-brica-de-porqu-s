// «Stop. This is the thing everyone forgets. A warm engine is a bed, too.» Nora, con la llave en el aire; dentro del capó, el gato duerme junto al motor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, NORAH, gatJau, pati, cotxe, motor, calor, claus, sombra, texto, rot } from "../comun.js";
const f = voz.frase(15);
export const empieza = "stop@15", PARA = f.en("Stop"), OBLIDA = f.en("forgets"), MOTOR = f.en("engine"), LLIT = f.en("bed");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [OBLIDA + 0.25, 1.0], [MOTOR - 0.1, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("a") - 0.05; if (!n) { pati(c, t, { dia: 1, y: 1900 }); cotxe(c, 640, 2050, 0.95, t); sombra(c, 210, 2110, 150); const hh = gente(c, NORAH, { x: 210, suelo: 2104, alto: 930, pose: "quieto", cara: "susto", mira: 0.8, t, manoD: [470, 1610] }); claus(c, hh.manoD[0] + 8, hh.manoD[1] - 4, 1.05, t); if (t > OBLIDA - 0.5) { const k = 0.5 + 0.5 * Math.sin(t * 6); c.strokeStyle = "rgba(255,59,78," + (0.5 + 0.5 * k) + ")"; c.lineWidth = 16; p.circulo(c, 905, 1880, 130 + 12 * k); c.stroke(); } }
    else { c.fillStyle = "#a9dcff"; c.fillRect(-900, -900, 2900, 3900); cotxe(c, -260, 2330, 2.9, t, { neuS: 0, obert: p.rango(t, f.en("a") - 0.05, f.en("a") + 0.25), dins: (c) => { motor(c, t); gatJau(c, 286, -134, 0.48, t, { boca: "feliz" }); } }); calor(c, 560, 1560, t, { n: 4, alto: 190, w: 120 }); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, 420 - 60 * q, 1600 - 200 * q, "z", 90 + 60 * q, { color: "#fff", contorno: "#1f1b3d" }); c.globalAlpha = 1; } }
    rot(c, t, [[PARA, "STOP!", "#ff3b4e", "#fff"], [OBLIDA - 0.15, "everyone FORGETS", "#ffd23f"], [MOTOR - 0.2, "WARM engine"], [LLIT - 0.15, "= a BED", "#ffb36a"]]);
  });
}
