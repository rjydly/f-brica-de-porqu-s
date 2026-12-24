// «Your kitchen smells like rotten eggs. Never touch the light switch.» A oscuras, la nube sale de los fogones y le envuelve la nariz a Nora; su dedo va al interruptor y cae el prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, cocina, gas, prohibido, sombra, tiembla, tufo } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, HUEVOS = f.en("rotten"), NUNCA = f.en("never"), BOTON = f.en("switch");
export function pinta(c, t) {
  const z = p.suaviza(p.rango(t, NUNCA - 0.1, BOTON - 0.1)), k = t > NUNCA + 0.2, [dx, dy] = tiembla(t, NUNCA + 0.2, 0.35, 18), w = Math.sin(t * 9), va = p.suaviza(p.rango(t, HUEVOS + 0.5, NUNCA + 0.15));
  p.pantalla(c, { x: p.mezcla(520, 700, z) + dx, y: p.mezcla(1030, 1010, z) + dy, zoom: p.recorrido([[0, 1.12], [HUEVOS, 1.02], [NUNCA, 1.05], [BOTON, 1.32], [f.hasta + 0.3, 1.36]])(t) }, () => {
    cocina(c, t); gas(c, 640, 1000 - 20 * w, 0.5 + 0.35 * p.rango(t, 0, HUEVOS), t, { boca: t < NUNCA ? "risa" : "feliz", mira: t < NUNCA ? -1 : 1 }); tufo(c, 640, 1080, t, { n: 5 });
    sombra(c, 330, 1806, 200); e.objeto(c, (c) => p.persona(c, e, { x: p.mezcla(330, 660, va), suelo: 1800, alto: 960, quien: NORA, pose: va > 0.02 && va < 0.98 ? "camina" : "quieto", cara: k ? "susto" : t < HUEVOS - 0.2 ? "duda" : "ahogo", mira: 1, giro: va < 0.05 ? 0.04 * w : 0, t, ritmo: 1.6, manoI: va < 0.05 ? [330 - 40, 1130] : undefined, manoD: va > 0.6 ? [890 - (k ? 40 : 0), 1090] : undefined }));
    for (let i = 0; i < 3; i++) { const u = p.rebota(p.rango(t, HUEVOS + i * 0.14, HUEVOS + 0.2 + i * 0.14)) * (1 - p.rango(t, NUNCA - 0.3, NUNCA - 0.1)); if (t > HUEVOS + i * 0.14 && u > 0.02) { c.save(); c.translate(500 + i * 170, 700 + 40 * (i % 2) + 14 * Math.sin(t * 6 + i)); c.scale(u, u); c.rotate(0.2 * Math.sin(t * 7 + i)); e.pieza(c, (g) => p.ovalo(g, 0, 0, 56, 72), "#d8e08a"); c.strokeStyle = "#5c7a1c"; c.lineWidth = 8; c.beginPath(); c.moveTo(-54, -4); for (let j = 1; j < 7; j++) c.lineTo(-54 + j * 18, -4 + (j % 2 ? -18 : 6)); c.stroke(); c.restore(); } }
    prohibido(c, 930, 930, 128, k ? 1 + 0.9 * (1 - p.llega(p.rango(t, NUNCA + 0.2, NUNCA + 0.36))) : 0);
  });
}
