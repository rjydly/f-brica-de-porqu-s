// «Minute one. You scream. Minute two. You get bored of screaming.» Minuto uno: cae gritando. Minuto dos: cae aburrido, tumbado, mirando el móvil del aburrimiento.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bru, tunel, minut, rayas, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "minute@4", CRIDES = f.en("scream"), DOS = f.en("two"), AVORRIT = f.en("bored");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DOS, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > DOS - 0.25; tunel(c, t, t * 2600); rayas(c, 0, { n: 0 }); c.strokeStyle = "rgba(255,255,255,0.4)"; c.lineCap = "round"; for (let i = 0; i < 9; i++) { const y = 2400 - ((t * 2900 + i * 311) % 2300); c.lineWidth = 6 + i % 3 * 3; c.beginPath(); c.moveTo(210 + i * 84, y); c.lineTo(210 + i * 84, y + 190); c.stroke(); } const b = 22 * Math.sin(t * 5); if (n) { bru(c, { x: 540, suelo: 2030 + b * 0.5, alto: 860, pose: "piensa", cara: "dormido", mira: -0.4, giro: 0.1 * Math.sin(t * 1.4), t }); } else bru(c, { x: 540 + 10 * Math.sin(t * 13), suelo: 2030 + b, alto: 860, pose: "arriba", cara: "grito", giro: 0.14 * Math.sin(t * 7), t }); minut(c, 250, 1180, n ? 2 : 1, t, entra(t, n ? DOS - 0.2 : f.desde + 0.05)); letrero(c, 540, 850, n ? "...bored" : "AAAAAH", n ? 156 : 170, { fondo: n ? "#fff" : "#ff3b4e", color: n ? undefined : "#fff", k: entra(t, n ? AVORRIT - 0.2 : CRIDES - 0.15), ang: n ? 0.03 : -0.05 });
  });
}
