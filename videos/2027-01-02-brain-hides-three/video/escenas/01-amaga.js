// «Your brain is hiding three things from you. Right now.» El cerebro, pillado por una linterna, esconde tres bultos bajo una sábana.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, cervell, tela, sombra, rot } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, AMAGA = f.en("hiding"), TRES = f.en("three"), ARA = f.en("Right");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [ARA, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#3a2f73"; c.fillRect(-900, -900, 2900, 3900); c.fillStyle = "#4a3d8a"; for (let i = 0; i < 9; i++) c.fillRect(i * 150 - 90, -900, 70, 2900); c.fillStyle = "#2b2358"; c.fillRect(-900, 2010, 2900, 1200);
    const o = 24 * Math.sin(t * 2.6); c.fillStyle = "rgba(255,244,190,0.3)"; p.ovalo(c, 540 + o, 1640, 520, 560); c.fill(); c.fillStyle = "rgba(255,244,190,0.25)"; p.ovalo(c, 540 + o, 1640, 430, 470); c.fill();
    [[195, 1], [885, 3], [540, 2]].forEach(([X, n]) => { const T = TRES - 0.05 + (n - 1) * 0.13; tela(c, X, n === 2 ? 1990 : 2060, 370, (n === 2 ? 760 : 700) * (1 + 0.08 * p.latido(t, T, 0.3)), t, n, entra(t, T)); });
    const u = t > ARA ? 46 * Math.abs(Math.sin((t - ARA) * 11)) * Math.max(0, 1 - (t - ARA) * 1.4) : 0; sombra(c, 540, 2110, 180); cervell(c, 540, 2100 - u, 0.95, t, { boca: t > ARA ? "o" : "raya", mira: t > ARA ? 0 : Math.sin(t * 4), cejas: -0.8, sua: 1, mI: [-300, -330 + 8 * Math.sin(t * 9)], mD: [300, -330 - 8 * Math.sin(t * 9)] });
    rot(c, t, [[0.06, "your BRAIN"], [AMAGA - 0.1, "is HIDING", "#ffd23f"], [TRES - 0.1, "3 THINGS", "#ff3b4e", "#fff"], [ARA, "RIGHT NOW", "#8fe05c"]]);
  });
}
