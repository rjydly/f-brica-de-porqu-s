// «I know. You want to pull them off. That's exactly what the electricity wants.» La corriente, con servilleta y cubiertos, espera en una mesa puesta para dos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, rayos, entra, rayo, LOL, TEU, enxampat, sombra, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "i@2", TIRAR = f.en("pull"), VOL = f.en("wants");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [TIRAR, 1.05], [VOL, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("that's") - 0.05; if (!n) { rayos(c, t * 1.6, "#ffd6e6", "#ffc4dc", 1500); const q = 40 * Math.sin(t * 8); sombra(c, 340, 2046, 180); sombra(c, 740, 2046, 180); enxampat(c, t, TEU, { x: 770 - q * 0.2, suelo: 2040, alto: 960, manoI: [590, 1580], manoD: [930, 1480 + q] }); gente(c, LOL, { x: 330 - q * 0.6, suelo: 2040, alto: 960, pose: "quieto", cara: "enfado", mira: 0.6, giro: -0.1 - q * 0.002, t, manoD: [560, 1560] }); letrero(c, 540, 850, "I know, I know", 116, { k: entra(t, f.desde + 0.05), ang: 0.03 }); return; } fondo(c, "#5a3f8f", "#523a84", 2060, "#3a2a66"); rayo(c, 520, 1900, 1.35, t, { boca: "risa", cejas: 0.8, miraY: 0.6, mira: 0.7 * w, ang: 0.03 * w, brazos: [[-270, -170 + 40 * Math.max(0, w)], [330, -170 + 40 * Math.max(0, -w)]] }); e.objeto(c, (c) => { for (const [x, d] of [[180, Math.max(0, w)], [930, Math.max(0, -w)]]) { const Y = 1490 + 50 * d; e.caja(c, x - 12, Y, 24, 190, 10, "#dfe6f2"); if (x < 500) for (const q of [-30, 0, 30]) e.caja(c, x + q - 7, Y - 90, 14, 100, 6, "#dfe6f2"); else e.caja(c, x - 22, Y - 110, 44, 130, 20, "#dfe6f2"); } e.pieza(c, (g) => p.ovalo(g, 540, 1950, 620, 130), "#fff"); }); [["YOU", 300, "#ffd23f"], ["FRIEND", 780, "#5cc0ff"]].forEach(([s, x, col], i) => { const k = entra(t, f.en("that's") + 0.1 + i * 0.2); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, x, 1940, 170, 44), "#eef2fb")); letrero(c, x, 1900 - 8 * Math.abs(w), s, 74, { fondo: col, k }); }); letrero(c, 540, 850, "table for 2!", 136, { fondo: "#ffd23f", k: entra(t, VOL - 0.25), ang: -0.03 });
  });
}
