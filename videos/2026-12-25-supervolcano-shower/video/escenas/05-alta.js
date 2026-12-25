// «Day one. Near the volcano, the ash is taller than you.» Una regla; la ceniza sube y le pasa la cabeza; solo queda la mano de Teo saludando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEOT, ceniza, gente, letrero, tira, volcan } from "../comun.js";
const f = voz.frase(5);
export const empieza = "day@5", CERCA = f.en("near"), ALTA = f.en("taller");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, CERCA, ALTA + 0.45)), y = p.mezcla(2020, 1180, u), w = Math.sin(t * 5), h = u > 0.82;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [CERCA, 1], [ALTA, 1.03], [f.hasta + 0.5, 1.1]])(t) }, () => {
    c.fillStyle = "#b8a0b0"; c.fillRect(-900, -900, 2900, 3700); volcan(c, 780, 1700, 0.85, t, { ruge: 1, hincha: 0.2, boca: "risa", cejas: 0.8, mira: -0.7 }); c.fillStyle = "#8a7a90"; c.fillRect(-900, 1660, 2900, 1200); ceniza(c, t, { col: "#6e6880", n: 60, v: 0.3 }); e.objeto(c, (c) => { e.caja(c, 80, 1060, 110, 980, 10, "#ffd23f"); }); c.fillStyle = "#1f1b3d"; for (let i = 0; i < 12; i++) c.fillRect(84, 1130 + i * 78, i % 2 ? 40 : 66, 9); gente(c, TEOT, { x: 420, suelo: 2010, alto: 800, pose: "saluda", cara: u > 0.5 ? "susto" : "duda", mira: 0, miraY: u > 0.3 ? 0.6 : 0, giro: 0.03 * w, t }); if (u > 0) { c.fillStyle = "#a39db4"; c.beginPath(); c.moveTo(-900, 3000); for (let i = 0; i <= 30; i++) c.lineTo(-900 + i * 100, y + 18 * Math.sin(i * 1.3 + t)); c.lineTo(2100, 3000); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; c.beginPath(); for (let i = 0; i <= 30; i++) c.lineTo(-900 + i * 100, y + 18 * Math.sin(i * 1.3 + t)); c.stroke(); c.fillStyle = "#8f89a2"; for (let i = 0; i < 26; i++) { const Y = y + 60 + (i * 97) % 760; p.circulo(c, (i * 173) % 1100, Y, 10); c.fill(); } } if (h) e.objeto(c, (c) => { tira(c, [500, y + 40, 510 + 20 * w, y - 90], 46, "#4cc3ff"); e.bola(c, 512 + 26 * w, y - 120, 40, "#b97a50"); }); letrero(c, 540, 870, h ? "hi. down here." : "day 1", h ? 104 : 124, { fondo: h ? "#ffd23f" : "#2b2a45", color: h ? "#1f1b3d" : "#ffd23f", k: 1, ang: -0.02 });
  });
}
