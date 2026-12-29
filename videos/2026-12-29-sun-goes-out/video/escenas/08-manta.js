// «Then the sea freezes on top. And that ice works like a blanket. Down below, there's still water.» Corte del mar: el hielo arriba, con costuras de manta; los peces abajo, tan tranquilos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, estrelles, neva, peix, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "then@8", GEL = f.en("freezes"), MANTA = f.en("blanket"), AIGUA = f.en("water");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#1d1c4a"; c.fillRect(-900, -900, 2900, 3800); estrelles(c, t, 0.8); c.fillStyle = "#2f7fd0"; c.fillRect(-900, 1240, 2900, 2000); c.fillStyle = "#2468b4"; c.fillRect(-900, 1780, 2900, 2000); neva(c, t, 14); const u = p.suaviza(p.rango(t, GEL - 0.2, GEL + 0.6)), m = p.rango(t, MANTA - 0.3, MANTA + 0.1), H = 200 * u; if (u > 0) { e.objeto(c, (c) => e.caja(c, -80, 1220, 1240, H, 20, m > 0.5 ? "#ff9ec2" : "#dff2ff")); if (m > 0.5) { for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? "#ffd23f" : "#fff"; c.fillRect(-20 + i * 130, 1234, 66, H - 28); } c.strokeStyle = "#1f1b3d"; c.lineWidth = 6; c.setLineDash([26, 18]); c.beginPath(); c.moveTo(-80, 1244); c.lineTo(1160, 1244); c.moveTo(-80, 1196 + H); c.lineTo(1160, 1196 + H); c.stroke(); c.setLineDash([]); } else { c.strokeStyle = "#9fcff0"; c.lineWidth = 8; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(90 + i * 220, 1240); c.lineTo(140 + i * 220, 1240 + H * 0.5); c.lineTo(100 + i * 220, 1210 + H * 0.9); c.stroke(); } } } for (const [x, y, s, col, d] of [[0, 1560, 1.3, "#ff8a1f", 1], [420, 1740, 1.8, "#ffd23f", 1], [760, 1900, 1.2, "#ff5c8a", -1], [200, 2030, 1.5, "#8fe05c", -1], [900, 1610, 1, "#a895ff", 1]]) { const X = (((x + d * t * 110) % 1400) + 1400) % 1400 - 160; peix(c, X, y + 14 * Math.sin(t * 2 + x), s, t, col, d); } for (let i = 0; i < 9; i++) { const q = (t * 0.35 + i / 9) % 1; c.strokeStyle = "rgba(255,255,255," + 0.7 * (1 - q) + ")"; c.lineWidth = 6; p.circulo(c, (i * 0.618 % 1) * 1080, 2130 - 640 * q, 10 + 12 * q); c.stroke(); } const i = t > AIGUA - 0.35 ? 2 : m > 0.3 ? 1 : 0; letrero(c, 540, 850, ["frozen SEA", "ice = BLANKET", "still WATER"][i], [140, 118, 134][i], { fondo: ["#8fc3ff", "#ff9ec2", "#fff"][i], k: entra(t, [GEL - 0.1, MANTA - 0.2, AIGUA - 0.25][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
