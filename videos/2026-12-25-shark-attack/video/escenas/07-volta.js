// «And if he’s only circling, don’t splash, and don’t turn your back. Look at him. The whole time.» El tiburón da vueltas alrededor de Iris; ella gira la cabeza y no lo pierde de vista; ojos secos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, burbujas, gente, letrero, mar, mascara, tibu } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", VUELTAS = f.en("circling"), ESPALDA = f.en("back"), MIRA = f.en("look");
export function pinta(c, t) {
  const a = (t - f.desde) * 1.7 + 2.6, x = 540 + 420 * Math.cos(a), prof = Math.sin(a), y = 1560 + 180 * prof, m = -Math.sin(a) > 0 ? 1 : -1, s = 0.5 + 0.16 * prof, z = t > MIRA - 0.15;
  const pez = () => tibu(c, x, y, s, t, { mira: m, cejas: 0.6, cara: "feliz", pupila: 0.2 });
  p.pantalla(c, { x: 540, y: p.recorrido([[MIRA - 0.2, 1180], [MIRA + 0.3, 1250]])(t), zoom: p.recorrido([[f.desde, 1.02], [ESPALDA, 1], [MIRA - 0.15, 1.02], [MIRA + 0.2, 1.14], [f.hasta + 0.4, 1.2]])(t) }, () => {
    mar(c, t, { arena: 0 }); c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 12; c.setLineDash([34, 30]); c.lineDashOffset = -t * 160; c.beginPath(); c.ellipse(540, 1590, 430, 180, 0, 0, Math.PI * 2); c.stroke(); c.setLineDash([]); if (prof < 0) pez(); const d = Math.cos(a); const r = gente(c, IRIS, { x: 540, suelo: 1930 + 10 * Math.sin(t * 3), alto: 800, pose: "jarras", cara: z ? "listo" : "preocupado", mira: 0.95 * d, miraY: 0.3 * prof, giro: 0.03 * Math.sin(t * 4), t }); mascara(c, r); burbujas(c, r.cabeza[0] + 40, r.cabeza[1] - r.radio * 1.1, t, { alto: 260 }); if (prof >= 0) pez(); if (t > f.en("splash") - 0.2 && !z) letrero(c, 540, 860, t > ESPALDA - 0.35 ? "don't turn around" : "don't splash", 96, { fondo: "#ff5c6c", color: "#fff", k: p.rebota(p.rango(t, (t > ESPALDA - 0.35 ? ESPALDA - 0.35 : f.en("splash") - 0.2), (t > ESPALDA - 0.35 ? ESPALDA - 0.15 : f.en("splash")))), ang: -0.02 });
  });
}
