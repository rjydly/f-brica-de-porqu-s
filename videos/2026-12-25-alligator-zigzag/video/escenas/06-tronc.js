// «But honestly? It almost never runs after people. Its plan is better. It waits in the water, pretending to be a log.» El caimán, en una hamaca; luego, el tronco con ojos en el agua silba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { caiman, letrero, pantano, sombra, texto, tira, tronco } from "../comun.js";
const f = voz.frase(6);
export const empieza = "but@6", CASI = f.en("never"), PLAN = f.en("plan"), ESPERA = f.en("waits"), TRONCO = f.en("log");
export function pinta(c, t) {
  const n = t > f.en("it", 2) - 0.12, w = Math.sin(t * 2.4);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [CASI, 1.02], [PLAN, 1.06], [ESPERA, 1], [TRONCO, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    if (!n) { pantano(c, t); e.objeto(c, (c) => { for (const x of [70, 1010]) e.caja(c, x - 34, 1090, 68, 900, 20, "#8a5a34"); }); c.save(); c.translate(540, 1180); c.rotate(0.05 * w); c.translate(-540, -1180); caiman(c, 400, 1830, 0.95, t, { abre: 0.14, cejas: -0.3, mira: 0.2 * w }); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(90, 1330); g.quadraticCurveTo(300, 1990, 560, 1960); g.quadraticCurveTo(840, 1960, 990, 1330); g.quadraticCurveTo(860, 1800, 540, 1790); g.quadraticCurveTo(230, 1800, 90, 1330); g.closePath(); }, "#ff9ac6")); c.restore(); letrero(c, 540, 880, t > PLAN - 0.2 ? "plan B" : "run? me?", 130, { fondo: t > PLAN - 0.2 ? "#ffd23f" : "#fff", k: p.rebota(p.rango(t, t > PLAN - 0.2 ? PLAN - 0.2 : CASI - 0.2, (t > PLAN - 0.2 ? PLAN - 0.2 : CASI - 0.2) + 0.2)), ang: -0.03 }); return; } pantano(c, t, { agua: 1, y: 1560 }); tronco(c, 520, 1820, 1.1, t, { mira: 0.9 * Math.sin(t * 1.8) }); for (let i = 0; i < 2; i++) { const q = (t * 0.6 + i / 2) % 1; c.globalAlpha = 1 - q; texto(c, 850 + 60 * q, 1560 - 200 * q, "la", 70, { color: "#fff", contorno: "#1f1b3d" }); } c.globalAlpha = 1; if (t > TRONCO - 0.25) { e.objeto(c, (c) => tira(c, [330, 1500, 330, 1730], 20, "#8a5a34")); letrero(c, 330, 1440, "log", 120, { fondo: "#ffe0b8", k: p.rebota(p.rango(t, TRONCO - 0.25, TRONCO - 0.05)), ang: -0.04 }); } void sombra;
  });
}
