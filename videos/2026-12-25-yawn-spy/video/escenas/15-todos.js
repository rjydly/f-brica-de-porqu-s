// «Too late. Send this to someone, and tell them you’re watching.» Bostezan todos: Nora, el del periódico, el hipopótamo, el perro y la luna; al final, unos ojos en la oscuridad.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, PELOS, bosteza, bus, estallido, gente, hipo, ojos, perro, periodico } from "../comun.js";
const f = voz.frase(15);
export const empieza = "too@15", TARDE = f.en("late"), ENVIA = f.en("send"), MIRANDO = f.en("watching");
export function pinta(c, t) {
  const u = (i) => p.suaviza(p.rango(t, TARDE - 0.2 + i * 0.12, TARDE + 0.15 + i * 0.12)) * (0.88 + 0.12 * Math.sin(t * 5 + i)), n = t > MIRANDO - 0.3, w = Math.sin(t * 5), k = p.rango(t, MIRANDO - 0.3, MIRANDO);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.2], [ENVIA, 1], [f.hasta + 0.6, 1.07]])(t) }, () => {
    bus(c, t, { noche: 1 }); const L = u(2); e.objeto(c, (c) => { e.bola(c, 850, 900, 130, "#fff3b0"); e.pieza(c, (g) => p.ovalo(g, 850, 950, 20 + 20 * L, 6 + 46 * L), "#7a1f34"); ojos(c, 850, 870, 0.8, t, { boca: null, cierra: 1 }); }); hipo(c, 830, 1470, 0.86, t, u(1)); const q = gente(c, PELOS, { x: 210, suelo: 2020, alto: 940, pose: "quieto", cara: "dormido", giro: 0.04 * w, t }); bosteza(c, q, u(1.5)); const r = gente(c, NORA, { x: 520, suelo: 2180, alto: 1000, pose: "arriba", cara: "dormido", giro: 0.05 * w, t }); bosteza(c, r, u(0)); perro(c, 880, 1980, 0.72, t, u(3)); if (n) { c.save(); c.globalAlpha = 0.84 * k; c.fillStyle = "#0f0d28"; c.fillRect(-1600, -1200, 4800, 4400); c.restore(); for (const [x, y, s, i] of [[540, 1220, 2.4, 0], [230, 860, 1.0, 1], [850, 900, 1.2, 2], [210, 1640, 1.3, 3], [840, 1700, 1.0, 4], [520, 1850, 0.8, 5]]) { const z = p.rebota(p.rango(t, MIRANDO - 0.12 + i * 0.06, MIRANDO + 0.08 + i * 0.06)); if (z > 0.02) { c.save(); c.translate(x, y); c.scale(z, z); ojos(c, 0, 0, s, t + i * 0.7, { boca: null, mira: 0 }); c.restore(); } } }
  });
}
