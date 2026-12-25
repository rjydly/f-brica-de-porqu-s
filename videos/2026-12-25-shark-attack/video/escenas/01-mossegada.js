// «A shark grabs your leg. Never play dead.» Bajo el agua: el tiburón tira de la pierna de Iris; ella saca la lengua y se hace la muerta con una flor; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, burbujas, gente, mar, mascara, prohibido, tibu } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, AGARRA = f.en("grabs"), NUNCA = f.en("never"), MUERTA = f.en("dead");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, 0, AGARRA + 0.1)), g = t > AGARRA, m = t > NUNCA + 0.05, j = g ? 16 * Math.sin(t * 13) : 0, x = p.mezcla(-60, 180, u) + j;
  p.pantalla(c, { x: 540 + (g && !m ? 6 * Math.sin(t * 40) : 0), y: 1200, zoom: p.recorrido([[0, 1.1], [AGARRA, 1], [NUNCA, 1.05], [f.hasta + 0.4, 1.1]])(t) }, () => {
    mar(c, t); tibu(c, x, 1740, 0.92, t, { abre: g ? 0.25 : 0.9, ang: -0.1 }); const r = gente(c, IRIS, { x: 700 + j * 0.6, suelo: 1790 + 12 * Math.sin(t * 3), alto: 860, pose: m ? "quieto" : "cae", cara: m ? "dormido" : "grito", mira: m ? 0 : -0.8, miraY: m ? -0.9 : 0.5, giro: m ? 0.16 + 0.03 * Math.sin(t * 9) : 0.12 * Math.sin(t * 9), t }); mascara(c, r); if (m) { const [a, b] = r.manoD; e.objeto(c, (c) => { c.strokeStyle = "#3f9a4f"; c.lineWidth = 12; c.beginPath(); c.moveTo(a, b); c.lineTo(a + 20, b - 120); c.stroke(); for (let i = 0; i < 6; i++) e.bola(c, a + 20 + 34 * Math.cos(i * 1.05), b - 130 + 34 * Math.sin(i * 1.05), 22, "#fff"); e.bola(c, a + 20, b - 130, 20, "#ffd23f"); }); } burbujas(c, r.cabeza[0] + 40, r.cabeza[1] - r.radio * 1.1, t, { alto: 360 }); prohibido(c, 700, 1560, 240, t > MUERTA - 0.12 ? p.rebota(p.rango(t, MUERTA - 0.12, MUERTA + 0.06)) : 0);
  });
}
