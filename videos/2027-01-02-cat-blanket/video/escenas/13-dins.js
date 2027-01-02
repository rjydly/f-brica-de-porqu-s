// «Midnight. Two little eyes. One paw. And it's in.» Dos ojos en la oscuridad, una pata, y dentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, gatCap, gatVa, neu, pati, caixa, calor, sombra, corazones, rot } from "../comun.js";
const f = voz.frase(13);
export const empieza = "midnight@13", MITJA = f.en("Midnight"), ULLS = f.en("eyes"), POTA = f.en("paw"), DINS = f.en("in");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DINS, 1.02], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pati(c, t, { y: 1900 }); c.fillStyle = "rgba(20,18,60,0.45)"; c.fillRect(-900, -900, 2900, 3900); const d = t > DINS - 0.1, u = p.suaviza(p.rango(t, ULLS + 0.1, DINS - 0.1)), X = p.mezcla(150, 470, u); sombra(c, 720, 2080, 320);
    caixa(c, 720, 2070, 1.05, t, { palla: 1, neuT: 1, dins: d ? (c) => gatCap(c, 0, -160 + 120 * (1 - p.rebota(p.rango(t, DINS - 0.1, DINS + 0.15))), 0.7, t, { boca: "feliz", cierra: t > DINS + 0.45 ? 1 : 0 }) : undefined });
    if (!d) { const k = p.rango(t, POTA - 0.5, POTA - 0.1); if (k > 0) { c.save(); c.globalAlpha *= k; gatVa(c, X, 2100, 0.9, t, { boca: "raya", mira: 0.9 }); c.restore(); } if (t > ULLS - 0.15 && k < 1) { c.save(); c.globalAlpha *= 1 - k; const z = entra(t, ULLS - 0.15); for (const q of [-1, 1]) { e.bola(c, X + 142 + q * 50, 1860, 36 * z, "#ffe98a"); c.fillStyle = "#1f1b3d"; p.ovalo(c, X + 148 + q * 50, 1860, 9 * z, 25 * z); c.fill(); } c.restore(); } for (let i = 0; i < 4; i++) { const x = 60 + i * 110; if (x < X - 120) { c.fillStyle = "#9fb0e0"; p.ovalo(c, x, 2130 + (i % 2) * 22, 20, 13); c.fill(); } } } else { corazones(c, 720, 1560, t, { n: 5, ancho: 460, alto: 300, desde: DINS }); calor(c, 720, 1580, t, { n: 3, alto: 130 }); }
    neu(c, t, { n: 50 }); rot(c, t, [[MITJA, "MIDNIGHT", "#1f1b3d", "#ffd23f"], [ULLS - 0.1, "two EYES"], [POTA - 0.1, "one PAW"], [DINS - 0.05, "IT'S IN!", "#8fe05c"]]);
  });
}
