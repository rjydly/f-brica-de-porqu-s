// «The firefighters walk in with a little machine. And it starts to scream.» El bombero entra con un aparato; la pantalla se pone roja y pita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, BOMBER, salo, gas, aparell, sombra, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "the@14", ENTREN = f.en("walk"), MAQUINA = f.en("machine"), CRIDA = f.en("scream");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CRIDA, 1.12], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    salo(c, t, { fosc: 0.3 }); const n = t > CRIDA - 0.15, u = p.llega(p.rango(t, ENTREN - 0.3, MAQUINA)), X = p.mezcla(1300, 700, u); gas(c, t, 0.32); if (n) { c.fillStyle = "rgba(255,59,78,0.16)"; c.fillRect(-900, -900, 2900, 3800); } sombra(c, X, 2126, 190); gente(c, BOMBER, { x: X, suelo: 2120, alto: 1000, pose: u < 1 ? "camina" : "quieto", cara: n ? "susto" : "listo", mira: -0.8, miraY: 0.3, t, manoI: [X - 220, 1660] }); aparell(c, X - 250, 1610, 1.25, t, n); if (n) for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; c.strokeStyle = "rgba(255,59,78," + (1 - q) + ")"; c.lineWidth = 16; p.circulo(c, X - 250, 1610, 190 + 260 * q); c.stroke(); } letrero(c, 540, 850, n ? "BEEEEEEP" : "a little MACHINE", n ? 150 : 108, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? CRIDA - 0.1 : MAQUINA - 0.3), ang: n ? 0.03 : -0.03 });
  });
}
