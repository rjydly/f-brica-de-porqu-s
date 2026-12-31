// «A small one. With a cold.» La voz desconocida: pequeña y resfriada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, MINI, sombra, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "a@2", PETITA = f.en("small"), REFREDAT = f.en("cold");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fd6c4", "#86cdbb", 2060, "#5fa898"); const n = t > REFREDAT - 0.25; e.objeto(c, (c) => e.caja(c, 330, 1880, 420, 190, 30, "#2b2a45")); sombra(c, 540, 1886, 90); const a = n ? 0.1 * Math.sin(t * 20) * p.latido(t, REFREDAT + 0.15, 0.5) : 0; gente(c, MINI, { x: 540, suelo: 1880, alto: n ? 660 : 560, pose: n ? "boca" : "saluda", cara: n ? "ahogo" : "contento", tinte: ["#ff8a8a", 0.15], giro: a, t }); if (n) for (let i = 0; i < 5; i++) { const q = (t * 0.9 + i / 5) % 1; c.fillStyle = "rgba(143,220,255," + (1 - q) + ")"; p.circulo(c, 540 + (i % 2 ? 1 : -1) * (90 + 260 * q), 1490 + 40 * Math.sin(i * 2) + 90 * q, 15); c.fill(); } letrero(c, 540, 850, n ? "with a COLD" : "so SMALL", n ? 140 : 160, { fondo: "#fff", k: entra(t, n ? REFREDAT - 0.2 : PETITA - 0.1), ang: 0.03 });
  });
}
