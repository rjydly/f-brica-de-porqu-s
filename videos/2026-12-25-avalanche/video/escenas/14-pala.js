// «Send this to the friend who’d bring a shovel for you.» Iris, envuelta en una manta, y Nora, con la pala al hombro y chocolate caliente; un corazón.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRI, NOR, copos, corazones, gente, gorro, nevada, pala, sombra, tira, alud } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIGA = f.en("friend"), PALA = f.en("shovel");
export function pinta(c, t) {
  const w = Math.sin(t * 4), k = p.rebota(p.rango(t, PALA - 0.25, PALA + 0.05));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [AMIGA, 1.06], [PALA, 1.02], [f.hasta + 0.6, 1.14]])(t) }, () => {
    nevada(c, t, { a: "#ffd9b8", b: "#ffe8d4" }); copos(c, t, 18); sombra(c, 330, 1996, 180); const r = gente(c, IRI, { x: 330, suelo: 1990, alto: 860, pose: "quieto", cara: t > AMIGA ? "feliz" : "preocupado", mira: 0.8, giro: 0.02 * w, t }); gorro(c, r); e.objeto(c, (c) => { const [x, y] = r.pecho; e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - 90, y - 90); g.quadraticCurveTo(x, y - 40, x + 90, y - 90); g.quadraticCurveTo(x + 190, y + 60, x + 160, y + 270); g.quadraticCurveTo(x, y + 310 + 8 * w, x - 160, y + 270); g.quadraticCurveTo(x - 190, y + 60, x - 90, y - 90); g.closePath(); }, "#5cb87a"); }); sombra(c, 740, 1996, 180); const q = gente(c, NOR, { x: 740, suelo: 1990, alto: 880, pose: "quieto", cara: "contento", mira: -0.7, giro: 0.03 * w, t, manoI: [560, 1650 + 8 * w], manoD: [900, 1610] }); gorro(c, q, "#ffd23f"); e.objeto(c, (c) => { const [x, y] = q.manoI; tira(c, [x - 60, y - 40, x - 100, y - 20, x - 60, y + 20], 16, "#ff8f5c"); e.caja(c, x - 70, y - 70, 110, 110, 24, "#ff8f5c"); }); c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 11; c.lineCap = "round"; for (const z of [-40, 10]) { const [x, y] = q.manoI; c.beginPath(); c.moveTo(x + z, y - 90); c.quadraticCurveTo(x + z + 18 * w, y - 130, x + z, y - 170); c.stroke(); } pala(c, q.manoD[0] + 10, q.manoD[1] + 120, 0.9 * (0.75 + 0.25 * k), 3.14 + 0.1 * w); corazones(c, 540, 1060, t, { n: 5, ancho: 420, alto: 260, tam: 48 });
  });
}
