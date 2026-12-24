// «The strong ones move at 8 feet per second. Nobody on earth swims that fast.» La corriente como un tren, la cifra, y una nadadora olímpica que también se va hacia atrás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HONDO, MAR, MAR2, TEO, agua, brillos, chevron, enAgua, gorra, salpica } from "../comun.js";
const f5 = voz.frase(5), f6 = voz.frase(6);
export const empieza = "the@5", CIFRA = f5.en("8"), ENTRA = f6.desde - 0.05, ATRAS = f6.en("that");
const OLI = { ...p.GENTE.iris, pelo: "corto", ropa: "#7a5cff", pantalon: "#7a5cff" };
export function pinta(c, t) {
  e.cielo(c, { tiempo: "despejado", t });
  agua(c, 860, t, { color: MAR2, amp: 16, v: 5, largo: 240 }); agua(c, 1010, t, { color: MAR, amp: 20, v: 6, largo: 260, fase: 2 });
  c.fillStyle = HONDO; c.globalAlpha = 0.55; c.fillRect(-600, 1200, 2300, 900); c.globalAlpha = 1;
  brillos(c, 900, 1900, t, { n: 22, dir: 14, color: "rgba(255,255,255,0.65)" });
  for (let i = 0; i < 6; i++) { const x = ((i * 260 + t * 900) % 1560) - 240; chevron(c, x, 1620 + 60 * (i % 2), 46, "#8fd0ff", Math.PI / 2); }
  const va = p.recorrido([[f5.desde, 170], [f5.hasta, 640], [ENTRA + 0.3, 1500]])(t);
  if (t < ENTRA + 0.35) enAgua(c, t, { x: va, y: 1290, alto: 900, quien: TEO, pose: "cae", cara: "grito", mira: -1 });
  const k = p.rebota(p.rango(t, CIFRA, CIFRA + 0.3)); if (k > 0 && t < ENTRA + 0.1) { c.save(); c.translate(540, 700); c.scale(k, k); e.cifra(c, 0, 0, "8 FT/S"); c.restore(); }
  if (t > ENTRA) {
    const x = p.recorrido([[ENTRA, -260], [ENTRA + 0.75, 520], [ATRAS, 560], [f6.hasta + 0.3, 800]])(t);
    enAgua(c, t, { x, y: 1290, alto: 980, quien: OLI, pose: "nada", cara: t < ATRAS ? "listo" : "susto", mira: t < ATRAS ? -1 : -0.4, ritmo: 2.2, encima: (c, r) => gorra(c, r, "#ff3b4e") });
    // las gafas de nadar y las medallas
    const b = 10 * Math.sin(t * 2.4 + x), cy = 1290 + b + 980 * 0.47 - 980 * 0.755;
    e.objeto(c, (c) => { for (const [i, col] of [[-1, "#ffc93c"], [0, "#ffc93c"], [1, "#ffc93c"]]) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 14; c.beginPath(); c.moveTo(x + i * 30, cy + 190); c.lineTo(x + i * 78, cy + 262); c.stroke(); e.bola(c, x + i * 78, cy + 290 + 5 * Math.sin(t * 11 + i), 34, col, { grosor: 6 }); c.fillStyle = "#b37400"; c.font = e.letra("fuerte", 40); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("1", x + i * 78, cy + 293 + 5 * Math.sin(t * 11 + i)); } }, { sinSombra: true });
    salpica(c, x - 260, 1290, 130, t * 1.6); salpica(c, x + 260, 1290, 130, t * 1.6 + 0.5, { semilla: 5 });
  }
}
