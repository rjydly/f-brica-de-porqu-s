// «Because something is coming down outside. It looks like sand. It's called fallout, and it's radioactive.» Fuera caen granos sobre los coches; de cerca, tienen muy mala cara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, COL, coche, gra, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "because@9", SORRA = f.en("sand"), FALLOUT = f.en("fallout"), RADIO = f.en("radioactive");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [SORRA, 1.06], [FALLOUT - 0.3, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("it's") - 0.1; c.fillStyle = n ? "#6a5fb8" : "#8f86c8"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = n ? "#6156ad" : "#867dc0"; for (let i = 0; i < 5; i++) { p.nube(c, -100 + i * 320 + 24 * Math.sin(t + i), 660 + (i % 2) * 90, 420, 170); c.fill(); } if (!n) { c.fillStyle = "#5a5f82"; c.fillRect(-900, 1760, 2900, 1400); for (const [x, y, s, col, d] of [[230, 1800, 0.55, "#ffd23f", 0], [840, 1840, 0.6, "#ff9ec2", 1], [500, 2030, 0.85, COL, 2]]) coche(c, x, y, s, t + d, { col, boca: "o", cejas: -0.8, mira: 0, miraY: -1 }); const q = p.azar("sorra"); for (let i = 0; i < 90; i++) { const x = q.entre(-60, 1140), v = q.entre(260, 420), y = 560 + ((q() * 1600 + (t - f.desde) * v) % 1500); c.fillStyle = i % 3 ? "#e6ee8a" : "#c5e84a"; p.circulo(c, x + 14 * Math.sin(t * 2 + i), y, q.entre(7, 14)); c.fill(); } } else { for (const [x, y, R, d] of [[540, 1500, 250, 0], [210, 1220, 110, 1], [880, 1200, 120, 2], [200, 1850, 130, 3], [890, 1840, 120, 4]]) { const k = p.rebota(p.rango(t, f.en("it's") - 0.1 + d * 0.07, f.en("it's") + 0.2 + d * 0.07)) * (t > f.en("it's") - 0.1 + d * 0.07 ? 1 : 0); if (k > 0) { if (!d && t > RADIO - 0.3) { for (const [q, l] of [[390, "#7f74d0"], [320, "#a99cf0"]]) { c.fillStyle = l; p.circulo(c, x, y + 20 * Math.sin(t * 3), q + 24 * w); c.fill(); } } gra(c, x, y + 20 * Math.sin(t * 3 + d), R * k, t + d, { boca: d ? "raya" : "risa" }); } } } letrero(c, 540, 850, n ? (t > RADIO - 0.3 ? "radioactive" : "FALLOUT") : "sand?", n ? 136 : 140, { fondo: n ? "#c5e84a" : "#fff", k: entra(t, n ? (t > RADIO - 0.3 ? RADIO - 0.3 : FALLOUT - 0.2) : SORRA - 0.15), ang: -0.03 });
  });
}
