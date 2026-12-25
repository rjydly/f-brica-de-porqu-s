// «You need a ride to the airport. At four in the morning. Nobody loves you that much.» Nora con la maleta; el despertador marca las 4 y le da la espalda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, despertador, gente, letrero, maleta, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "you@2", AVION = f.en("airport"), CUATRO = f.en("four"), NADIE = f.en("nobody");
export function pinta(c, t) {
  const w = Math.sin(t * 5), k = p.rebota(p.rango(t, CUATRO - 0.25, CUATRO + 0.05)), g = p.suaviza(p.rango(t, NADIE - 0.1, NADIE + 0.3)), z = Math.cos(g * Math.PI);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [AVION, 1.02], [CUATRO, 1], [NADIE, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#3a3f8f"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#fff"; for (let i = 0; i < 26; i++) { p.circulo(c, (i * 197) % 1200 - 60, 620 + (i * 113) % 760, 3 + 3 * Math.abs(Math.sin(t * 2 + i))); c.fill(); } c.fillStyle = "#ffe9a8"; p.circulo(c, 880, 1010, 80); c.fill(); c.fillStyle = "#3a3f8f"; p.circulo(c, 915, 985, 70); c.fill(); const ax = 1200 - ((t * 260) % 1500); e.objeto(c, (c) => { c.save(); c.translate(ax, 1090 + 12 * w); c.scale(-1, 1); e.pieza(c, (h) => p.ovalo(h, 0, 0, 100, 28), "#fff"); e.pieza(c, (h) => p.poligono(h, [[-10, 8], [30, 8], [-40, 70], [-64, 70]]), "#4cc3ff"); e.pieza(c, (h) => p.poligono(h, [[-92, -6], [-60, -14], [-86, -66], [-112, -66]]), "#4cc3ff"); c.restore(); }); c.fillStyle = "#23265e"; c.fillRect(-900, 1900, 2900, 1000); sombra(c, 310, 1996, 180); gente(c, NORA, { x: 355, suelo: 1990, alto: 900, pose: "quieto", cara: g > 0.5 ? "triste" : k > 0.3 ? "preocupado" : "feliz", mira: k > 0.3 ? 0.8 : 0, giro: 0.02 * w, t }); maleta(c, 140, 2010, 0.74, t, { boca: g > 0.5 ? "mal" : "feliz", cejas: g > 0.5 ? -0.7 : 0, mira: 0.8 }); if (k > 0.03) { sombra(c, 780, 2006, 200); c.save(); c.translate(780, 2000); c.scale((Math.abs(z) < 0.08 ? 0.08 : z) * k, k); despertador(c, 0, 0, 1.12, t, { hora: 4, boca: "mal", cejas: 0.6, mira: -0.6, espalda: z < 0 ? 1 : 0 }); c.restore(); } if (t > CUATRO - 0.2) letrero(c, 540, 880, g > 0.5 ? "nobody" : "4:00 AM", g > 0.5 ? 130 : 146, { fondo: g > 0.5 ? "#fff" : "#ffd23f", k: p.rebota(p.rango(t, g > 0.5 ? NADIE + 0.15 : CUATRO - 0.2, (g > 0.5 ? NADIE + 0.15 : CUATRO - 0.2) + 0.2)), ang: -0.03 });
  });
}
