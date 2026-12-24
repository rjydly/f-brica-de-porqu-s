// «Just never play the robot in Tokyo. It wins every single time.» Una mano robot con un ojo rojo; cinco manos seguidas pasan por delante y pierden todas; el marcador sube sin parar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { mano, robot, texto, estallido } from "../comun.js";
const f = voz.frase(13);
export const empieza = "just@13", ROBOT = f.en("robot"), GANA = f.en("wins"), FIN = f.en("time");
const PASE = [["tijera", "piedra", "#ffd2b0", "#ff7a3d"], ["piedra", "papel", "#7d4b32", "#ffc83d"], ["papel", "tijera", "#eeb083", "#63c132"], ["tijera", "piedra", "#b97a50", "#17b3a3"], ["piedra", "papel", "#ffd2b0", "#f2559a"]];
export const DESDE = GANA - 0.35, CADA = 0.36;
export function pinta(c, t) {
  const i = Math.max(-1, Math.min(4, Math.floor((t - DESDE) / CADA))), u = p.limita((t - DESDE - i * CADA) / CADA), sube = p.llega(p.rango(t, f.desde + 0.1, ROBOT)), w = Math.sin(t * 9), n = i < 0 ? 0 : i + (u > 0.35 ? 1 : 0), fin = t > DESDE + 5 * CADA;
  p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[f.desde, 1.12], [ROBOT + 0.2, 1], [GANA, 1.04], [f.hasta + 0.5, 1.12]])(t) }, () => {
    c.fillStyle = "#2b2a5e"; c.fillRect(-900, -900, 2900, 3900); for (let k = 0; k < 12; k++) { const x = -260 + k * 150, h = 420 + ((k * 137) % 460); c.fillStyle = "#3c3a80"; c.fillRect(x, 1500 - h, 130, h + 100); c.fillStyle = ["#ff5c9c", "#4cc9f0", "#ffd23c"][k % 3]; for (let j = 0; j < 7; j++) if ((k * 3 + j) % 3) c.fillRect(x + 22 + (j % 2) * 50, 1540 - h + j * 56, 32, 26); } c.fillStyle = "#1d1c45"; c.fillRect(-900, 1560, 2900, 1500); c.strokeStyle = "#ff5c9c"; c.lineWidth = 9; for (let k = 0; k < 10; k++) { c.beginPath(); c.moveTo(540 + (k - 4.5) * 130, 1560); c.lineTo(540 + (k - 4.5) * 460, 2200); c.stroke(); }
    const g = i < 0 ? "piedra" : PASE[i][1]; robot(c, 740, p.mezcla(2200, 1230, sube) - 20 * Math.abs(w), 1.18, t, g, { mira: -0.8, miraY: 0.3 * w, luz: i >= 0 && !fin && u > 0.2 && u < 0.7 ? 1 : 0 });
    if (i >= 0) { const [a, , piel, manga] = PASE[i], y = fin ? 1260 : p.recorrido([[0, 2100], [0.3, 1240], [0.62, 1260], [1, i === 4 ? 1260 : 2200]])(u); mano(c, 270, y, 1.0, t, a, { piel, manga, ang: 0.08 * w + (u > 0.5 || fin ? -0.2 : 0), cara: u > 0.4 || fin ? "mal" : "feliz", mira: 1 }); if (!fin) estallido(c, 500, 1130, 260, p.rango(u, 0.34, 0.62), "#ffd23c"); }
    if (i >= 0) { e.objeto(c, (c) => e.caja(c, 330, 600, 420, 190, 30, "#1f1b3d")); texto(c, 540, 698, `0 - ${n}`, 140, { color: "#7dffb0", contorno: "#1f1b3d", k: 1 + 0.2 * p.latido(t, DESDE + i * CADA + 0.4 * CADA, 0.12) }); }
  });
}
