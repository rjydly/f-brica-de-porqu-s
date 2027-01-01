// «It's three in the morning now. And your brain is playing it again.» Teo en la cama, a las tres; la escena da vueltas encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, CAMB, nitLlit, tres, texto, letrero, TEO } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it's@2", TRES = f.en("three"), CAP2 = f.en("brain"), ALTRE = f.en("again");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nitLlit(c, TEO, t, { cara: t > ALTRE - 0.2 ? "dolor" : "susto" }); if (t < CAP2 - 0.25) tres(c, 540, 1150, 1.15, t); else { const q = ((t - CAP2 + 0.25) * 1.1) % 1, k = p.rebota(p.rango(t, CAP2 - 0.25, CAP2)); c.save(); c.translate(540, 1160); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -330, -170, 660, 340, 60, "#fff"); e.bola(c, 150, 200, 30, "#fff"); e.bola(c, 90, 240, 18, "#fff"); }); c.save(); c.beginPath(); c.roundRect(-322, -162, 644, 324, 54); c.clip(); c.fillStyle = "#7a3550"; c.fillRect(-330, -170, 660, 340); gente(c, CAMB, { x: 190, suelo: 260, alto: 400, pose: "quieto", cara: "duda", mira: -0.6, t }); gente(c, TEO, { x: -210, suelo: 280, alto: 400, pose: "quieto", cara: "feliz", mira: 0.6, habla: true, t }); texto(c, -10, -60 + 10 * Math.sin(t * 6), "YOU TOO", 74, { color: "#ffd23f", contorno: "#1f1b3d", ang: -0.06 }); c.restore(); c.restore(); } letrero(c, 540, 850, t > ALTRE - 0.25 ? "AGAIN. and again." : t > CAP2 - 0.2 ? "your BRAIN:" : "3 A.M.", t > ALTRE - 0.25 ? 100 : t > CAP2 - 0.2 ? 140 : 200, { fondo: t > ALTRE - 0.25 ? "#ff9ec2" : "#fff", k: entra(t, t > ALTRE - 0.25 ? ALTRE - 0.2 : t > CAP2 - 0.2 ? CAP2 - 0.15 : TRES - 0.1), ang: 0.03 });
  });
}
