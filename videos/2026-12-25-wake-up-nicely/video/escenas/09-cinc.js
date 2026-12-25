// «And if they say, five more minutes, give them five. Krakatoa never did.» Bruno saca una mano con cinco dedos; el volcán, desde la puerta, con gorro de dormir, pone cara de pena.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PIJAMA, bocadillo, cama, cuarto, letrero, sombra, tira, volcan } from "../comun.js";
const f = voz.frase(9);
export const empieza = "and@9", CINCO = f.en("five"), DALE = f.en("give"), NUNCA = f.en("never");
export function pinta(c, t) {
  const n = t > f.en("krakatoa") - 0.12, k = t > CINCO - 0.25 ? p.rebota(p.rango(t, CINCO - 0.25, CINCO + 0.05)) : 0, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [CINCO, 1.06], [f.en("krakatoa") - 0.12, 1.1], [f.en("krakatoa"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    cuarto(c, t, { luz: 1 }); if (n) { e.objeto(c, (c) => { e.caja(c, 180, 860, 720, 1040, 20, "#a8703c"); e.caja(c, 220, 900, 640, 1000, 10, "#8a8fc8"); }); sombra(c, 540, 1960, 340); volcan(c, 540, 1950, 1.1, t, { boca: "mal", cejas: -0.9, mira: 0.3 * w, miraY: 0.7, pies: 1, gorro: 1, manos: [[-90, -60 + 8 * w], [90, -60 - 8 * w]] }); if (t > NUNCA - 0.15) letrero(c, 540, 830, "sorry, 1883", 108, { k: p.rebota(p.rango(t, NUNCA - 0.15, NUNCA + 0.05)), ang: -0.03 }); return; } const r = cama(c, PIJAMA, t, { x: 440, s: 1.1, cara: "dormido", giro: 0.015 * w }); void r; if (k > 0) { const x = 840, y = 1480 + 8 * w + 260 * (1 - Math.min(1, k)); e.objeto(c, (c) => { tira(c, [700, 1860, 840, 1800, x, y + 90], 90, "#8fb4ff"); c.save(); c.translate(x, y); c.rotate(0.08 * w); c.scale(k, k); for (const [a, l] of [[-0.62, 150], [-0.28, 185], [0.02, 195], [0.32, 180]]) tira(c, [Math.sin(a) * 40, -Math.cos(a) * 40, Math.sin(a) * l, -Math.cos(a) * l], 44, "#ffd2b0"); tira(c, [40, 30, 130, -20], 46, "#ffd2b0"); e.bola(c, 0, 10, 82, "#ffd2b0"); c.restore(); }); bocadillo(c, 520, 860, t > DALE ? "zzz" : "five more...", 108, k, { ang: -0.02 }); }
  });
}
