// «You’re on the bus. You feel it. Somebody is looking at you.» A Nora se le eriza el pelo; detrás, el periódico sube poco a poco con sus dos agujeros.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bus, gente, periodico, sombra, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "you're@2", NOTA = f.en("feel"), ALGUIEN = f.en("somebody");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, NOTA, ALGUIEN + 0.3)), h = t > NOTA ? 1 : 0, w = Math.sin(t * 5);
  p.pantalla(c, { x: p.mezcla(540, 470, u), y: 1150, zoom: p.recorrido([[f.desde, 1.08], [NOTA, 1.02], [f.hasta + 0.4, 1.2]])(t) }, () => {
    bus(c, t); periodico(c, 260, p.mezcla(1900, 1180, u), 0.95, t, { mira: 0.9 }); e.objeto(c, (c) => e.caja(c, 20, 1480, 480, 700, 80, "#6b64a0")); const r = gente(c, NORA, { x: 660, suelo: 2090, alto: 1040, pose: h ? "tiembla" : "quieto", cara: h ? "ahogo" : "normal", mira: h ? -1 : 0.7, giro: 0.03 * w, t }); if (h) { const [x, y] = r.cabeza; c.strokeStyle = "#1f1b3d"; c.lineWidth = 11; c.lineCap = "round"; for (let i = 0; i < 9; i++) { const g = -2.7 + i * 0.26, a = r.radio * 1.16, b = r.radio * (1.4 + 0.05 * Math.sin(t * 40 + i)) ; c.beginPath(); c.moveTo(x + a * Math.cos(g), y + a * Math.sin(g)); c.lineTo(x + b * Math.cos(g), y + b * Math.sin(g)); c.stroke(); } }
  });
}
