// «That’s not a reason. Everybody there has to make copies. That’s the whole line!» La cola entera levanta sus papeles a la vez, indignada; Bruno, el que más.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLA, PIEL, estallido, gente, hoja, rayos, sombra, tiembla, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "that's@9", RAZON = f.en("reason"), TODOS = f.en("everybody"), COPIAS = f.en("copies"), COLA_T = f.en("line");
export function pinta(c, t) {
  const k = p.suaviza(p.rango(t, COPIAS - 0.2, COPIAS + 0.05)), [a, b] = tiembla(t, t > COLA_T ? COLA_T : COPIAS, 0.35, 22), w = Math.sin(t * 9), g = p.rango(t, TODOS - 0.2, TODOS + 0.1);
  p.pantalla(c, { x: 540 + a, y: 1150 + b, zoom: p.recorrido([[f.desde, 1.34], [RAZON, 1.3], [TODOS, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    rayos(c, t, "#ff7a5c", "#ff8a6e"); const L = [[190, 1500, 5], [540, 1470, 0], [890, 1500, 2], [170, 1960, 4], [910, 1960, 1], [540, 2010, 3]]; for (const [x, y, i] of L) { const n = i === 3, q = COLA[i]; if (!n && g <= 0) continue; const Y = y + (n ? 0 : 500 * (1 - p.rebota(g))) - 34 * k * Math.abs(Math.sin(t * 9 + i)), alto = n ? 900 : 760; sombra(c, x, y + 5, 150); const r = gente(c, q, { x, suelo: Y, alto, pose: "quieto", cara: k > 0.5 || (n && t > RAZON) ? "enfado" : n ? "duda" : "normal", mira: n ? 0.7 * w : 0, giro: 0.05 * Math.sin(t * 9 + i), t: t + i * 0.2, ...(k > 0 ? { manoD: [x + alto * 0.2, Y - alto * p.mezcla(0.35, 0.72, k)] } : {}) }); if (k > 0) { hoja(c, r.manoD[0] + 10, r.manoD[1] - 80, 0.85 * alto / 800, 0.14 * Math.sin(t * 11 + i)); e.objeto(c, (c) => e.bola(c, r.manoD[0], r.manoD[1], alto * 0.046, PIEL[q.piel])); } } estallido(c, 540, 1300, 800, p.rango(t, COPIAS, COPIAS + 0.2), "#fff"); if (t > COLA_T - 0.05) texto(c, 540, 1950, "HEY!", 230, { color: "#ffe27a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, COLA_T - 0.05, COLA_T + 0.12)), ang: -0.06 + 0.02 * w });
  });
}
