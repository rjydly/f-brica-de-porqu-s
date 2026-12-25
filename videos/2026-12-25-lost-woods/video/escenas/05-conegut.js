// «So that tree that looks familiar? You’ve met.» El árbol saluda; Bruno lo mira y se acuerda; en la corteza, tres palitos marcados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, arbol, bocadillo, bosque, gente, sombra } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", SUENA = f.en("familiar"), CONOCE = f.en("met");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde, SUENA)), n = t > f.en("you've") - 0.1, w = Math.sin(t * 9), x = p.mezcla(-60, 285, u);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [SUENA, 1.05], [CONOCE, 1.02], [f.hasta + 0.4, 1.06]])(t) }, () => {
    bosque(c, t); arbol(c, 760, 1950, 1.5, t, { boca: n ? "risa" : "raya", cejas: n ? 0 : -0.3, mira: -0.8, miraY: 0.2, brazos: [[-150, n ? -430 + 30 * w : -120], [170, -140]] }); c.strokeStyle = "#5c3a20"; c.lineWidth = 12; c.lineCap = "round"; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(716 + i * 36, 1770); c.lineTo(722 + i * 36, 1840); c.stroke(); } sombra(c, x, 1996, 170); gente(c, BRU, { x, suelo: 1990, alto: 840, pose: u < 1 ? "camina" : "quieto", cara: n ? "susto" : "duda", mira: 0.9, miraY: -0.3, giro: n ? -0.06 : 0.04, t }); if (n) bocadillo(c, 520, 860, "hi again, Bruno", 92, p.rebota(p.rango(t, f.en("you've") - 0.1, CONOCE)), { lado: 1, ang: -0.02 });
  });
}
