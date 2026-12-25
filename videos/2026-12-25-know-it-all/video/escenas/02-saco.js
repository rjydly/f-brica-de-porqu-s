// «Don’t argue. He’s been training for this since he was four.» Bruno boxea contra un saco con forma de bocadillo; al lado, él mismo con cuatro años, igual.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LISTO, bocadillo, estallido, gente, letrero, ojos, sala, sombra, tira } from "../comun.js";
const f = voz.frase(2);
export const empieza = "don't@2", ENTRENA = f.en("training"), CUATRO = f.en("four");
export function pinta(c, t) {
  const n = t > CUATRO - 0.6, q = (t * 2.6) % 1, g = p.latido(q, 0.3, 0.45), i = Math.floor(t * 2.6) % 2, s = n ? 0.62 : 1, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [ENTRENA, 1], [CUATRO, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    sala(c, t, n ? { a: "#bfe3ff", b: "#b0d9fa", s: "#8fb8d9" } : { a: "#5a3a52", b: "#523449", s: "#3a2435" }); const bx = 760, by = n ? 1500 : 1290, a = 0.2 * g; c.save(); c.translate(bx, 300); c.rotate(-a); e.objeto(c, (c) => { c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.beginPath(); c.moveTo(0, -500); c.lineTo(0, by - 300 - 200 * s); c.stroke(); e.pieza(c, (g) => { g.beginPath(); const Y = by - 300, W = 250 * s, H = 210 * s; g.roundRect(-W, Y - H, 2 * W, 2 * H, 80 * s); g.moveTo(-W * 0.6, Y + H - 10); g.lineTo(-W * 1.0, Y + H + 100 * s); g.lineTo(-W * 0.1, Y + H - 10); g.closePath(); }, "#fff"); ojos(c, 0, by - 320, 1.7 * s, t, { boca: g > 0.4 ? "o" : "mal", mira: -0.8, cierra: g > 0.6 }); }); c.restore(); sombra(c, 330, n ? 1996 : 2036, 200 * s); const y = n ? 1990 : 2030, al = n ? 620 : 1040, h = y - al * 0.42; gente(c, LISTO, { x: 330 + 30 * g, suelo: y, alto: al, pose: "quieto", cara: "enfado", mira: 1, giro: 0.1 * g, t, manoD: [330 + al * (i ? 0.16 : 0.18 + 0.12 * g), h - al * 0.06], manoI: [330 + al * (i ? 0.1 + 0.1 * g : 0.06), h - al * 0.02] }); const gx = 330 + 30 * g + al * (0.2 + 0.13 * g); e.objeto(c, (c) => { e.bola(c, 330 + al * 0.12, h + al * 0.0, 74 * s + 8, "#d8263c"); e.bola(c, gx, h - al * 0.06, 82 * s + 8, "#ff3b4e"); }); estallido(c, bx - 190 * s, by + 60 * s, 120 * s, g > 0.5 ? 0.4 : 0, "#ffe04a"); if (n) letrero(c, 540, 830, "age 4", 170, { fondo: "#ff8fc7", color: "#1f1b3d", k: p.rebota(p.rango(t, CUATRO - 0.6, CUATRO - 0.4)), ang: -0.05 + 0.02 * w });
  });
}
