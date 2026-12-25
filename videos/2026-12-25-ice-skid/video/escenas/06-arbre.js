// «Then look where you want to go. Not at the tree.» El árbol saluda con las dos ramas, encantado; la cámara de Lola aparta la vista a la carretera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, arbol, bocadillo, cabina, flecha, gente, letrero, nieva, hielera, volante } from "../comun.js";
const f = voz.frase(6);
export const empieza = "then@6", QUIERES = f.en("want"), NO = f.en("not"), ARBOL = f.en("tree");
export function pinta(c, t) {
  const g = t > NO - 0.15, w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [QUIERES, 1], [NO - 0.15, 1.04], [NO, 1.02], [f.hasta + 0.4, 1.14]])(t) }, () => {
    if (!g) { cabina(c, t); gente(c, LOL, { x: 540, suelo: 2360, alto: 1100, pose: "quieto", cara: "normal", mira: p.recorrido([[f.desde, -0.9], [f.en("look"), -0.9], [QUIERES, 0.9]])(t), giro: 0.02 * Math.sin(t * 4), t, manoI: [360, 1890], manoD: [720, 1890] }); volante(c, 540, 2010, 215, 0.12 * Math.sin(t * 5)); e.objeto(c, (c) => { for (const q of [-1, 1]) e.bola(c, 540 + q * 188 , 1905 + q * 22 * Math.sin(t * 5), 50, "#7d4b32"); }); flecha(c, 780, 950, 190, 0, "#8fe05c"); letrero(c, 420, 900, "look there", 104, { fondo: "#8fe05c", k: p.rebota(p.rango(t, QUIERES - 0.4, QUIERES - 0.2)), ang: -0.03 }); return; }
    hielera(c, t); arbol(c, 540, 2040, 1.12, t, { boca: "risa", mira: 0, manoI: [-300, -480 + 50 * w], manoD: [300, -480 - 50 * w], ang: 0.03 * Math.sin(t * 5) }); nieva(c, t); if (t > ARBOL - 0.12) bocadillo(c, 340, 850, "hiii!", 120, p.rebota(p.rango(t, ARBOL - 0.12, ARBOL + 0.08)), { ang: -0.04, lado: 1 });
  });
}
