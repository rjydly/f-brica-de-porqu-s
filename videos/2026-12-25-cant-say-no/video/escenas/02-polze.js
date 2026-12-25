// «Saturday. Karaoke. Forty people. And your thumb types, sounds fun! Your thumb is a liar.» Los mensajes caen en el móvil; el pulgar escribe «sounds fun!» y le crece la nariz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { globo, letrero, movil, pulgar, rayos } from "../comun.js";
const f = voz.frase(2);
export const empieza = "saturday@2", KARAOKE = f.en("karaoke"), GENTE_ = f.en("forty"), ESCRIBE = f.en("sounds"), MIENTE = f.en("liar");
export function pinta(c, t) {
  const M = [["Saturday?", f.desde, 230, "#fff"], ["karaoke!!", KARAOKE, 230, "#fff"], ["40 people", GENTE_, 230, "#fff"]], u = p.rango(t, f.en("types") - 0.2, ESCRIBE + 0.35), n = p.rebota(p.rango(t, MIENTE - 0.25, MIENTE + 0.05)) * (t > MIENTE - 0.25), g = t > f.en("your", 2) - 0.1, tap = u > 0 && u < 1 ? 26 * Math.abs(Math.sin(t * 16)) : 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [GENTE_, 1], [ESCRIBE, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#bfe0ff", "#b2d6fa", 1500); movil(c, 400, 1540, 1.35, t, { ang: -0.03, dentro: (c) => { M.forEach(([s, T, w, col], i) => { const k = p.rebota(p.rango(t, T - 0.1, T + 0.12)); if (t > T - 0.1) { c.save(); c.translate(-140, -260 + i * 100); c.scale(k, k); globo(c, 0, 0, w, 78, s, 42, col); c.restore(); } }); const S = "sounds fun!", q = S.slice(0, Math.ceil(S.length * u)); if (u > 0) { globo(c, -120, 60, 266, 84, q, 42, "#8fe05c"); } c.fillStyle = "#c9d6ea"; for (let i = 0; i < 12; i++) { c.beginPath(); c.roundRect(-150 + (i % 6) * 51, 180 + (i > 5 ? 54 : 0), 43, 44, 8); c.fill(); } } }); pulgar(c, 760 - 60 * (tap > 0 ? 1 : 0), 1690 + tap, 1.15, t, { ang: g ? 0.1 : -0.5, nariz: 0, boca: g ? "raya" : "risa", mira: g ? 0.3 : -0.8, cejas: g ? -0.6 : 0.2 }); if (n > 0.02) { c.save(); c.translate(760, 1690); c.rotate(0.1); c.scale(1.15, 1.15); e.objeto(c, (c) => { c.lineCap = "round"; for (const [W, col] of [[62, "#1f1b3d"], [46, "#ffb98f"]]) { c.strokeStyle = col; c.lineWidth = W; c.beginPath(); c.moveTo(10, 140); c.lineTo(40 + 170 * n, 118); c.stroke(); } }); c.restore(); } if (g) letrero(c, 540, 870, "LIAR", 150, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, MIENTE - 0.2, MIENTE)) * (t > MIENTE - 0.2 ? 1 : 0), ang: -0.04 });
  });
}
