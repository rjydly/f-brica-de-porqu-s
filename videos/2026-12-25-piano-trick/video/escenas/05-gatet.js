// «Oh. Okay. Then could you just take me to the airport?» Nora con ojos enormes y brillantes y una maletita diminuta; destellos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bocadillo, gente, maleta, rayos } from "../comun.js";
const f = voz.frase(5);
export const empieza = "oh@5", SOLO = f.en("just"), AVION = f.en("airport");
export function pinta(c, t) {
  const w = Math.sin(t * 4), k = p.suaviza(p.rango(t, f.en("then") - 0.2, SOLO));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [SOLO, 1.06], [f.hasta + 0.4, 1.18]])(t) }, () => {
    rayos(c, t, "#c9b8ff", "#bdaafb", 1400); const r = gente(c, NORA, { x: 540, suelo: 2520, alto: 1360, pose: "quieto", cara: k > 0.4 ? "feliz" : "triste", mira: 0, miraY: k > 0.4 ? -0.35 : 0.5, giro: 0.05 * w, t, manoI: [430, 1950], manoD: [650, 1950] }); if (k > 0.4) { const [x, y] = r.cabeza, R = r.radio; c.save(); c.translate(x, y); c.rotate(0.05 * w); for (const q of [-1, 1]) { const E = 1 + 0.05 * Math.sin(t * 6); e.objeto(c, (c) => e.bola(c, q * R * 0.4, R * 0.04, R * 0.34 * E, "#fff")); c.fillStyle = "#1f1b3d"; p.circulo(c, q * R * 0.38, R * 0.02, R * 0.27 * E); c.fill(); c.fillStyle = "#fff"; p.circulo(c, q * R * 0.38 - R * 0.09, -R * 0.09, R * 0.1); c.fill(); p.circulo(c, q * R * 0.38 + R * 0.1, R * 0.12, R * 0.055 + R * 0.02 * Math.sin(t * 9)); c.fill(); } c.restore(); } maleta(c, 540, 2020 + 8 * w, 0.62, t, { cejas: -0.7, boca: "feliz" }); c.fillStyle = "#fff"; if (k > 0.4) for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 0.7, z = 26 * Math.abs(Math.sin(t * 3 + i)); p.estrella(c, 540 + Math.cos(a) * 460, 1400 + Math.sin(a) * 340, 4, z + 6, (z + 6) * 0.35, 0); c.fill(); } if (t > SOLO - 0.2) bocadillo(c, 540, 870, "just the airport?", 92, p.rebota(p.rango(t, SOLO - 0.2, SOLO)), { ang: -0.02, lado: 1 }); void AVION;
  });
}
