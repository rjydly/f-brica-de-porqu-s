// «Sea water. Tweezers. Hot water. No pee.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HEROE, cubo, fichas, pinzas, prohibido, rayos } from "../comun.js";
const f = voz.frase(15);
export const empieza = "sea@15", TODAS = [f.en("sea"), f.en("tweezers"), f.en("hot"), f.en("no")];
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#2f9ec9", "#3aaad5"); fichas(c, t, [{ T: TODAS[0], dice: "SEA WATER", tam: 66, color: "#ff8f5c", icono: (c, t) => cubo(c, 0, 60, 0.75, t, 0.08 * Math.sin(t * 6)) }, { T: TODAS[1], dice: "TWEEZERS", tam: 70, color: "#a06bff", icono: (c, t) => pinzas(c, 0, 110, 0.34, t, { abre: 0.5 + 0.5 * Math.sin(t * 8) }) }, { T: TODAS[2], dice: "HOT WATER", tam: 66, color: "#ff5c6c", icono: (c, t) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-130, 10], [130, 10], [100, 120], [-100, 120]], 14), "#4c8dff"); e.pieza(c, (g) => p.ovalo(g, 0, 10, 130, 26), "#7fd6f5"); c.strokeStyle = "#fff"; c.lineWidth = 15; c.lineCap = "round"; for (const q of [-60, 0, 60]) { c.beginPath(); c.moveTo(q, -30); c.quadraticCurveTo(q + 28 * Math.sin(t * 6 + q), -70, q, -120); c.stroke(); } } }, { T: TODAS[3], dice: "NO PEE", color: "#3fbf7f", icono: (c, t) => { p.persona(c, e, { x: 0, suelo: 122, alto: 270, quien: HEROE, pose: "arriba", cara: "contento", t }); prohibido(c, 0, -10, 100, 1); } }]);
  });
}
