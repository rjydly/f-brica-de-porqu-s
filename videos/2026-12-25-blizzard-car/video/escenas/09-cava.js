// «So dig it out. Then open a window, just a little.» Samir cava como un perro; ¡pop!, el tapón sale volando y el fantasma detrás, por la ventana.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, estallido, fantasma, gente, nieve, paramo, sombra, coche, dentro } from "../comun.js";
import { tubo } from "./07-tubo.js";
const f = voz.frase(9);
export const empieza = "so@9", CAVA = f.en("dig"), ABRE = f.en("open"), VENTANA = f.en("window");
export function pinta(c, t) {
  const n = t > ABRE - 0.35, pop = p.rango(t, ABRE - 0.8, ABRE - 0.6), w = Math.sin(t * 22), k = p.suaviza(p.rango(t, ABRE, VENTANA)), g = p.rango(t, VENTANA, f.hasta + 0.5);
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.1], [ABRE - 0.35, 1], [ABRE, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    paramo(c, t); if (!n) { e.objeto(c, (c) => { e.caja(c, 760, 760, 800, 760, 120, "#ffb52e"); e.caja(c, 800, 1010, 110, 200, 40, "#ff5c6c"); }); tubo(c, 720, 1650, 0.8, t, { tapado: pop > 0 ? 0 : 1 - 0.3 * p.rango(t, CAVA, ABRE - 0.8), boca: pop > 0 ? "risa" : "o", cejas: pop > 0 ? 0 : -0.9, mira: -0.8 }); sombra(c, 330, 1966, 190); gente(c, FRIO, { x: 330, suelo: 1960, alto: 980, pose: "agachado", cara: pop > 0 ? "feliz" : "enfado", mira: 1, t, manoI: [440, 1640 + 60 * w], manoD: [500, 1640 - 60 * w] }); for (let i = 0; i < 9; i++) { const q = (t * 2.2 + i / 9) % 1; e.bola(c, 520 - 560 * q, 1650 - 520 * Math.sin(Math.PI * q) + (i % 3) * 40, 28 - (i % 3) * 6, "#fff", { grosor: 6 }); } if (pop > 0) { e.bola(c, 600 - 900 * pop, 1640 - 500 * pop, 105, "#fff"); estallido(c, 620, 1650, 420, pop, "#ffe04a"); } }
    else { coche(c, 540, 1900, 1.08, t, { dentro: dentro("contento", { mira: 0.7, giro: 0.05 * Math.sin(t * 6), t }), abre: k, nieva: 0.25 }); if (g > 0) fantasma(c, p.mezcla(480, 1100, g), p.mezcla(1380, 760, g), 0.62 + 0.3 * g, t, { boca: "o", cejas: -0.8, mira: 1 }); } nieve(c, t, { n: 38, viento: 0.6 });
  });
}
