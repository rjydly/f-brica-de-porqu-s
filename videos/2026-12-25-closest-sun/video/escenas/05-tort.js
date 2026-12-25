// «The truth is, the Earth is crooked. It leans. Like you, on New Year’s Eve.» La Tierra, con su eje, se tuerce; luego gorro de fiesta, y Teo, igual de torcido, apoyado en ella.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, confeti, espacio, fondo, gente, letrero, sombra, tierra } from "../comun.js";
const f = voz.frase(5);
export const empieza = "the@5", TORCIDA = f.en("crooked"), COMO = f.en("like");
export function pinta(c, t) {
  const n = t > COMO - 0.15, a = 0.41 * p.rebota(p.rango(t, TORCIDA - 0.15, TORCIDA + 0.25)), w = Math.sin(t * 3.4);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [TORCIDA, 1], [COMO - 0.16, 1.1], [COMO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    if (!n) { espacio(c, t); c.setLineDash([20, 22]); c.strokeStyle = "rgba(255,255,255,0.45)"; c.lineWidth = 9; c.beginPath(); c.moveTo(540, 860); c.lineTo(540, 1960); c.stroke(); c.setLineDash([]); tierra(c, 540, 1410, 330, t, { ang: a + 0.02 * w, eje: 1, boca: a > 0.2 ? "o" : "feliz", mira: a > 0.2 ? 0.6 : 0, cejas: a > 0.2 ? -0.7 : 0 }); if (t > TORCIDA + 0.1) letrero(c, 820, 1010, "23.4°", 110, { fondo: "#ffd23f", k: p.rebota(p.rango(t, TORCIDA + 0.1, TORCIDA + 0.3)), ang: 0.05 }); return; }
    fondo(c, "#4a2f8f", "#432a84", 1900, "#2f1d63"); sombra(c, 330, 1986, 210); sombra(c, 760, 1986, 190); tierra(c, 320 + 10 * w, 1680, 230, t, { ang: 0.41 + 0.07 * w, gorro: 1, boca: "risa", cierra: Math.sin(t * 2) > 0.7 ? 1 : 0, mira: 0.6 }); const r = gente(c, TEO, { x: 800 + 10 * w, suelo: 1980, alto: 860, pose: "arriba", cara: "contento", mira: -0.4, giro: -0.41 - 0.07 * w, t }), [x, y] = r.cabeza, R = r.radio; c.save(); c.translate(x, y); c.rotate(-0.41 - 0.07 * w); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[-R * 0.4, -R * 0.8], [R * 0.4, -R * 0.8], [0, -R * 1.7]]), "#4cc9f0"); e.bola(c, 0, -R * 1.72, R * 0.13, "#ffe04a"); }); c.restore(); for (let i = 0; i < 2; i++) confeti(c, 300 + i * 480, 1300, t, COMO - 0.1 + i * 0.5, { n: 26 });
  });
}
