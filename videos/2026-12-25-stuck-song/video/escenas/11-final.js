// «No gum? Some people play the song to the end. Your brain hates unfinished business.» El cerebro, temblando ante un puzle con un hueco; pone la última pieza y se derrite de gusto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cerebro, confeti, fondo, letrero, ojos } from "../comun.js";
const f = voz.frase(11);
export const empieza = "no@11", FINAL = f.en("end"), ODIA = f.en("hates"), PENDIENTE = f.en("unfinished");
export function pinta(c, t) {
  const T = f.en("business"), u = p.suaviza(p.rango(t, PENDIENTE - 0.1, T)), n = t > T, w = Math.sin(t * 5), j = !n && t > f.en("your") - 0.1 ? 6 * Math.sin(t * 40) : 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [FINAL, 1.05], [ODIA, 1], [T, 1.07], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffe3a0", "#ffdb8c", 2600, "#ffe3a0"); e.objeto(c, (c) => e.caja(c, 120, 1430, 840, 520, 24, "#a8703c")); const cel = (i, j2) => [160 + i * 190, 1465 + j2 * 150]; const pieza = (c, x, y, col) => e.objeto(c, (c) => { e.caja(c, x, y, 190, 150, 12, col); e.bola(c, x + 190, y + 75, 26, col); }); for (let q = 0; q < 12; q++) { const i = q % 4, k = Math.floor(q / 4), T2 = f.desde + (FINAL - f.desde) * q / 12; if (q === 6 || t < T2) continue; const [x, y] = cel(i, k); pieza(c, x, y - 40 * (1 - p.rebota(p.rango(t, T2, T2 + 0.12))), ["#ff4f9a", "#ff86ba", "#ff6aaa"][(i + k) % 3]); } const [hx, hy] = cel(2, 1), px = p.mezcla(850, hx, u), py = p.mezcla(1080, hy, u); cerebro(c, 470 + j, 1150 + (n ? 14 * w : 0), 210, t, { boca: n ? "risa" : t > ODIA - 0.2 ? "mal" : "raya", cejas: n ? 0 : -0.8, cierra: n ? 1 : 0, mira: 0.7, miraY: 0.5, brazos: [[-1.35, n ? -0.6 : 0.5], [(px + 95 - 470) / 210, (py + 20 - 1150) / 210]] }); if (t > f.en("your") - 0.2 || u > 0) pieza(c, px, py, "#ffd23f"); if (n) ojos(c, hx + 95, hy + 70, 0.55, t, { boca: "feliz" }); confeti(c, 640, 1500, t, T, { n: 30 }); if (t > FINAL - 0.2 && t < f.en("your") - 0.1) letrero(c, 540, 850, "ta-daaa", 116, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, FINAL - 0.2, FINAL)), ang: -0.03 }); else if (n) letrero(c, 540, 850, "aaaah", 124, { k: p.rebota(p.rango(t, T, T + 0.15)), ang: 0.03 });
  });
}
