// «And not wait for the bloodhounds.» La puerta tiembla y se abre de golpe: tres sabuesos con chaleco asoman el hocico.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, gos, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "and@2", ESPERA = f.en("wait"), GOSSOS = f.en("bloodhounds");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GOSSOS, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > GOSSOS - 0.1, z = n ? 0 : 9 * Math.sin(t * 60), u = p.rebota(p.rango(t, GOSSOS - 0.1, GOSSOS + 0.15)); fondo(c, "#ffe0ae", "#ffd89c", 2020, "#c98a4c"); e.objeto(c, (c) => { e.caja(c, 170, 1010, 740, 1030, 16, "#fff6e4"); e.caja(c, 220, 1060, 640, 980, 8, "#2b3170"); }); if (n) { c.save(); c.beginPath(); c.rect(-100, 1064, 1400, 1300); c.clip(); gos(c, 420, 1700, 0.72, t, { mira: -1, abre: 0.3 }); gos(c, 700, 1780, 0.76, t + 0.6, { abre: 0.4 }); gos(c, 470, 2070, 0.95, t + 1.1, { abre: 0.5 + 0.3 * w }); c.restore(); } const W = n ? 640 * (1 - 0.84 * Math.min(1, u)) : 640; e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[220 + z, 1060], [220 + W + z, 1060 - (n ? 40 : 0)], [220 + W + z, 2040 + (n ? 40 : 0)], [220 + z, 2040]], 8), "#ff5c5c"); if (!n) e.bola(c, 780 + z, 1580, 34, "#ffd23f"); }); if (!n) ojos(c, 540 + z, 1450, 2, t, { boca: "o", cejas: -0.8 }); letrero(c, 540, 850, n ? "WOOF. police." : "knock knock", 126, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? GOSSOS - 0.05 : f.desde + 0.05), ang: 0.03 });
  });
}
