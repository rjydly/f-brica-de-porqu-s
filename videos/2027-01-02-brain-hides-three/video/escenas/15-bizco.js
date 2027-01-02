// «Send this to the friend who's staring at their own nose right now.» Bruno, en la cena, bizco, mirándose la nariz; Nora no entiende nada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, llum, bizco, flecha, rot, NORA, BRUNO } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", AMIC = f.en("friend"), MIRA = f.en("staring"), NAS = f.en("nose"), ARA = f.en("right");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MIRA, 1.0], [NAS, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd9b0", "#ffcf9e", 1900, "#c98a5c"); llum(c, 640, 1060, t); const n = t > MIRA - 0.1; gente(c, NORA, { x: 835, suelo: 2240, alto: 860, pose: "quieto", cara: n ? "duda" : "feliz", mira: -0.8, t }); const h = gente(c, BRUNO, { x: 350, suelo: 2300, alto: 1180, pose: "quieto", cara: "normal", giro: n ? 0.03 * Math.sin(t * 4) : 0, t, manoD: [560, 1800] }); if (n) { bizco(c, h); const s = h.radio / 190; flecha(c, h.cabeza[0] + 190 * s, h.cabeza[1] + 96 * s, 100 + 12 * Math.sin(t * 9), 3.1416, "#ff3b4e", { ancho: 40, k: entra(t, NAS - 0.1) }); } { const [x, y] = h.manoD; c.save(); c.translate(x, y); c.rotate(0.3); e.objeto(c, (c) => { e.caja(c, -9, -170, 18, 150, 6, "#c9cfe6"); e.caja(c, -36, -236, 72, 24, 8, "#c9cfe6"); for (const q of [-28, 0, 28]) e.caja(c, q - 7, -286, 14, 62, 5, "#c9cfe6"); e.bola(c, 0, -290, 34, "#e8503e"); }); c.restore(); }
    e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 540, 2090, 660, 110), "#ffffff"); e.pieza(c, (g) => p.ovalo(g, 300, 2070, 150, 36), "#8fdcff"); e.pieza(c, (g) => p.ovalo(g, 820, 2070, 150, 36), "#8fdcff"); }); for (const X of [270, 330, 800, 850]) e.objeto(c, (c) => e.bola(c, X, 2050, 32, X % 100 ? "#e8503e" : "#63c132"));
    rot(c, t, [[AMIC - 0.1, "that FRIEND"], [MIRA - 0.1, "still STARING", "#ffd23f"], [ARA - 0.1, "right NOW", "#ff3b4e", "#fff"]]);
  });
}
