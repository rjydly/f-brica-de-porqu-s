// «And call nine one one. From outside. And nobody goes back in. Not even for the phone charger.» Teo llama desde la calle; el pequeño mira la puerta; que no.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, entra, JO, PETIT, neu, carrer, sombra, letrero, prohibido } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", NOU = f.en("nine"), FORA = f.en("outside"), NINGU = f.en("nobody"), CARREGA = f.en("charger");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NINGU, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t, { porta: 0 }); const n = t > NINGU - 0.1, m = t > f.en("not") - 0.1; if (n) prohibido(c, 790, 1690, 170, entra(t, NINGU)); sombra(c, 270, 2110, 160); const h = gente(c, JO, { x: 270, suelo: 2104, alto: 940, pose: "quieto", cara: n ? "listo" : "preocupado", mira: m ? 0.9 : 0.3, habla: !n, t, manoI: [140, 1500] }); c.save(); c.translate(128, 1470); c.rotate(-0.15); e.objeto(c, (c) => e.caja(c, -36, -74, 72, 148, 16, "#2b2a45")); c.restore(); const v = m ? 26 * Math.sin(t * 2) : 0; sombra(c, 620 + v, 2126, 130); gente(c, PETIT, { x: 620 + v, suelo: 2120, alto: 680, pose: m ? "piensa" : "tiembla", cara: m ? "triste" : "preocupado", mira: 0.6, miraY: -0.4, t }); if (m) { const k = entra(t, CARREGA - 0.5); c.save(); c.translate(880, 1230); c.scale(k, k); c.fillStyle = "#fff"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; p.ovalo(c, 0, 0, 150, 110); c.fill(); c.stroke(); for (const [a, b, q] of [[-90, 130, 24], [-130, 190, 14]]) { p.circulo(c, a, b, q); c.fill(); c.stroke(); } tira(c, [-60, 30, 0, 70, 70, 10], 12, "#8d95b3"); e.objeto(c, (c) => { e.caja(c, -84, -50, 70, 70, 12, "#eceef8"); e.caja(c, 50, -30, 34, 50, 6, "#c9cfe0"); }); c.restore(); } neu(c, t); const i = n ? 2 : t > FORA - 0.4 ? 1 : 0; letrero(c, 540, 850, ["call 911", "from OUTSIDE", "NOBODY goes in"][i], [170, 126, 114][i], { fondo: ["#ffd23f", "#8fe05c", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [NOU - 0.1, FORA - 0.25, NINGU][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
