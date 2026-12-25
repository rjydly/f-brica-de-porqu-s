// «Not to save the world. To do one tiny thing almost everybody forgets.» Teo se pone la capa y vuela; se la arrancan y le cae en la mano un boli.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, boli, estallido, gente, letrero, rayos, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "not@2", MUNDO = f.en("world"), COSITA = f.en("tiny"), OLVIDA = f.en("forgets");
export function pinta(c, t) {
  const n = t > COSITA - 0.35, u = p.rango(t, COSITA - 0.35, COSITA + 0.1), w = Math.sin(t * 7), y = n ? 1960 : 1880 - 60 * Math.sin(t * 4);
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.04], [MUNDO, 1], [COSITA, 1.02], [f.hasta + 0.4, 1.18]])(t) }, () => {
    rayos(c, n ? t * 0.3 : t * 3, n ? "#5a6bd8" : "#ff8f3c", n ? "#6878e2" : "#ffa25c", 1200); sombra(c, 540, 1976, 210); if (!n || u < 1) e.objeto(c, (c) => { c.save(); c.translate(540 + 900 * u * u, y - 560 - 500 * u); c.rotate(u * 2.4); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-90, 0); g.lineTo(90, 0); g.quadraticCurveTo(240, 220 + 40 * w, 270 + 40 * Math.sin(t * 9), 460); g.quadraticCurveTo(0, 400 + 40 * w, -270 - 40 * Math.sin(t * 9 + 1), 460); g.quadraticCurveTo(-240, 220, -90, 0); g.closePath(); }, "#ff3b4e"); c.restore(); }); const r = gente(c, TEO, { x: 540, suelo: y, alto: 1040, pose: n ? "quieto" : "arriba", cara: n ? (t > OLVIDA - 0.2 ? "listo" : "duda") : "contento", mira: n ? 0.7 : 0, miraY: n ? 0.3 : 0, giro: 0.04 * w, t, ...(n ? { manoD: [760, y - 560] } : {}) }); if (n) { const k = p.rango(t, COSITA - 0.2, COSITA + 0.02); boli(c, r.manoD[0] - 60, p.mezcla(300, r.manoD[1] + 80, k * k), 0.95, 0.5 + 0.05 * w); estallido(c, r.manoD[0], r.manoD[1], 280, p.rango(t, COSITA, COSITA + 0.2), "#ffe04a"); } if (t > MUNDO - 0.1 && !n) letrero(c, 540, 830, "SAVE THE WORLD", 100, { fondo: "#1f1b3d", color: "#ffe04a", k: p.rebota(p.rango(t, MUNDO - 0.1, MUNDO + 0.1)), ang: -0.03 });
  });
}
