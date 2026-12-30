// «In nineteen ninety-five, a mom got locked in her own trunk. With her husband. There was no handle.» 1995: una pareja a oscuras en un maletero; no hay tirador.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, MARE, dins, texto, letrero, ABUELO } from "../comun.js";
const f = voz.frase(9);
export const empieza = "in@9", ANY = f.en("nineteen"), MARE2 = f.en("mom"), MARIT = f.en("husband"), NO = f.en("no");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NO, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t, { llum: 0.75 }); const h = t > MARIT - 0.3; gente(c, MARE, { x: h ? 340 : 440, suelo: 2020, alto: 860, pose: "agachado", cara: "preocupado", mira: 0.7 * Math.sin(t * 2), tinte: ["#1a1840", 0.3], t }); if (h) gente(c, ABUELO, { x: 700, suelo: 2020, alto: 880, pose: "agachado", cara: "ahogo", mira: -0.7, tinte: ["#1a1840", 0.3], t }); if (t > NO - 0.2) { const k = entra(t, NO - 0.2); c.save(); c.translate(860, 1290); c.scale(k, k); c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 10; c.setLineDash([26, 20]); c.lineDashOffset = -t * 40; c.beginPath(); c.roundRect(-80, -100, 160, 200, 40); c.stroke(); c.setLineDash([]); texto(c, 0, 6, "?", 140, { color: "#fff" }); c.restore(); } const i = t > NO - 0.2 ? 2 : t > MARE2 - 0.2 ? 1 : 0; letrero(c, 540, 850, ["1995", "a REAL mom", "NO handle"][i], [190, 140, 146][i], { fondo: ["#ffd23f", "#fff", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [ANY - 0.05, MARE2 - 0.1, NO - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
