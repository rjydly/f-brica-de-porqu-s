// «Five steps. And the fifth one ruins your life.» Cinco escalones: Teo sube contento; el quinto abre los ojos y enseña los dientes.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, rayos, entra, TEU, texto, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "five@2", CINC = f.en("fifth"), VIDA = f.en("life");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.03], [CINC, 1.02], [VIDA, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    rayos(c, t, "#cfe6ff", "#bfdcfb", 1500); const n = p.recorrido([[f.desde, 0], [CINC - 0.1, 3], [FIN, 3.15]])(t), m = t > CINC - 0.05, C = ["#8fe05c", "#5cc0ff", "#ffd23f", "#ff9c6b", "#ff4f5c"]; for (let i = 4; i >= 0; i--) { const x = 60 + i * 200, h = 160 + i * 150 + (i === 4 && m ? 20 * w : 0); e.objeto(c, (c) => e.caja(c, x, 2060 - h, i === 4 ? 420 : 210, h + 700, 14, C[i])); if (i < 4) texto(c, x + 104, 2060 - h + 80, String(i + 1), 110, { color: "#fff" }); else { const a = m ? 0.5 + 0.5 * Math.abs(Math.sin(t * 7)) : 0; if (!m) texto(c, x + 104, 2060 - h + 80, "5", 110, { color: "#fff" }); else { ojos(c, x + 112, 2060 - h + 130, 1.35, t, { boca: null, cejas: 0.9, mira: -0.8 }); const Y = 2060 - h + 250; c.fillStyle = "#5a1030"; p.ovalo(c, x + 112, Y + 50, 90, 26 + 64 * a); c.fill(); c.fillStyle = "#fff"; for (let k = -2; k <= 2; k++) { p.poligono(c, [[x + 112 + k * 32 - 16, Y + 28 - 40 * a + Math.abs(k) * 12], [x + 112 + k * 32 + 16, Y + 28 - 40 * a + Math.abs(k) * 12], [x + 112 + k * 32, Y + 60 - 20 * a + Math.abs(k) * 8]]); c.fill(); } } } } const i = Math.min(3, Math.floor(n + 0.001)), q = n - i, X = 165 + n * 200, Y = 2060 - 160 - (i + p.suaviza(p.rango(q, 0.5, 1))) * 150 - 90 * Math.sin(q * 3.14) * (m ? 0 : 1); gente(c, TEU, { x: X, suelo: Y, alto: 560, pose: m ? "tiembla" : "camina", cara: m ? "susto" : "feliz", mira: 0.8, miraY: m ? 0.3 : 0, t }); letrero(c, 470, 850, t > VIDA - 0.35 ? "ruins your life" : "5 easy steps", 112, { fondo: t > VIDA - 0.35 ? "#ff4f5c" : "#fff", color: t > VIDA - 0.35 ? "#fff" : undefined, k: entra(t, t > VIDA - 0.35 ? VIDA - 0.35 : f.desde + 0.2), ang: -0.03 });
  });
}
