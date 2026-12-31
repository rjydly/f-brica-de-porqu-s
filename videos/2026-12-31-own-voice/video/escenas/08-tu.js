// «So that's not a bad recording. That's you. That's been you the whole time. Sorry.» Nora ante el espejo: en el reflejo, la pequeña. Era ella.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, MINI, habita, sombra, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", MALA = f.en("bad"), TU = f.en("you"), SEMPRE = f.en("whole"), SORRY = f.en("Sorry");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TU, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habita(c, t, { a: "#a895ff", b: "#9f8bf5" }); const n = t > TU - 0.15, m = t > SORRY - 0.15; e.objeto(c, (c) => { e.caja(c, 580, 1130, 420, 860, 200, "#ffd23f"); }); c.save(); c.beginPath(); c.roundRect(612, 1162, 356, 796, 170); c.fillStyle = "#dff2ff"; c.fill(); c.clip(); gente(c, n ? { ...MINI } : JO, { x: 790, suelo: 2010, alto: 720, pose: m ? "saluda" : "quieto", cara: n ? "feliz" : "preocupado", mira: -0.7, t: t + 0.2 }); c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 24; c.beginPath(); c.moveTo(640, 1420); c.lineTo(800, 1190); c.stroke(); c.restore(); sombra(c, 290, 2126, 180); gente(c, JO, { x: 290, suelo: 2120, alto: 960, pose: m ? "cabeza" : "quieto", cara: m ? "triste" : n ? "susto" : "preocupado", mira: 0.8, giro: 0.02 * Math.sin(t * 3), t }); const i = m ? 3 : t > SEMPRE - 0.4 ? 2 : n ? 1 : 0; letrero(c, 540, 850, ["NOT a bad recording", "that's YOU", "the WHOLE time", "sorry."][i], [84, 160, 108, 170][i], { fondo: ["#fff", "#ff3b4e", "#ffd23f", "#fff"][i], color: i === 1 ? "#fff" : undefined, k: entra(t, [MALA - 0.15, TU - 0.1, SEMPRE - 0.35, SORRY - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
