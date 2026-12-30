// «So there's no hole. Yet. But when there is one, don't wave.» La señal de prohibido saludar, junto al agujero; Bruno aprende.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, entra, bru, jardi, forat, sombra, letrero, prohibido } from "../comun.js";
const f = voz.frase(14);
export const empieza = "so@14", NO = f.en("no"), ENCARA = f.en("Yet"), SALUDIS = f.en("wave");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    jardi(c, t); const n = t > SALUDIS - 0.5; if (n) forat(c, 300, 2030, 210); sombra(c, 340, 2040, 170); if (!n) bru(c, { x: 340, suelo: 2030, alto: 920, pose: "quieto", cara: t > ENCARA ? "contento" : "triste", mira: 0.7, miraY: 0.6, t, manoD: [560, 1720] }); else { c.save(); c.beginPath(); c.rect(-900, -900, 2900, 2940); c.clip(); bru(c, { x: 300, suelo: 2160, alto: 800, pose: "quieto", cara: "listo", mira: 0.7, t }); c.restore(); } if (!n) { tira(c, [600, 1540, 640, 2010], 26, "#c98a5a"); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[580, 1960], [710, 1950], [700, 2060], [650, 2120], [600, 2070]], 16), "#8d95b3")); } else { const k = entra(t, SALUDIS - 0.45); c.save(); c.translate(780, 2040); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -18, -420, 36, 420, 8, "#c98a5a"); e.bola(c, 0, -540, 210, "#fff"); }); const a = 0.35 * Math.sin(t * 8); c.save(); c.translate(0, -490); c.rotate(a); tira(c, [0, 60, 0, 0], 60, "#ffd2b0"); e.objeto(c, (c) => e.bola(c, 0, -30, 56, "#ffd2b0")); for (let i = 0; i < 4; i++) tira(c, [-42 + i * 28, -60, -54 + i * 36, -128], 26, "#ffd2b0"); c.restore(); prohibido(c, 0, -540, 200, 1); c.restore(); } letrero(c, 540, 850, n ? "DON'T WAVE" : t > ENCARA - 0.1 ? "yet." : "NO hole", n ? 126 : 170, { fondo: n ? "#ff3b4e" : t > ENCARA - 0.1 ? "#ffd23f" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? SALUDIS - 0.2 : t > ENCARA - 0.1 ? ENCARA - 0.05 : NO - 0.1), ang: n ? -0.03 : 0.03 });
  });
}
