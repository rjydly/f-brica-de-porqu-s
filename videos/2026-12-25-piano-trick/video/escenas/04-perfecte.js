// «They say no. They feel a little bad. Perfect. Don’t smile.» Bruno dice que no y se encoge, culpable; Nora, de cerca, aguanta la risa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, bocadillo, fondo, gente, letrero, sombra } from "../comun.js";
const f = voz.frase(4);
export const empieza = "they@4", NO = f.en("no"), MAL = f.en("bad"), PERFECTO = f.en("perfect"), RISA = f.en("smile");
export function pinta(c, t) {
  const n = t > PERFECTO - 0.12, w = Math.sin(t * 5), v = Math.sin(t * 34);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [MAL, 1.08], [PERFECTO - 0.12, 1.1], [PERFECTO, 1], [f.hasta + 0.4, 1.16]])(t) }, () => {
    if (!n) { fondo(c, "#a9c8ff", "#9dbefa", 1900, "#6f8fd0"); sombra(c, 540, 1996, 190); const m = t > f.en("feel") - 0.1; gente(c, BRUNO, { x: 540, suelo: 1990, alto: 940, pose: m ? "cuello" : "quieto", cara: m ? "triste" : "preocupado", mira: m ? 0.7 * w : 0, miraY: m ? 0.5 : 0, giro: m ? 0.03 : 0.09 * Math.sin(t * 12), t }); if (!m) bocadillo(c, 540, 860, "no.", 170, p.rebota(p.rango(t, NO - 0.15, NO + 0.05)), { ang: -0.03, lado: 1 }); else { e.objeto(c, (c) => p.nube && e.pieza(c, (g) => p.nube(g, 540, 900, 420, 170), "#8a92ab")); c.fillStyle = "#5cc0ff"; for (let i = 0; i < 6; i++) { const q = (t * 1.6 + i / 6) % 1; p.ovalo(c, 380 + i * 64, 990 + 90 * q, 8, 18); c.fill(); } } return; } fondo(c, "#ffb3cc", "#ffa8c4", 2400, "#d97a9c"); const r = t > RISA - 0.3; gente(c, NORA, { x: 540 + (r ? 6 * v : 0), suelo: 2560, alto: 1420, pose: r ? "boca" : "quieto", cara: r ? "ahogo" : "listo", mira: 0.8 * w, giro: 0.03 * w, t }); letrero(c, 540, 870, r ? "don't." : "perfect", 130, { fondo: r ? "#ff5c5c" : "#8fe05c", color: r ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, r ? RISA - 0.3 : PERFECTO - 0.1, (r ? RISA - 0.3 : PERFECTO - 0.1) + 0.2)), ang: -0.03 });
  });
}
