// «Now, grab a plastic box. A small one. In a big box, the heat just gets lost.» Cae una caja enorme, se encoge; en la grande, el calor se pierde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, gatet, caixa, calor, sombra, texto, polvo, rot } from "../comun.js";
const f = voz.frase(9);
export const empieza = "now@9", PLA = f.en("plastic"), PETITA = f.en("small"), GRAN = f.en("big"), PERD = f.en("lost");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GRAN - 0.3, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffc9a3", "#ffc096", 2040, "#d9906a"); const n = t > f.en("in") - 0.05;
    if (!n) { const y = p.mezcla(700, 2060, p.parte(p.rango(t, f.desde, PLA))), z = t > PETITA - 0.12 ? p.rebota(p.rango(t, PETITA - 0.12, PETITA + 0.15)) : 0, s = p.mezcla(1.25, 0.9, z); sombra(c, 690, 2066, 290 * s); caixa(c, 690, y, s, t, { porta: 0 }); for (const q of [-1, 1]) polvo(c, 690 + q * 300, 2060, 170, p.rango(t, PLA, PLA + 0.5), { dir: q }); sombra(c, 190, 2096, 130); const h = t > PETITA ? Math.abs(Math.sin((t - PETITA) * 8)) * 40 : 0; gatet(c, 190, 2090 - h, 0.95, t, { mira: 0.7, miraY: t < PLA ? -1 : -0.2, boca: t > PETITA ? "feliz" : "o" }); }
    else { const H = 900, y = 2080; e.objeto(c, (c) => { e.caja(c, 90, y - H, 900, H, 40, "#4fb3c8"); }); c.fillStyle = "#2f7f94"; c.beginPath(); c.roundRect(126, y - H + 36, 828, H - 72, 24); c.fill(); gatet(c, 280, y - 44, 0.85, t, { tremola: 1, boca: "mal", cejas: -0.9, mira: 0.6, miraY: -0.9 }); for (let i = 0; i < 6; i++) { const q = (t * 0.45 + i / 6) % 1; c.save(); c.globalAlpha *= Math.sin(q * 3.14); calor(c, 330 + 520 * q, 1800 - 480 * q + 30 * Math.sin(i * 2), t + i, { n: 1, alto: 40 }); c.restore(); } if (t > PERD - 0.1) texto(c, 760, 1400 + 14 * Math.sin(t * 5), "?", 200, { color: "#ffb36a", contorno: "#1f1b3d", k: entra(t, PERD - 0.1) }); }
    rot(c, t, [[PLA - 0.15, "PLASTIC box", "#8fdcff"], [PETITA - 0.1, "a SMALL one", "#8fe05c"], [GRAN - 0.15, "BIG box?"], [PERD - 0.15, "heat gets LOST", "#ff3b4e", "#fff"]]);
  });
}
