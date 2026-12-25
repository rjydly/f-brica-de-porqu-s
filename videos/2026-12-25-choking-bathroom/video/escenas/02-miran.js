// «But people do it. Because choking is bad. But everyone looking at you is worse.» Todo el restaurante gira la cabeza a la vez; Samir, morado, sonríe con los mofletes llenos y saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, IRIS, LOLA, NORA, TEO, SAMIR, ROJO, gente, mesa, ojos, resto, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "but@2", MAL = f.en("bad"), MIRAN = f.en("looking"), PEOR = f.en("worse");
export function pinta(c, t) {
  const n = t > MIRAN - 0.15, w = Math.sin(t * 6), G = [[NORA, 110], [ABUELO, 390], [IRIS, 690], [TEO, 970]];
  p.pantalla(c, { x: 540, y: p.mezcla(1150, 1200, p.rango(t, MIRAN, f.hasta)), zoom: p.recorrido([[f.desde, 1.1], [MAL, 1], [MIRAN, 1.04], [f.hasta + 0.4, 1.2]])(t) }, () => {
    resto(c, t); G.forEach(([q, x], i) => { gente(c, q, { x, suelo: 1960, alto: 780, pose: "quieto", cara: n ? "duda" : "feliz", mira: n ? (x < 540 ? 1 : -1) : x < 540 ? -0.9 : 0.9, miraY: n ? 0.5 : 0, giro: n ? 0 : 0.05 * Math.sin(t * 5 + i), t: t + i }); }); gente(c, SAMIR, { x: 540 + (n ? 4 * Math.sin(t * 44) : 0), suelo: 2160, alto: 1000, pose: n ? "saluda" : "cuello", cara: n ? "contento" : "ahogo", mira: 0, giro: 0.03 * w, t, tinte: ["#c04aa0", 0.4] }); if (n) for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; c.save(); c.globalAlpha = 1 - u; c.fillStyle = "#7fd6ff"; p.circulo(c, 400 + i * 140, 1370 + 160 * u, 20); c.fill(); c.restore(); } if (n) G.forEach(([, x], i) => texto(c, x + (x < 540 ? 60 : -60), 960 + 16 * Math.sin(t * 4 + i), "?", 150, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, MIRAN - 0.1 + i * 0.06, MIRAN + 0.1 + i * 0.06)) })); mesa(c, 540, 1950, 1.2, t);
  });
}
