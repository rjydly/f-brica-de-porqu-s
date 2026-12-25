// «So next time, leave the shark at home. Ask about the dog. And then, ask one more.» El tiburón, en el sofá con mando y palomitas; Teo, agachado, rasca al perro; sale otro signo de interrogación.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, bar, corazones, duda, fondo, gente, letrero, perro, sombra, tiburon, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", CASA = f.en("home"), PERRO = f.en("dog"), MAS = f.en("more");
export function pinta(c, t) {
  const n = t > f.en("ask") - 0.1, w = Math.sin(t * 6), k = p.rebota(p.rango(t, MAS - 0.4, MAS - 0.1));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [CASA, 1.08], [f.en("ask"), 1], [f.hasta + 0.4, 1.07]])(t) }, () => {
    if (!n) { fondo(c, "#4a5fa8", "#4457a0", 1860, "#2f3c78"); c.fillStyle = `rgba(143,220,255,${0.2 + 0.06 * Math.sin(t * 5)})`; p.poligono(c, [[1080, 1300], [1080, 1800], [0, 2100], [0, 900]]); c.fill(); e.objeto(c, (c) => { e.caja(c, 60, 1330, 860, 440, 70, "#ff7a5c"); }); tiburon(c, 480, 1460, 0.98, t, { brazos: 0, boca: "feliz", cierra: 0 }); e.objeto(c, (c) => { e.caja(c, 0, 1620, 980, 270, 60, "#ff8f73"); for (const x of [-30, 870]) e.caja(c, x, 1500, 150, 400, 60, "#ff7a5c"); e.pieza(c, (g) => p.poligono(g, [[560, 1500], [740, 1500], [715, 1690], [585, 1690]]), "#fff"); for (const x of [590, 650, 710]) e.bola(c, x, 1490 - 8 * Math.abs(Math.sin(t * 5 + x)), 34, "#ffe9a8"); }); c.fillStyle = "#ff3b4e"; for (const x of [596, 656]) c.fillRect(x, 1530, 26, 156); if (t > CASA - 0.2) letrero(c, 540, 850, "stay.", 130, { k: p.rebota(p.rango(t, CASA - 0.2, CASA)), ang: -0.03 }); return; }
    bar(c, t, { a: "#ff9dbf", b: "#ff90b6", s: "#d0608c" }); sombra(c, 880, 1966, 140); gente(c, NORA, { x: 880, suelo: 1960, alto: 800, pose: "boca", cara: "contento", mira: -0.8, giro: 0.04 * w, t }); sombra(c, 550, 1996, 130); sombra(c, 230, 1996, 170); perro(c, 550, 1990 - 16 * Math.abs(Math.sin(t * 9)), 0.95, t); gente(c, TEO, { x: 230, suelo: 1990, alto: 820, pose: "agachado", cara: "feliz", mira: 0.8, giro: 0.05 * w, t }); corazones(c, 550, 1470, t, { n: 7, ancho: 420, alto: 330, tam: 46 }); if (t > f.en("then") - 0.1) duda(c, 330, 1120, 0.72 * p.rebota(p.rango(t, f.en("then") - 0.1, f.en("then") + 0.15)), t, { salta: 1 }); if (k > 0.02) duda(c, 620, 1120, 0.72 * k, t + 0.3, { salta: 1, col: "#6fe0ff" });
  });
}
