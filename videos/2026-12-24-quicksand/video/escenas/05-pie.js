// «The real problem is your foot.» La cámara baja por la arena, siguiendo la pierna, hasta la bota con cara de susto, rodeada de granos que se giran a mirarla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bota, dentroDeArena, granito, hombre, playa } from "../comun.js";
const f = voz.frase(5);
export const empieza = "the@5", PIE = f.en("foot");
export const CERCO = Array.from({ length: 16 }, (_, i) => { const a = i * 0.3927, r = i % 2 ? 1.18 : 1; return [570 + 350 * r * Math.cos(a), 1250 + 290 * r * Math.sin(a)]; }).filter(([x, y]) => !(y < 1100 && Math.abs(x - 540) < 170));
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde + 0.15, PIE - 0.05)), w = Math.sin(t * 8);
  p.pantalla(c, { x: 540, y: p.mezcla(-560, 1120, u), zoom: p.recorrido([[f.desde, 1], [PIE, 1.05], [f.hasta + 0.5, 1.2]])(t) }, () => {
    dentroDeArena(c, t); c.save(); c.translate(0, -1690); playa(c, t, { suelo: 1420 }); c.restore(); c.fillStyle = "#d9a656"; c.fillRect(-900, 20, 2900, 3000); c.fillStyle = "#cf9a48"; for (let i = 0; i < 70; i++) { p.circulo(c, -200 + ((i * 317) % 1500), 60 + ((i * 211) % 2100), 16 + (i % 4) * 7); c.fill(); } c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.beginPath(); c.moveTo(-900, 20); c.lineTo(2000, 20); c.stroke(); c.save(); c.beginPath(); c.rect(-900, -2000, 2900, 2020); c.clip(); hombre(c, { x: 540, suelo: 460, alto: 980, pose: "quieto", cara: "preocupado", mira: 0, miraY: 1, giro: 0.05 * w, t }); c.restore(); bota(c, 540, 1230, 1.15, t, { pierna: 1090, ang: 0.03 * w }); e.objeto(c, (c) => CERCO.forEach(([x, y], i) => granito(c, x + 6 * Math.sin(t * 5 + i), y + 6 * Math.cos(t * 6 + i), 74, t, i, { cara: t > PIE ? "malo" : "feliz", ang: 0.12 * Math.sin(t * 5 + i) })));
  });
}
