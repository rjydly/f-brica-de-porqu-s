// «Already trapped in moving water? Stay in the car. If it gets inside, get on the roof, and call for help.» Corriente rápida: Bruno se queda dentro; cuando entra agua, sale al techo y pide ayuda con el móvil.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, coche, conduce, BARRO, BRU, lluvia, cielo, corriente, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "already@15", DENTRO = f.en("stay"), ENTRA = f.en("inside"), TECHO = f.en("roof"), AYUDA = f.en("help");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [DENTRO, 1.05], [ENTRA, 1.03], [TECHO, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > TECHO - 0.35, u = p.rebota(p.rango(t, TECHO - 0.35, TECHO)), y = 1920 + 16 * w, a = 0.05 * Math.sin(t * 3); cielo(c, t); lluvia(c, t); c.save(); c.translate(540, y); c.rotate(a); if (n) { gente(c, BRU, { x: -10, suelo: -470 + 260 * (1 - u), alto: 520, pose: "saluda", cara: t > AYUDA - 0.2 ? "grito" : "preocupado", mira: 0.5 * w, t }); } coche(c, 0, 0, 1.2, t, { boca: "o", cejas: -0.8, mira: 0.4 * w, dentro: n ? null : conduce(BRU, t, { cara: t > ENTRA - 0.2 ? "grito" : "susto" }) }); const h = p.rango(t, f.en("if") - 0.1, TECHO); if (h > 0) { c.save(); c.beginPath(); c.moveTo(-246, -246); c.quadraticCurveTo(-216, -438, -96, -446); c.lineTo(84, -446); c.quadraticCurveTo(186, -426, 238, -246); c.closePath(); c.clip(); c.fillStyle = BARRO; c.globalAlpha = 0.85; c.fillRect(-300, -240 - 110 * h + 6 * Math.sin(t * 8), 600, 400); c.restore(); } c.restore(); corriente(c, 1840, t, { op: 0.92, v: 1.4 });
    if (t > AYUDA - 0.2) bocadillo(c, 225, 925, "HELP!", 104, entra(t, AYUDA - 0.2), { ang: -0.04, lado: 1 }); else if (t > DENTRO - 0.1) letrero(c, 540, 840, t > TECHO - 0.35 ? "2. roof" : "1. stay in", 112, { fondo: t > TECHO - 0.35 ? "#ffd23f" : "#8fe05c", k: entra(t, t > TECHO - 0.35 ? TECHO - 0.35 : DENTRO - 0.1), ang: -0.03 });
  });
}
