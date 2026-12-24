// «And everybody yells, you came back!» La puerta se abre de golpe: todos con gorritos, brazos arriba y confeti; Samir, delante, encogido con el vaso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, confeti, estallido, fiesta, gente, publico, puerta, sombra, texto, tiembla, vaso } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", GRITA = f.en("yells"), VUELVE = f.en("came"), BACK = f.en("back");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, GRITA - 0.1, GRITA + 0.2)), [a, b] = tiembla(t, VUELVE, 0.5, 26), w = Math.sin(t * 9), k = t > VUELVE - 0.25 ? p.rebota(p.rango(t, VUELVE - 0.25, VUELVE - 0.05)) : 0;
  p.pantalla(c, { x: 540 + a, y: 1100 + b, zoom: p.recorrido([[f.desde, 1.2], [GRITA, 1.1], [BACK, 1], [f.hasta + 0.5, 1.1]])(t) }, () => {
    if (u <= 0) { c.fillStyle = "#c98a8a"; c.fillRect(-900, -900, 2900, 3700); puerta(c, 540, 1800, 1.3, 0); } else { fiesta(c, t); publico(c, t, { y: 1500, alto: 640, n: 6, x0: -10, paso: 220, pose: "arriba" }); publico(c, t + 1, { y: 1740, alto: 760, n: 4, x0: 120, paso: 285, pose: "arriba" }); e.objeto(c, (c) => { c.save(); c.translate(-260 * u, 0); e.caja(c, -330 - 100 * u, 300, 330, 1700, 10, "#4cc9f0"); c.restore(); }); confeti(c, 540, 1100, t, VUELVE - 0.2); confeti(c, 200, 1000, t, BACK); confeti(c, 880, 1000, t, BACK + 0.15); } sombra(c, 540, 1966, 150); const r = gente(c, SAMIR, { x: 540, suelo: 1960, alto: 720 - 50 * u, pose: "quieto", cara: u > 0 ? "susto" : "preocupado", mira: 0, giro: 0.05 * Math.sin(t * 24) * u, t, manoD: [640, 1660] }); vaso(c, r.manoD[0], r.manoD[1] + 30, 0.6, t, { cara: "risa", brazo: 1 }); if (k > 0) texto(c, 540, 700, "YOU CAME BACK!", 108, { color: "#ffe27a", contorno: "#1f1b3d", k: k * (1 + 0.03 * w), ang: -0.03 }); estallido(c, 540, 1100, 800, p.rango(t, GRITA, GRITA + 0.16), "#fff");
  });
}
