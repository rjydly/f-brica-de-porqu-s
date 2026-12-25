// «And if it bites, don’t play dead. Fight. Loudly. Go for the eyes and the nose.» Bruno, tumbado con una flor; se levanta furioso; en el caimán, dos dianas: ojos y morro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, caiman, estallido, gente, letrero, pantano, prohibido, rayos, sombra, tira } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", MUERTO = f.en("dead"), PELEA = f.en("fight"), OJOS = f.en("eyes"), MORRO = f.en("nose");
const diana = (c, x, y, r, k) => { if (k <= 0.02) return; c.save(); c.translate(x, y); c.scale(k, k); e.objeto(c, (c) => { e.bola(c, 0, 0, r, "#ff3b4e"); e.bola(c, 0, 0, r * 0.66, "#fff"); e.bola(c, 0, 0, r * 0.32, "#ff3b4e"); }); c.restore(); };
export function pinta(c, t) {
  const n = t > PELEA - 0.12, g = t > f.en("go") - 0.12, w = Math.sin(t * 16);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [MUERTO, 1.02], [PELEA, 1.08], [f.en("go") - 0.12, 1.12], [f.en("go"), 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!n) { pantano(c, t); gente(c, BRU, { x: 540, suelo: 1960, alto: 860, pose: "tumbado", cara: Math.sin(t * 5) > 0.5 ? "duda" : "dormido", t }); e.objeto(c, (c) => { tira(c, [540, 1700, 540, 1560 + 8 * Math.sin(t * 3)], 14, "#3f8f56"); for (let i = 0; i < 6; i++) e.bola(c, 540 + 34 * Math.cos(i * 1.05), 1540 + 34 * Math.sin(i * 1.05), 26, "#ff9ac6"); e.bola(c, 540, 1540, 24, "#ffd23f"); }); prohibido(c, 540, 1700, 270, t > MUERTO - 0.1 ? p.rebota(p.rango(t, MUERTO - 0.1, MUERTO + 0.1)) : 0); return; } if (!g) { rayos(c, t, "#ff9a7a", "#ff8c6a", 1500); gente(c, BRU, { x: 540 + 6 * w, suelo: 2330, alto: 1180, pose: "arriba", cara: t > f.en("loudly") - 0.15 ? "grito" : "enfado", mira: 0, giro: 0.08 * Math.sin(t * 11), t }); letrero(c, 540, 860, t > f.en("loudly") - 0.15 ? "AAAAAH!" : "FIGHT", 146, { fondo: "#ffd23f", k: 1 + 0.05 * w, ang: -0.04 }); return; } pantano(c, t); sombra(c, 420, 2010, 420); const k1 = p.rebota(p.rango(t, OJOS - 0.15, OJOS + 0.05)), k2 = p.rebota(p.rango(t, MORRO - 0.15, MORRO + 0.05)); caiman(c, 300, 2000, 1.1, t, { abre: 0.12, cejas: -0.9, mira: k2 > 0.5 ? 0.9 : 0, miraY: -0.2 }); diana(c, 615, 1650, 88, t > OJOS - 0.15 ? k1 : 0); diana(c, 940, 1745, 70, t > MORRO - 0.15 ? k2 : 0); estallido(c, 615, 1650, 250, p.rango(t, OJOS - 0.02, OJOS + 0.22), "#ffe04a"); estallido(c, 940, 1745, 230, p.rango(t, MORRO - 0.02, MORRO + 0.22), "#ffe04a"); if (t > OJOS - 0.15) letrero(c, 540, 870, t > MORRO - 0.15 ? "+ nose" : "eyes", 130, { fondo: "#fff", k: p.rebota(p.rango(t, t > MORRO - 0.15 ? MORRO - 0.15 : OJOS - 0.15, (t > MORRO - 0.15 ? MORRO - 0.15 : OJOS - 0.15) + 0.2)), ang: 0.03 });
  });
}
