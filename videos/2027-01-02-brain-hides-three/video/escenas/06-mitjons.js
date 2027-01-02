// «Number two. Don't move. Feel your socks.» Dos pies quietos; los calcetines abren los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, mitjo, sombra, texto, rot } from "../comun.js";
const f = voz.frase(6);
export const empieza = "number@6", DOS = f.en("two"), QUIET = f.en("move"), SENT = f.en("Feel"), MITJO = f.en("socks");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SENT, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#a8c8ff", "#9dbffb", 1960, "#c98a5c"); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 540, 2070, 620, 120), "#7a5cff")); const d = t > SENT - 0.05, b = t > MITJO - 0.1 ? 0.5 : 0; for (const q of [-1, 1]) { sombra(c, 540 + q * 250, 2066, 250); mitjo(c, 540 + q * 196, 2056 - (d ? 0 : 5 * Math.sin(t * 4)), 0.9, t + q, { dir: q, cama: 1, cierra: d ? 0 : 1, boca: t > MITJO - 0.1 ? "risa" : d ? "o" : "raya", mira: q * -0.5, miraY: d ? -0.6 : 0, bra: b || null }); } if (d) for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -1.57 + q * (0.5 + i * 0.35), R0 = 330 + 14 * Math.sin(t * 9); c.strokeStyle = "#fff"; c.lineWidth = 16; c.lineCap = "round"; c.beginPath(); c.moveTo(540 + q * 196 + R0 * Math.cos(a), 1600 + R0 * Math.sin(a) * 0.9); c.lineTo(540 + q * 196 + (R0 + 60) * Math.cos(a), 1600 + (R0 + 60) * Math.sin(a) * 0.9); c.stroke(); }
    if (!d) for (let i = 0; i < 3; i++) { const z = (t * 0.7 + i / 3) % 1; c.save(); c.globalAlpha *= Math.sin(z * 3.14); texto(c, 900 + 50 * z, 1640 - 170 * z, "z", 80 + 60 * z, { color: "#fff", contorno: "#1f1b3d" }); c.restore(); }
    rot(c, t, [[DOS - 0.25, "#2", "#ff3b4e", "#fff"], [QUIET - 0.25, "DON'T move"], [SENT - 0.05, "feel your SOCKS", "#ffd23f"]]);
  });
}
