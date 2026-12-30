// «Minute thirty-eight. You come out the other side. You stop. And you have one second to grab the edge.» Bruno asoma de un remolino en el mar; el pescador lo mira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bru, forat, minut, mar, barca, letrero, flecha } from "../comun.js";
const f = voz.frase(9);
export const empieza = "minute@9", MINUT = f.en("thirty-eight"), PARES = f.en("stop"), UN = f.en("second"), AGAFA = f.en("grab");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AGAFA, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    mar(c, t); const u = p.llega(p.rango(t, MINUT, f.en("side"))), b = 8 * Math.sin(t * 3); for (let i = 0; i < 3; i++) { c.strokeStyle = "rgba(255,255,255,0.6)"; c.lineWidth = 12; p.ovalo(c, 680, 1960, 330 + i * 50 + 14 * Math.sin(t * 3 - i), 100 + i * 18); c.stroke(); } forat(c, 680, 1960, 280, "#1f5fa8"); c.save(); c.beginPath(); c.rect(-900, -900, 2900, 2880); c.clip(); bru(c, { x: 680, suelo: p.mezcla(2900, 2060, u) + b, alto: 860, pose: "arriba", cara: t > AGAFA - 0.4 ? "susto" : "contento", mira: t > AGAFA - 0.4 ? 0.8 : -0.8, miraY: t > AGAFA - 0.4 ? 0.8 : 0, t }); c.restore(); c.fillStyle = "#1f5fa8"; barca(c, 210, 1880, t, "susto"); minut(c, 900, 1130, 38, t, entra(t, MINUT - 0.1)); if (t > AGAFA - 0.2) flecha(c, 960, 1720 + 14 * w, 150, 1.571, "#ffd23f", { ancho: 70, k: entra(t, AGAFA - 0.15) }); const i = t > AGAFA - 0.25 ? 2 : t > UN - 0.3 ? 1 : 0; letrero(c, 540, 850, ["HI, other side", "1 SECOND", "GRAB the edge!"][i], [122, 160, 116][i], { fondo: ["#fff", "#ffd23f", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [f.en("side") - 0.2, UN - 0.2, AGAFA - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
