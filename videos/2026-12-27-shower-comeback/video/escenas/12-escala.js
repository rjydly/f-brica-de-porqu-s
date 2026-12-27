// «The French have a name for it. Staircase wit. Because you find it at the bottom of the stairs. When the party's over.» Arriba hay una fiesta; al pie de la escalera, un señor con peluca blanca se da una palmada en la frente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, letrero, NORA, TEO, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(12);
export const empieza = "the@12", FRANCESOS = f.en("french"), ESCALA = f.en("staircase"), BAIX = f.en("bottom"), ACABA = f.en("over");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [ESCALA, 1.05], [BAIX, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const o = p.rango(t, ACABA - 0.2, ACABA + 0.2); fondo(c, "#7a3f6a", "#72395f", 2060, "#4a2440"); e.objeto(c, (c) => { e.caja(c, 640, 1010, 700, 330, 10, "#ffe08a"); for (let i = 0; i < 8; i++) e.caja(c, 640 - i * 78, 1330 + i * 90, 900, 100, 6, i % 2 ? "#e8d2a8" : "#fff0cf"); }); for (let i = 0; i < 3; i++) gente(c, [IRIS, NORA, SAMIR][i], { x: 720 + i * 130, suelo: 1335 - 16 * Math.abs(Math.sin(t * 7 + i)), alto: 330, pose: "arriba", cara: "contento", t: t + i }); if (o > 0) { c.fillStyle = "rgba(40,18,50," + 0.8 * o + ")"; c.fillRect(640, 1000, 700, 336); } const h = Math.max(0, Math.sin(t * 5)), g = p.persona, x = 260; sombra(c, x, 2066, 190); const v = gente(c, { ...TEO, ropa: "#3f6fd8", franja: "#ffd23f", colorPelo: "#f4f4fa" }, { x, suelo: 2060, alto: 960, pose: "quieto", cara: t > BAIX - 0.3 ? "dolor" : "listo", mira: 0.6, miraY: -0.4, t, manoD: t > BAIX - 0.3 ? undefined : [440, 1560 + 20 * w], ...(t > BAIX - 0.3 ? { pose: "cabeza", giro: 0.05 * h } : {}) }), R = v.radio; e.objeto(c, (c) => { for (const q of [-1, 1]) for (let i = 0; i < 3; i++) e.bola(c, v.cabeza[0] + q * R * (1.0 + 0.04 * i), v.cabeza[1] - R * 0.1 + i * R * 0.42, R * 0.27, "#fff"); for (const [a, b] of [[-0.6, -0.95], [0, -1.12], [0.6, -0.95]]) e.bola(c, v.cabeza[0] + a * R, v.cabeza[1] + b * R, R * 0.4, "#fff"); }); void g; const m = t > BAIX - 0.3; letrero(c, 540, 850, m ? "OH! I should've said..." : "staircase wit", m ? 82 : 124, { fondo: m ? "#fff" : "#ffd23f", k: entra(t, m ? BAIX - 0.3 : ESCALA - 0.2), ang: -0.03 });
  });
}
