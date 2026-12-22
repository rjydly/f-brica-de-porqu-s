// «It feels like the smart move, but watch what happens.» Primer plano: Nora, muy lista con su vaso; en «watch» mira la sartén y se le borra la sonrisa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, llamas, vaso } from "../comun.js";

export const empieza = "it@2";
const F = voz.frase(2);
export const IDEA = F.en("smart"), MIRA = F.en("watch");

export function pinta(c, t) {
  const m = p.suaviza(p.rango(t, MIRA - 0.1, MIRA + 0.2));
  e.fondo(c, { rayos: t, color: p.mezclaColor("#ff9f43", "#e8453c", m), color2: p.mezclaColor("#ffb45e", "#f15a4a", m) });
  const mano = [215, 1240 + 10 * Math.sin(t * 5)];
  e.objeto(c, (c) => p.persona(c, e, { x: 560, suelo: 2330, alto: 1650, quien: NORA, cara: t < MIRA ? "listo" : "susto", mira: p.mezcla(-0.5, 1, m), miraY: 0.3 * m, t, manoI: mano, sudor: m > 0.5,
    delante: (c, r) => vaso(c, r.manoI[0] + 10, r.manoI[1] - 100, 330, { ang: 0.05 * Math.sin(t * 5) }) }));
  const b = p.rebota(p.rango(t, IDEA, IDEA + 0.25)) * (1 - m);
  if (t > IDEA && b > 0.01) e.objeto(c, (c) => { c.save(); c.translate(850, 700); c.scale(b, b); e.bola(c, 0, 0, 78, "acento"); e.caja(c, -34, 66, 68, 50, 14, "metal"); c.strokeStyle = e.color.contorno; c.lineWidth = 9; c.beginPath(); c.moveTo(-26, 0); c.lineTo(-10, 60); c.moveTo(26, 0); c.lineTo(10, 60); c.stroke(); for (let i = 0; i < 7; i++) { const a = Math.PI * (1 + i / 6); c.beginPath(); c.moveTo(Math.cos(a) * 104, Math.sin(a) * 104); c.lineTo(Math.cos(a) * (136 + 8 * Math.sin(t * 12)), Math.sin(a) * (136 + 8 * Math.sin(t * 12))); c.stroke(); } c.restore(); });
  if (m > 0) llamas(c, 1010, 2000, 620, 1150 * m, t, { fuerza: 1 }); // el fuego crece a su lado
}
