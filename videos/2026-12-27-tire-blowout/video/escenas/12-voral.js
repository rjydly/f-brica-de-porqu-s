// «Pull over, far from the traffic. Hazard lights on.» El coche, aparcado lejos del tráfico, guiña los intermitentes como si bailara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, campo, coche, LOL, coixo, sombra, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "pull@12", LEJOS = f.en("far"), LUCES = f.en("hazard");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [LUCES, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.desde, LEJOS + 0.3)), on = t > LUCES - 0.1 && Math.sin(t * 9) > 0; campo(c, t, { vx: 0, y: 1380, cielo: "#a9dcf7" }); c.fillStyle = "#565d7a"; c.fillRect(-900, 1440, 2900, 1500); c.fillStyle = "#fff"; c.fillRect(-900, 1700, 2900, 20); for (let i = 0; i < 2; i++) { const X = ((t * 1500 + i * 1100) % 2400) - 600; coche(c, X, 1660, 0.6, t + i, { col: i ? "#5cc0ff" : "#ffd23f", gira: t * 20, boca: "o" }); } const x = 540, y = p.mezcla(1760, 2040, u); sombra(c, x, y + 6, 400); coixo(c, x, y, 1.15, t, { boca: on ? "risa" : "feliz", cejas: 0.2, mira: 0, ang: 0.035 + (on ? 0.02 : -0.01), dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 470, cara: "contento", t }) }); if (on) for (const q of [-1, 1]) { const X = x + q * 420, Y = y - 90; c.fillStyle = "rgba(255,170,40,0.3)"; p.circulo(c, X, Y, 150); c.fill(); e.objeto(c, (c) => e.bola(c, X, Y, 46, "#ffaa28")); } letrero(c, 540, 850, t > LUCES - 0.1 ? "blink blink" : "5. pull over", 130, { fondo: t > LUCES - 0.1 ? "#ffaa28" : "#8fe05c", k: entra(t, t > LUCES - 0.1 ? LUCES - 0.1 : f.desde + 0.1), ang: -0.03 });
  });
}
