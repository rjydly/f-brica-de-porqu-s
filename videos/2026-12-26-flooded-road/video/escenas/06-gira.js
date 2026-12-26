// «The tires let go of the road. You turn the wheel. Nobody answers.» Las ruedas se despegan con flotador; Bruno gira el volante como un loco y no contesta nadie.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, bocadillo, entra, alVolante, BRU, lluvia, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "the@6", SUELTA = f.en("go"), VUELTA = f.en("turn"), NADIE = f.en("nobody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [SUELTA, 1.02], [VUELTA - 0.3, 1.03], [VUELTA - 0.25, 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < f.en("you") - 0.08) { const u = p.suaviza(p.rango(t, SUELTA - 0.35, SUELTA + 0.15)); c.fillStyle = "#c9a06c"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "rgba(255,240,215,0.35)"; for (let i = 0; i < 9; i++) { const x = ((i * 260 + t * 700) % 2300) - 500; p.ovalo(c, x, 900 + (i % 4) * 230, 90, 12); c.fill(); } c.fillStyle = "#565d78"; c.fillRect(-900, 1960, 2900, 900); c.fillStyle = "#ffe27a"; for (let i = 0; i < 5; i++) c.fillRect(-60 + i * 280, 2060, 160, 20); c.save(); c.translate(0, -230 * u + 12 * w * u); for (const [x, q] of [[290, 1], [790, -1]]) { e.objeto(c, (c) => { c.save(); c.translate(x, 1690); c.rotate(t * 1.5 * u); e.bola(c, 0, 0, 262, "#2f2e4c"); c.restore(); e.bola(c, x, 1690, 160, "#d6ddf0"); }); if (u > 0.3) { c.lineWidth = 60; c.strokeStyle = "#1f1b3d"; p.ovalo(c, x, 1790, 276, 60); c.stroke(); c.lineWidth = 42; for (let i = 0; i < 8; i++) { c.strokeStyle = i % 2 ? "#fff" : "#ff5c5c"; c.beginPath(); c.ellipse(x, 1790, 276, 60, 0, i * 0.785, i * 0.785 + 0.79); c.stroke(); } } ojos(c, x, 1660, 1.5, t, { boca: u > 0.4 ? "risa" : "raya", cejas: u > 0.4 ? 0 : 0.6, mira: q * 0.7, miraY: u > 0.3 ? -0.5 : 0.7 }); } c.restore(); if (t > SUELTA - 0.15) letrero(c, 540, 870, "bye, road", 130, { fondo: "#8fdcff", k: entra(t, SUELTA - 0.15), ang: -0.03 }); return; }
    alVolante(c, BRU, t, { fondoCol: "#9db7d6", giro: 2.4 * Math.sin(t * 5.5), cara: t > NADIE - 0.1 ? "susto" : "enfado", mira: 0.7 * Math.sin(t * 5) }); lluvia(c, t, 20); if (t > NADIE - 0.1) bocadillo(c, 540, 880, t > FIN - 0.45 ? "hello?" : "...", 130, entra(t, NADIE - 0.1), { ang: -0.03, lado: 1 });
  });
}
