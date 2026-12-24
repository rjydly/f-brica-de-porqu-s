// «You walk in. Everybody saw it. Everybody. Even the plant.» Se giran la impresora, el jefe (con su espinaca en los dientes) y, muy despacio, la planta abre los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, JEFE, LOLA, espinaca, gente, impresora, manchado, oficina, planta, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "you@2", TODOS = f.en("everybody"), PLANTA = f.en("plant");
export function pinta(c, t) {
  const n = t > PLANTA - 0.75, u = p.rango(t, f.desde - 0.1, TODOS), w = Math.sin(t * 6), g = (T) => p.suaviza(p.rango(t, T, T + 0.2)), x = p.mezcla(-140, 250, u);
  if (n) { const k = p.suaviza(p.rango(t, PLANTA - 0.45, PLANTA)); p.pantalla(c, { x: 540, y: 1120, zoom: p.mezcla(1, 1.25, p.rango(t, PLANTA - 0.75, f.hasta + 0.3)) }, () => { oficina(c, t, { y: 1600 }); planta(c, 540, 1880, 1.75, t, { abre: k, mira: -0.9 * p.rango(t, PLANTA, PLANTA + 0.3) }); }); return; }
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.12], [TODOS, 1], [PLANTA, 1.08]])(t) }, () => {
    oficina(c, t, { y: 1560 }); impresora(c, 480, 1610, 0.84, t, { mira: p.mezcla(0.8, -0.9, g(TODOS)), boca: t > TODOS ? "o" : "raya" }); planta(c, 960, 1640, 0.7, t, { abre: 0 }); sombra(c, 830, 1866, 150); const r = gente(c, JEFE, { x: 830, suelo: 1860, alto: 860, pose: "quieto", cara: "contento", mira: p.mezcla(0.9, -0.9, g(TODOS + 0.15)), giro: 0.04 * w, t, manoI: t > TODOS + 0.3 ? [660, 1500 + 14 * w] : undefined }); espinaca(c, r); sombra(c, x, 1926, 160); manchado(c, BRUNO, { x, suelo: 1920, alto: 900, pose: u < 1 ? "camina" : "tiembla", cara: u < 1 ? "normal" : "susto", mira: 1, giro: 0.02 * w, t }, u < 1 ? { boca: "risa", mira: 1 } : null); const h = t > TODOS + 0.5 ? p.rebota(p.rango(t, TODOS + 0.5, TODOS + 0.7)) : 0; if (h > 0) { c.save(); c.translate(590, 1960 + 360 * (1 - h)); gente(c, LOLA, { x: 0, suelo: 560, alto: 940, pose: "quieto", cara: "duda", mira: -1, giro: 0.05 * w, t }); c.restore(); }
  });
}
