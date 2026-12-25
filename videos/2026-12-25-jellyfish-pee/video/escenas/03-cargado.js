// «Here’s the problem. That tentacle on your leg is still loaded.» La pierna de cerca; la cámara se mete en el tentáculo, que resulta ser un cuartel lleno de arpones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { arpon, pierna, playa, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "here's@3", TENTA = f.en("tentacle"), CARGADO = f.en("loaded");
export function pinta(c, t) {
  const z = p.rango(t, TENTA, CARGADO - 0.1), n = t > CARGADO - 0.12, w = Math.sin(t * 6);
  if (!n) { p.pantalla(c, { x: p.mezcla(540, 520, z), y: p.mezcla(1130, 1400, z), zoom: p.mezcla(1.04, 5.5, z * z) }, () => { playa(c, t); pierna(c, t, { x: 520 + 8 * Math.sin(t * 17) }); if (z < 0.5) { c.save(); c.globalAlpha = 1 - z * 2; c.strokeStyle = "#ff3b4e"; c.lineWidth = 20; p.ovalo(c, 520, 1380, 330 + 20 * w, 150 + 10 * w); c.stroke(); c.restore(); } }); return; }
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[CARGADO - 0.12, 1.5], [CARGADO + 0.15, 1], [f.hasta + 0.4, 1.04]])(t) }, () => { c.fillStyle = "#c93f8a"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#d64f98"; for (let i = 0; i < 10; i++) { p.circulo(c, ((i * 317) % 1200) - 50, 640 + ((i * 263) % 1300), 130 + (i % 3) * 40); c.fill(); } for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) arpon(c, 80 + i * 230 + (j % 2) * 60, 1200 + j * 370, 0.95, t, { fase: i + j * 2, mira: 0 }); });
}
