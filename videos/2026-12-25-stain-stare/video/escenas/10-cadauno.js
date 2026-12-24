// «But everybody else has one too. On themselves.» Clac, clac, clac: se enciende un foco sobre cada persona; todos miran solo su propio charco de luz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, JEFE, LOLA, SAMIR, espinaca, foco, gente, haz, manchado, oficina, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "but@10", OTROS = f.en("everybody"), MISMOS = f.en("themselves");
export function pinta(c, t) {
  const P = [[190, 1560, SAMIR, 620], [540, 1520, IRIS, 600], [890, 1570, JEFE, 630], [250, 2010, BRUNO, 760], [810, 2020, LOLA, 750]], T = [OTROS, OTROS + 0.22, OTROS + 0.44, 0, OTROS + 0.66], w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.22], [OTROS, 1.08], [MISMOS, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    oficina(c, t, { y: 1380 }); c.fillStyle = "rgba(20,16,50,0.72)"; c.fillRect(-1600, -1200, 4800, 4400); P.forEach(([x, y, q, alto], i) => { const on = t > T[i], y0 = i < 3 ? 800 : 1010 + 0 * i; if (on && i < 3) haz(c, x, y0, x, y, 56, 150, 0.45); }); P.forEach(([x, y, q, alto], i) => { const on = t > T[i], o = { x, suelo: y, alto, pose: i === 0 && on ? "cabeza" : "quieto", cara: on ? (i === 3 ? "susto" : "preocupado") : "normal", mira: on ? (i === 3 ? Math.sin(t * 5) : 0) : i % 2 ? 1 : -1, miraY: on && i !== 3 ? 1 : 0, giro: 0.05 * Math.sin(t * 4 + i), t: t + i }; if (i > 2) { if (on) haz(c, x, 200, x, y, 70, 190, 0.32); } sombra(c, x, y + 5, alto * 0.18); if (i === 3) manchado(c, q, o, { boca: "o", mira: w, s: 0.62 }); else { const r = gente(c, q, o); if (i === 2) espinaca(c, r); } }); P.slice(0, 3).forEach(([x, y], i) => { const k = t > T[i] - 0.15 ? p.rebota(p.rango(t, T[i] - 0.15, T[i] + 0.03)) : 0; if (k > 0) foco(c, x, i < 3 ? 800 - 200 * (1 - k) : 1150, 0.46 * k, t, { mira: 0 }); });
  });
}
