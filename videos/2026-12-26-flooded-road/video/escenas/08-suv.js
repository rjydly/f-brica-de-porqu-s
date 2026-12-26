// «But my car is big. Sure. Two feet of rushing water takes trucks too.» Un 4x4 cuadrado saca músculo; la corriente se lo lleva con un patito encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, bocadillo, entra, lluvia, cielo, corriente, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "but@8", GRANDE = f.en("big"), DOS = f.en("two"), CAMION = f.en("trucks");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [GRANDE, 1.02], [DOS - 0.1, 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, DOS + 0.1, FIN + 0.3), n = t > DOS, x = 520 + 900 * u * u, y = 1850 - 70 * p.suaviza(p.rango(t, DOS, DOS + 0.5)) + 14 * w * (n ? 1 : 0); cielo(c, t); lluvia(c, t); c.fillStyle = "#565d78"; c.fillRect(-900, 1850, 2900, 900);
    c.save(); c.translate(x, y); c.rotate(n ? 0.12 * Math.sin(t * 3.4) : 0.01 * Math.sin(t * 20)); e.objeto(c, (c) => { if (!n) for (const q of [-1, 1]) { tira(c, [q * 360, -330, q * 500, -340, q * 470, -560 - 16 * w], 84, "#5a7ad8"); e.bola(c, q * 448, -430, 60, "#5a7ad8"); e.bola(c, q * 465, -590 - 16 * w, 52, "#fff"); } e.caja(c, -330, -640, 600, 330, 50, "#5a7ad8"); e.caja(c, -280, -600, 240, 200, 24, "#dff3ff"); e.caja(c, -10, -600, 230, 200, 24, "#dff3ff"); e.caja(c, -400, -390, 800, 280, 50, "#5a7ad8"); e.caja(c, -430, -190, 860, 60, 20, "#c9cfe0"); for (const q of [-240, 240]) { e.bola(c, q, -110, 124, "#2b2a45"); e.bola(c, q, -110, 58, "#c9cfe0"); } }); ojos(c, 0, -290, 1.35, t, { boca: n ? "o" : "risa", cejas: n ? -0.9 : 0.9, mira: n ? 0.8 : 0.4 }); if (n) e.objeto(c, (c) => { e.bola(c, -60, -690, 56, "#ffd23f"); e.bola(c, -20, -756, 38, "#ffd23f"); e.pieza(c, (g) => p.poligono(g, [[12, -770], [62, -756], [12, -740]]), "#ff8a3d"); }); c.restore();
    corriente(c, p.mezcla(2300, 1700, p.suaviza(p.rango(t, f.en("sure") + 0.1, DOS + 0.3))), t, { op: 0.88, v: 1.3 }); if (n) letrero(c, 540, 860, t > CAMION - 0.2 ? "SUVs. Trucks. Bye." : "2 feet", t > CAMION - 0.2 ? 96 : 150, { fondo: "#ffd23f", k: entra(t, t > CAMION - 0.2 ? CAMION - 0.2 : DOS), ang: -0.03 }); else bocadillo(c, 540, 880, "I'm BIG", 130, entra(t, GRANDE - 0.2), { ang: 0.02, lado: 1 });
  });
}
