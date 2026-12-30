// «Breathe. Find the glow. Pull.» Tres fichas: respira, busca el brillo, tira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, tirador, fichas, flecha, TEO } from "../comun.js";
const f = voz.frase(18);
export const empieza = "breathe@18", RESPIRA = f.en("breathe"), BRILLA = f.en("glow"), TIRA = f.en("pull");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#3a3785", "#353279"); c.save(); c.translate(0, 230); fichas(c, t, [{ T: RESPIRA, dice: "BREATHE", tam: 88, color: "#4c8dff", icono: (c, t) => { c.save(); p.circulo(c, 0, 0, 118); c.fillStyle = "#ffe0b8"; c.fill(); c.clip(); gente(c, TEO, { x: 0, suelo: 300, alto: 460 * (1 + 0.03 * Math.sin(t * 3)), pose: "quieto", cara: "feliz", t }); c.restore(); } }, { T: BRILLA, dice: "GLOW", color: "#22203f", icono: (c, t) => tirador(c, 0, 0, 0.9, t, 1) }, { T: TIRA, dice: "PULL", color: "#2fae6b", icono: (c, t) => flecha(c, 0, -80 + 12 * Math.sin(t * 6), 120, 1.571, "#fff", { ancho: 80 }) }]); c.restore();
  });
}
