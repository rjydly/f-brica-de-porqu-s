// «And in your next hotel, before you check the minibar, count the doors to the exit. In the dark, your hand can count them again.» Pasillo: puertas que se numeran 1, 2, 3; se apaga la luz y la mano las vuelve a contar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PIEL, albornoz, letrero, sombra, texto, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", CUENTA = f.en("count"), SALIDA = f.en("exit"), OSCURO = f.en("dark"), OTRA = f.en("again");
export function pinta(c, t) {
  const n = t > f.en("in", 2) - 0.12, u = n ? p.rango(t, OSCURO, f.hasta) : p.rango(t, CUENTA - 0.2, SALIDA), T0 = f.en("minibar") - 0.2, N = Math.min(3, Math.floor(u * 3.4)), w = Math.sin(t * 10), y = 1760;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [CUENTA, 1], [SALIDA, 1.03], [OSCURO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    c.fillStyle = "#f2c98f"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#b8344a"; c.fillRect(-900, y, 2900, 1200); e.objeto(c, (c) => { for (let i = 0; i < 3; i++) { const x = 160 + i * 250, on = i < N; e.caja(c, x - 105, y - 520, 210, 522, 12, on ? "#5cb87a" : "#a8613a"); e.bola(c, x + 76, y - 250, 15, "#ffd23f"); } e.caja(c, 815, y - 520, 230, 522, 12, "#2f9a5a"); }); for (let i = 0; i < 3; i++) if (i < N) texto(c, 160 + i * 250, y - 390, String(i + 1), 150, { color: "#fff", contorno: "#1f1b3d", k: 1 }); if (n) { c.fillStyle = "rgba(14,10,40,0.78)"; c.fillRect(-900, -900, 2900, 3700); } e.objeto(c, (c) => e.caja(c, 800, y - 650, 260, 104, 16, "#5cd04a")); texto(c, 930, y - 594, "EXIT", 78, { color: "#fff" }); const X = p.mezcla(175, 830, u); if (!n) { sombra(c, X, 2010, 150); albornoz(c, { x: X, suelo: 2004, alto: 660, pose: u > 0 && u < 1 ? "camina" : "quieto", cara: "listo", mira: 0.7, giro: 0.02 * w, t }); } else { e.objeto(c, (c) => { tira(c, [X - 380, 2300, X - 160, 1960, X, y - 180], 110, "#c9d4ee"); e.bola(c, X, y - 200, 66, PIEL); for (let i = 0; i < 4; i++) tira(c, [X - 40 + i * 27, y - 230, X - 48 + i * 32, y - 320 + (i % 3 ? 0 : 16)], 26, PIEL); }); for (let i = 0; i < 3; i++) if (i < N) texto(c, 160 + i * 250, y - 390, String(i + 1), 150, { color: "#ffd23f", contorno: "#1f1b3d" }); } if (!n && t > T0) letrero(c, 540, 880, t > CUENTA - 0.2 ? "1, 2, 3, exit" : "wait, minibar", 106, { fondo: t > CUENTA - 0.2 ? "#8fe05c" : "#fff", k: p.rebota(p.rango(t, t > CUENTA - 0.2 ? CUENTA - 0.2 : T0, (t > CUENTA - 0.2 ? CUENTA - 0.2 : T0) + 0.2)), ang: -0.03 }); void OTRA;
  });
}
