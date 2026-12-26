// «And step five. Answer every email at eleven at night. With one word. Noted.» Paso 5: de noche, en la cama, Teo contesta con un solo dedo: Noted.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, cama, movil, az, TEU, texto, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "and@9", ONZE = f.en("eleven"), PARAULA = f.en("word"), NOTED = f.en("noted");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [ONZE, 1.05], [PARAULA, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#23306a", "#2a397a", 1960, "#1a2350"); c.fillStyle = "#fff6d0"; p.circulo(c, 880, 1050, 90); c.fill(); c.fillStyle = "#23306a"; p.circulo(c, 920, 1020, 80); c.fill(); for (let i = 0; i < 16; i++) { c.fillStyle = "rgba(255,255,255," + (0.4 + 0.4 * Math.sin(t * 3 + i)) + ")"; p.circulo(c, 60 + az(i) * 960, 960 + az(i + 40) * 420, 6); c.fill(); } cama(c, TEU, t, { x: 330, s: 0.94, cara: t > NOTED - 0.05 ? "listo" : "dormido", mira: 0.7, giro: 0.03 * Math.sin(t * 2) }); const k = 1 + 0.06 * p.latido(t, NOTED, 0.25); movil(c, 790, 1640, k * 1.12, t, { ang: 0.04 + 0.02 * w, dentro: (c) => { texto(c, 0, -210, "11:00 PM", 50, { color: "#3a4468" }); e.objeto(c, (c) => e.caja(c, -130, -140, 210, 90, 24, "#dfe6f2")); c.fillStyle = "#9aa5c0"; c.fillRect(-104, -112, 150, 12); c.fillRect(-104, -86, 100, 12); if (t > NOTED - 0.1) { const q = entra(t, NOTED - 0.1); c.save(); c.translate(24, 50); c.scale(q, q); e.objeto(c, (c) => e.caja(c, -130, -56, 260, 112, 30, "#5cc0ff")); texto(c, 0, 2, "Noted.", 80, { color: "#fff" }); c.restore(); } else for (let i = 0; i < 3; i++) { c.fillStyle = "#5cc0ff"; p.circulo(c, -20 + i * 44, 50 - 14 * Math.max(0, Math.sin(t * 9 - i)), 14); c.fill(); } } }); letrero(c, 540, 850, t > PARAULA - 0.3 ? "1 word" : "5. email at 11 PM", t > PARAULA - 0.3 ? 134 : 96, { fondo: "#ffd23f", k: entra(t, t > PARAULA - 0.3 ? PARAULA - 0.3 : ONZE - 0.5), ang: -0.03 });
  });
}
