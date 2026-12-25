// «Now steer that way. Gently. The road is that way. The tree is not.» Lola gira suave; desde arriba, el coche se endereza en la carretera; el árbol, al lado, se queda con la mano tendida.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, arbol, cabina, coche, gente, hielera, letrero, nieva, volante } from "../comun.js";
const f = voz.frase(8);
export const empieza = "now@8", GIRA = f.en("steer"), SUAVE = f.en("gently"), CARRETERA = f.en("road"), ARBOL = f.en("tree");
export function pinta(c, t) {
  const g = t > f.en("the") - 0.12, u = p.suaviza(p.rango(t, GIRA - 0.1, SUAVE + 0.5)), w = Math.sin(t * 5), v = t - f.en("the");
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [SUAVE, 1.02], [f.en("the") - 0.12, 1.06], [CARRETERA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (!g) { cabina(c, t); const A = -0.5 + 0.9 * u; gente(c, LOL, { x: 540, suelo: 2360, alto: 1100, pose: "quieto", cara: u > 0.5 ? "listo" : "preocupado", mira: 0.8, giro: 0.04 * u, t, manoI: [540 - 200 * Math.cos(A * 0.6), 1960 - 200 * Math.sin(A * 0.6) - 60], manoD: [540 + 200 * Math.cos(A * 0.6), 1960 + 200 * Math.sin(A * 0.6) - 60] }); volante(c, 540, 2010, 215, A); e.objeto(c, (c) => { for (const q of [-1, 1]) { const a = -1.5708 + q * 1.05 + A * 0.6; e.bola(c, 540 + 215 * Math.cos(a), 2010 + 215 * Math.sin(a), 50, "#7d4b32"); } }); letrero(c, 540, 880, t > SUAVE - 0.2 ? "gently..." : "that way", 118, { fondo: "#8fe05c", k: p.rebota(p.rango(t, t > SUAVE - 0.2 ? SUAVE - 0.2 : GIRA - 0.1, (t > SUAVE - 0.2 ? SUAVE - 0.2 : GIRA - 0.1) + 0.2)), ang: -0.03 }); return; }
    hielera(c, t, { avance: v * 500 }); const s = p.rango(t, f.en("the"), CARRETERA), X = p.mezcla(980, 180, p.rango(t, f.en("the"), f.hasta + 0.2)); arbol(c, X, 1900, 0.8, t, { boca: t > ARBOL - 0.2 ? "mal" : "raya", cejas: -0.7, mira: 0.8, manoI: [-240, -300], manoD: [320, -300 + 20 * w] }); coche(c, 620, 2080, 0.96, t, { ang: 0.16 * (1 - s) * Math.sin(t * 9), gira: t * 9, boca: "feliz", mira: 0.8, bota: 5, dentro: (c) => gente(c, LOL, { x: 0, suelo: 60, alto: 440, pose: "quieto", cara: "feliz", mira: 0.8, t }) }); nieva(c, t, 30, -300); letrero(c, 540, 870, t > ARBOL - 0.2 ? "tree: no" : "road: yes", 122, { fondo: t > ARBOL - 0.2 ? "#ff5c5c" : "#8fe05c", color: t > ARBOL - 0.2 ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, t > ARBOL - 0.2 ? ARBOL - 0.2 : CARRETERA - 0.2, (t > ARBOL - 0.2 ? ARBOL - 0.2 : CARRETERA - 0.2) + 0.2)), ang: -0.03 });
  });
}
