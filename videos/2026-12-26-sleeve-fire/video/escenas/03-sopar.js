// «But a fire eats air. And when you run, you're serving it dinner.» La llama, con babero y cubiertos, recibe platos de aire uno tras otro y crece con cada bocado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, llama, babero, plato, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", COME = f.en("eats"), CORRES = f.en("run"), CENA = f.en("dinner");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [COME, 1.03], [CORRES, 1], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = p.rango(t, COME - 0.2, FIN + 0.2), h = 620 + 260 * n + 30 * Math.abs(Math.sin(t * 8)), m = Math.sin(t * 8) > 0; rayos(c, t, "#ffb27a", "#ffa566", 1500); e.objeto(c, (c) => { e.caja(c, -200, 1990, 1480, 90, 20, "#8a4a2c"); e.caja(c, -200, 2060, 1480, 800, 0, "#a8613a"); }); llama(c, 540, 1995, h, t, { boca: m ? "o" : "risa", cejas: 0.4, mira: 0.6 * w, ancho: 1.05 }); babero(c, 540, 1995 - h * 0.12, h / 640); for (const q of [-1, 1]) { const Y = 1800 - 60 * Math.abs(Math.sin(t * 8 + q)); e.objeto(c, (c) => { c.save(); c.translate(540 + q * (h * 0.52 + 60), Y); c.rotate(q * 0.16); e.caja(c, -14, -60, 28, 230, 10, "#dfe6f2"); if (q < 0) for (const j of [-34, 0, 34]) e.caja(c, j - 8, -170, 16, 120, 6, "#dfe6f2"); else e.caja(c, -14, -210, 50, 170, 22, "#dfe6f2"); c.restore(); }); e.objeto(c, (c) => e.bola(c, 540 + q * (h * 0.52 + 66), Y + 90, 46, "#fff")); }
    for (let i = 0; i < 4; i++) { const T = CORRES - 0.2 + i * 0.42, u = p.rango(t, T, T + 0.5); if (u > 0 && u < 1) { c.save(); c.globalAlpha = Math.min(1, (1 - u) * 5); plato(c, p.mezcla(1200, 560, p.llega(u)), 1650 - 60 * Math.sin(u * 3.1), 1.05 - 0.4 * u, t); c.restore(); } } if (t > COME - 0.15) letrero(c, 540, 850, t > CENA - 0.25 ? "dinner is served" : "favorite food: air", t > CENA - 0.25 ? 100 : 92, { fondo: "#fff", k: entra(t, t > CENA - 0.25 ? CENA - 0.25 : COME - 0.15), ang: -0.03 });
  });
}
