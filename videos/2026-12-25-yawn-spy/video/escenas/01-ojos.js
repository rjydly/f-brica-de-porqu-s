// «Here’s how to find out who’s secretly watching you. You only need your mouth.» Nora en el bus; ojos en el periódico, en un bolso, en la gorra; su boca se pone un foco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, PELOS, bus, estallido, gente, ojos, perro, periodico, tira } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SECRETO = f.en("secretly"), MIRAN = f.en("watching"), BOCA = f.en("mouth");
export function pinta(c, t) {
  const w = Math.sin(t * 5), n = t > BOCA - 0.35, k = (T) => p.rebota(p.rango(t, T, T + 0.18)), O = (x, y, s, T, m) => { if (t > T) { c.save(); c.translate(x, y); c.scale(k(T), k(T)); ojos(c, 0, 0, s, t + x, { boca: null, mira: m }); c.restore(); } };
  p.pantalla(c, { x: 540, y: p.mezcla(1130, 1180, p.rango(t, BOCA - 0.35, BOCA)), zoom: p.recorrido([[0, 1.12], [MIRAN, 1], [BOCA - 0.35, 1.02], [BOCA, 1.35], [f.hasta + 0.4, 1.42]])(t) }, () => {
    bus(c, t); gente(c, PELOS, { x: 160, suelo: 2070, alto: 900, pose: "quieto", cara: "normal", mira: 1, t, manoI: [40, 1560], manoD: [270, 1560] }); periodico(c, 160, 1440, 0.72, t, { mira: 0.9 }); e.objeto(c, (c) => { tira(c, [860, 1500, 930, 1290, 1000, 1500], 22, "#a8573c"); e.caja(c, 770, 1480, 320, 330, 50, "#c9584e"); }); O(930, 1610, 1.0, 0.25, -0.9); O(300, 960, 0.9, SECRETO - 0.1, 0.6); O(860, 900, 1.0, SECRETO + 0.2, -0.7); O(900, 1160, 0.8, MIRAN - 0.05, -0.9); perro(c, 880, 2060, 0.62, t, 0, { mira: -0.9 }); const r = gente(c, NORA, { x: 540, suelo: 2090, alto: 1010, pose: "quieto", cara: n ? "listo" : t > SECRETO ? "preocupado" : "normal", mira: n ? 0 : w, giro: 0.04 * w, t }); if (n) { const [x, y] = r.cabeza; c.save(); c.globalAlpha = 0.9; c.strokeStyle = "#ffe04a"; c.lineWidth = 16; c.setLineDash([46, 26]); c.lineDashOffset = -t * 160; p.ovalo(c, x, y + r.radio * 0.52, r.radio * 0.5, r.radio * 0.3); c.stroke(); c.restore(); estallido(c, x, y + r.radio * 0.5, 260, p.rango(t, BOCA - 0.05, BOCA + 0.18), "#ffe04a"); }
  });
}
