// «Don’t touch your phone.» Cuatro golpes: cada palabra cae como un cartel y aplasta un poco más el móvil.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TINTES, movil, texto, tiembla } from "../comun.js";
const f = voz.frase(14);
export const empieza = "don't@14", CAEN = [f.en("don't") + 0.02, f.en("touch"), f.en("your"), f.en("phone")];
const D = ["DON'T", "TOUCH", "YOUR", "PHONE"];
export function pinta(c, t) {
  const n = CAEN.filter((T) => t >= T).length, [dx, dy] = tiembla(t, CAEN[Math.max(0, n - 1)], 0.3, 22);
  p.pantalla(c, { x: 540 + dx, y: 960 + dy, zoom: 1 + 0.025 * n }, () => {
    e.fondo(c, { rayos: t * 6 });
    // el móvil tiembla abajo; cada palabra lo aplasta un poco y la última lo deja como una oblea
    const alto = [260, 215, 170, 120, 34][n], k = p.latido(t, CAEN[Math.max(0, n - 1)] + 0.05, 0.2), z = 8 * Math.sin(t * 60);
    c.fillStyle = "rgba(31,27,61,0.35)"; p.ovalo(c, 540, 1700, 330, 40); c.fill();
    c.save(); c.translate(540 + z, 1690 - alto / 2); c.scale(1 + 0.3 * n + 0.1 * k, alto / 260); e.objeto(c, (c) => movil(c, 0, 0, 260, 0, { llama: n < 4 ? 1 : 0 })); c.restore();
    for (let i = 0; i < 4; i++) { const u = p.parte(p.rango(t, CAEN[i] - 0.13, CAEN[i])); if (u <= 0) break; const s = p.mezcla(2.3, 1, u) * (1 + 0.05 * p.latido(t, CAEN[i] + 0.06, 0.16)); c.save(); c.globalAlpha = Math.min(1, u * 1.6); c.translate(540, 690 + i * 226); c.rotate([-0.04, 0.035, -0.03, 0.03][i]); c.scale(s, s); e.objeto(c, (c) => { e.caja(c, -370, -100, 740, 200, 36, TINTES[i]); texto(c, 0, 6, D[i], 148, { color: "#ffffff", contorno: "#1f1b3d" }); }); c.restore(); }
  });
}
