// «Boom. Then silence.» Una nube de polvo al fondo; una rueda pasa rodando, sola.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, camp, roda, estallido, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "boom@13", SIL = f.en("silence");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const s = p.latido(t, f.desde + 0.1, 0.5); c.save(); c.translate(24 * s * Math.sin(t * 70), 14 * s * Math.cos(t * 61)); camp(c, t); const u = p.rango(t, f.desde, FIN + 1); for (let i = 0; i < 12; i++) { const q = p.llega(p.rango(t, f.desde - 0.05 + i * 0.03, f.desde + 1 + i * 0.05)), a = i * 0.55; c.fillStyle = ["#d9c2ae", "#c9ae98", "#e9d8c6"][i % 3]; p.circulo(c, 540 + 330 * q * Math.cos(a), 1340 - 60 * q + 150 * q * Math.sin(a), 60 + 150 * q); c.fill(); } estallido(c, 540, 1330, 460, p.rango(t, f.desde, f.desde + 0.5)); const q = p.rango(t, f.en("then") - 0.25, FIN + 0.5); roda(c, p.mezcla(180, 1000, q), 2000 - 90 * Math.abs(Math.sin(q * 9)) * (1 - q), 110, q * 12); c.restore(); const n = t > f.en("then") - 0.05; letrero(c, 540, 850, n ? "..." : "BOOM", n ? 150 : 220, { fondo: n ? "#fff" : "#ff8a1f", k: entra(t, n ? SIL - 0.15 : f.desde), ang: n ? 0.03 : -0.05 });
  });
}
