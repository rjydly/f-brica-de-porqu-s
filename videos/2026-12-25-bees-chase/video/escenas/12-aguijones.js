// «Then get the stingers out. Fast. How you do it doesn’t matter. Fast does.» Bruno se arranca aguijones a toda velocidad y salen volando como dardos; una abeja saca tarjetas con números.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, abeja, estallido, gente, rayos, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "then@12", RAPIDO = f.en("fast"), IGUAL = f.en("matter");
export function pinta(c, t) {
  const v = 13, q = t * v, m = Math.floor(q / Math.PI), lado = m % 2 ? 1 : -1, g = Math.abs(Math.sin(q)), ya = t > RAPIDO - 0.2, fr = f.hasta - 0.45;
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1.14], [RAPIDO, 1.04], [IGUAL, 1.08], [f.hasta + 0.4, 1.2]])(t) }, () => {
    rayos(c, t, "#ff8f5c", "#ff9c6e"); const P = [[-88, 1500], [84, 1540], [-60, 1660], [60, 1450], [10, 1600]]; const r = gente(c, BRUNO, { x: 540, suelo: 1980, alto: 1040, pose: "quieto", cara: ya ? "dolor" : "susto", mira: 0.8 * lado * -1, miraY: 0.5, giro: 0.04 * Math.sin(q), t, ...(ya ? (lado > 0 ? { manoD: [600 + 190 * (1 - g), 1500 - 90 * (1 - g)] } : { manoI: [480 - 190 * (1 - g), 1500 - 90 * (1 - g)] }) : {}) }); const n = ya ? Math.floor((t - RAPIDO + 0.2) / 0.5) : 0; e.objeto(c, (c) => P.forEach(([a, b], i) => { if (i < n) return; e.pieza(c, (h) => p.poligonoRedondo(h, [[540 + a - 12, b - 60], [540 + a + 12, b - 60], [540 + a, b + 14]], 3), "#4a4a63", { grosor: 7 }); e.bola(c, 540 + a, b - 66, 17, "#ffc93c", { grosor: 6 }); })); if (ya) for (let i = 0; i < 6; i++) { const u = (t * 1.7 + i / 6) % 1, d = i % 2 ? 1 : -1; c.save(); c.translate(540 + d * (140 + 620 * u), 1440 - 420 * u + 500 * u * u); c.rotate(t * 12 * d); c.globalAlpha = 1 - u * u; e.objeto(c, (c) => e.pieza(c, (h) => p.poligonoRedondo(h, [[-13, -34], [13, -34], [0, 44]], 3), "#4a4a63", { grosor: 7 })); c.restore(); } abeja(c, 880, 880, 1.2, t, { dir: -1, boca: ya ? "risa" : "raya", cejas: 0 }); for (const T of [RAPIDO, fr]) if (t > T - 0.05 && t < T + 0.75) texto(c, 440, 760, "FAST!", 220, { color: "#ffe27a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, T - 0.05, T + 0.1)), ang: -0.07 + 0.03 * Math.sin(t * 20) }); estallido(c, 540, 1500, 500, p.rango(t, RAPIDO, RAPIDO + 0.18), "#fff");
  });
}
