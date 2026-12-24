// «Too tired? Float, wave one arm, and shout for help.» Teo se tumba boca arriba, levanta un brazo; la socorrista lo ve y corre.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, MAR, MAR2, MAR3, TEO, agua, brillos, playa, salpica, torre } from "../comun.js";
const f = voz.frase(15);
export const empieza = "too@15", FLOTA = f.en("float"), BRAZO = f.en("wave"), GRITA = f.en("shout");
export function pinta(c, t) {
  e.cielo(c, { tiempo: "despejado", t });
  playa(c, 400, 880, 0.72, t, { amiga: false, gente: false, vigia: false });
  // la torre de la socorrista, más cerca; al oírlo, se levanta
  torre(c, 800, 872, 440, t, { quien: t < GRITA + 0.25 ? LOLA : undefined });
  if (t > GRITA + 0.25) { const u = p.rango(t, GRITA + 0.25, f.hasta + 0.5); e.objeto(c, (c) => p.persona(c, e, { x: 800 - 330 * p.parte(u), suelo: 860, alto: 330, quien: LOLA, pose: "corre", cara: "enfado", mira: -1, t }), { sinSombra: true });
    }
  agua(c, 872, t, { color: MAR3, amp: 6 }); agua(c, 960, t, { color: MAR2, amp: 12, v: 2 });
  const sy = 1290 + 10 * Math.sin(t * 2.2), u = p.suaviza(p.rango(t, FLOTA - 0.1, FLOTA + 0.4));
  agua(c, sy - 70, t, { color: MAR, amp: 14, v: 2 });
  // tumbado boca arriba, con la cara fuera
  const br = p.suaviza(p.rango(t, BRAZO - 0.1, BRAZO + 0.3)), alto = 880;
  if (u < 1) e.objeto(c, (c) => { c.globalAlpha *= 1 - u; p.persona(c, e, { x: 470, suelo: sy + alto * 0.5, alto, quien: TEO, pose: "nada", cara: "ahogo", t, sudor: true }); }, { sinSombra: true });
  if (u > 0) { const L = 460;
    e.objeto(c, (c) => { c.globalAlpha *= u; p.persona(c, e, { x: 560, suelo: sy + 52, alto, quien: TEO, pose: "tumbado", cara: t > GRITA ? "grito" : t > FLOTA + 0.3 ? "normal" : "ahogo", mira: 1, t }); }, { sinSombra: true });
    // el brazo que pide ayuda
    if (br > 0) { const a = -Math.PI / 2 + 0.28 * Math.sin(t * 7), x0 = 560, y0 = sy - 120, hx = x0 + Math.cos(a) * 270 * br, hy = y0 + Math.sin(a) * 270 * br; e.objeto(c, (c) => { c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 78], [TEO.ropa, 60]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(p.mezcla(x0, hx, 0.55), p.mezcla(y0, hy, 0.55)); c.stroke(); } for (const [col, w] of [[e.color.contorno, 66], ["#b97a50", 48]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(p.mezcla(x0, hx, 0.6), p.mezcla(y0, hy, 0.6)); c.lineTo(hx, hy); c.stroke(); } e.pieza(c, (g) => p.mano(g, hx, hy + 6, 130, a + Math.PI / 2), "#b97a50", { grosor: 7 }); }, { sinSombra: true }); }
  }
  c.save(); c.globalAlpha = 0.9; agua(c, sy + 22, t, { color: MAR, amp: 12, v: 2.6, largo: 160 }); c.restore();
  brillos(c, 1360, 1900, t, { n: 12 });
  if (t < FLOTA) salpica(c, 470, sy, 170, t * 1.4);
}
