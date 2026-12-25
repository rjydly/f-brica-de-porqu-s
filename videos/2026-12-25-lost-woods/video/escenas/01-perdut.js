// «You’re lost in the woods. Never keep walking.» Bruno, con el mapa del revés, camina; los árboles se miran entre ellos y se ríen; prohibido andar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, arbol, bosque, gente, prohibido, sombra, texto } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PERDIDO = f.en("lost"), NUNCA = f.en("never"), ANDAR = f.en("walking");
export function pinta(c, t) {
  const v = 330 * t, w = Math.sin(t * 6), b = 10 * Math.abs(Math.sin(t * 8));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.14], [PERDIDO, 1.02], [NUNCA, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    bosque(c, t, { vx: v }); for (let i = 0; i < 4; i++) { const x = ((i * 480 + 130 - v * 0.8) % 1920 + 1920) % 1920 - 420; arbol(c, x, 1860, 1.12, t, { mira: p.rango(x, 0, 1080) * -1.8 + 0.9, boca: "risa", cejas: 0.5 }); } sombra(c, 540, 1996, 180); const r = gente(c, BRU, { x: 540, suelo: 1990 - b, alto: 860, pose: "camina", ritmo: 1.1, cara: "duda", mira: 0.5 * w, miraY: 0.6, t, manoI: [450, 1650], manoD: [650, 1650] }); c.save(); c.translate(550, 1690 - b); c.rotate(Math.PI + 0.05 * w); e.objeto(c, (c) => { e.caja(c, -170, -110, 340, 220, 10, "#fff6dc"); }); c.fillStyle = "#8fcf9c"; p.ovalo(c, -70, 10, 70, 50); c.fill(); c.strokeStyle = "#e8483f"; c.lineWidth = 10; c.setLineDash([18, 14]); c.beginPath(); c.moveTo(-130, 70); c.quadraticCurveTo(20, -60, 120, 60); c.stroke(); c.setLineDash([]); texto(c, 60, -60, "MAP", 62, { color: "#1f1b3d" }); c.restore(); void r; prohibido(c, 540, 1700, 250, t > ANDAR - 0.12 ? p.rebota(p.rango(t, ANDAR - 0.12, ANDAR + 0.06)) : 0);
  });
}
