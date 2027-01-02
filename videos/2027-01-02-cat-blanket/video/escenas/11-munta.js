// «Lift it off the ground. Turn the door away from the wind. Fill it with straw. Lid on.» Ladrillos, la caja gira de espaldas al viento, cae la paja, y la tapa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, NORAH, neu, pati, palla, caixa, sombra, rayas, rot } from "../comun.js";
const f = voz.frase(11);
export const empieza = "lift@11", AIXECA = f.en("Lift"), GIRA = f.en("Turn"), VENT = f.en("wind"), OMPLE = f.en("Fill"), TAPA = f.en("Lid");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TAPA - 0.3, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pati(c, t, { y: 1920 }); const a = p.rebota(p.rango(t, AIXECA, AIXECA + 0.35)), y = 2090 - 84 * a, v = t > GIRA - 0.2 && t < OMPLE - 0.2, gi = p.mezcla(-1, 1, p.suaviza(p.rango(t, GIRA, VENT - 0.05))), o = p.rango(t, OMPLE - 0.1, TAPA - 0.1), ta = p.parte(p.rango(t, TAPA - 0.2, TAPA + 0.02));
    sombra(c, 680, 2094, 320); if (a > 0) e.objeto(c, (c) => { for (const q of [-1, 1]) e.caja(c, 680 + q * 170 - 80, 2094 - 80 * Math.min(1, a), 160, 80 * Math.min(1, a) + 2, 12, "#d9694a"); });
    sombra(c, 240, 2100, 140); gente(c, NORAH, { x: 240, suelo: 2094, alto: 880, pose: "quieto", cara: t > TAPA ? "contento" : "listo", mira: 0.7, miraY: 0.3, t, manoD: [418, t > TAPA - 0.3 ? 1690 : 1800 - 40 * a] });
    caixa(c, 680, y, 1.0, t, { px: 90, gira: gi, tapa: t > TAPA - 0.5 ? 1 : 0, tapaY: 420 * (1 - ta), palla: o > 0.4, col: "#4fb3c8" }); if (t < TAPA - 0.05 && o > 0) { palla(c, 680, y - 366, 460 * Math.min(1, o * 2), 110 * o, t, { semilla: "dalt" }); for (let i = 0; i < 10; i++) { const q = (t * 1.6 + i / 10) % 1; c.strokeStyle = i % 2 ? "#ffd25a" : "#fff0b8"; c.lineWidth = 12; c.lineCap = "round"; const X = 520 + i * 34, Y = p.mezcla(1000, y - 400, q); c.beginPath(); c.moveTo(X, Y); c.lineTo(X + 34 * Math.cos(t * 6 + i), Y + 34 * Math.sin(t * 6 + i)); c.stroke(); } }
    if (t > GIRA - 0.2) rayas(c, t, { y0: 1180, y1: 1980, n: v ? 14 : 6, dir: 1, v: 2200, color: "rgba(255,255,255,0.6)" }); neu(c, t, { n: 50, vent: t > GIRA - 0.2 ? 500 : 30 });
    rot(c, t, [[AIXECA - 0.1, "1. lift it UP"], [GIRA - 0.1, "2. back to the WIND", "#8fdcff"], [OMPLE - 0.1, "3. STRAW in", "#ffd23f"], [TAPA - 0.1, "4. LID on", "#8fe05c"]]);
  });
}
