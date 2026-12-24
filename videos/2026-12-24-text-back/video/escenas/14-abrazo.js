// «But here’s the part nobody tells you. They didn’t miss you. They missed the cookies.» Bruno corre con los brazos abiertos hacia Iris... la esquiva y abraza el bote vacío que hay detrás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, bote, corazones, gente, polvo, sala, sombra } from "../comun.js";
const f = voz.frase(14), ellos = (voz.palabras ?? []).filter((q) => q.frase === 14 && /^they/i.test(q.dice));
export const empieza = "but@14", CORRE = f.en("part"), PASA = (ellos[1]?.desde ?? f.en("missed") - 0.25), ABRAZA = f.en("cookies");
export function pinta(c, t) {
  const u = p.recorrido([[CORRE, 0], [PASA, 0.55], [ABRAZA, 1]])(t), x = p.mezcla(-240, 760, u), anda = u > 0 && u < 1, w = Math.sin(t * 8), pasado = t > PASA + 0.1;
  p.pantalla(c, { x: p.recorrido([[f.desde, 480], [PASA, 500], [ABRAZA, 640], [f.hasta + 0.4, 660]])(t), y: 1110, zoom: p.recorrido([[f.desde, 1.12], [PASA, 1.02], [ABRAZA, 1.12], [f.hasta + 0.4, 1.24]])(t) }, () => {
    sala(c, t); sombra(c, 860, 1846, 210); if (u < 0.98) bote(c, 860, 1840, 0.74, null, { tapa: 0 }); sombra(c, 420, 1876, 160); gente(c, IRIS, { x: 420 - 60 * Math.sin(Math.PI * p.rango(t, PASA - 0.1, PASA + 0.4)), suelo: 1870, alto: 860, pose: pasado ? "jarras" : "arriba", cara: pasado ? (t > ABRAZA ? "enfado" : "susto") : "contento", mira: pasado ? 1 : -1, giro: 0.05 * w, t }); if (u > 0) { sombra(c, x, 1926, 170); if (anda) polvo(c, x - 110, 1920, 190, (t * 2.4) % 1, { dir: -1 }); if (u < 1) gente(c, BRUNO, { x, suelo: 1920, alto: 900, pose: "corre", ritmo: 1.3, cara: "contento", mira: 1, t, manoI: [x + 150, 1430], manoD: [x + 230, 1370] }); else { gente(c, BRUNO, { x: 740, suelo: 1920, alto: 900, pose: "quieto", cara: "contento", mira: 1, giro: 0.13 + 0.05 * Math.sin(t * 6), t }); bote(c, 890, 1880, 0.74, null, { tapa: 0 }); e.objeto(c, (c) => { for (const [a, b] of [[1500, 960], [1640, 990]]) { for (const [q, W] of [["#1f1b3d", 88], [BRUNO.ropa ?? "#4a7af0", 66]]) { c.strokeStyle = q; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(740, a - 20); c.lineTo(b, a + 10 + 6 * w); c.stroke(); } e.bola(c, b + 20, a + 12 + 6 * w, 40, "#ffd2b0"); } }); corazones(c, 930, 1290, t, { n: 6, ancho: 240, alto: 520, desde: ABRAZA }); } }
  });
}
