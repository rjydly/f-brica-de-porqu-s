// «Send this to the friend who checks if the pan is hot. With a finger.» Lola, muy científica, acerca el dedo; la sartén abre los ojos y niega.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, cocina, gente, letrero, ojos, sarten, sombra, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", MIRA = f.en("checks"), DEDO = f.en("finger");
export function pinta(c, t) {
  const u = p.rango(t, MIRA, DEDO + 0.1), w = Math.sin(t * 5), g = t > f.en("with") - 0.1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [MIRA, 1], [f.hasta + 0.6, 1.14]])(t) }, () => {
    cocina(c, t, { campana: 0, a: "#ffd0a8", b: "#ffc69a", s: "#b8745a" }); c.strokeStyle = "#ff6a2c"; c.lineWidth = 13; c.lineCap = "round"; for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.moveTo(680 + i * 90, 1430 - 150 * q); c.quadraticCurveTo(706 + i * 90, 1390 - 150 * q, 680 + i * 90, 1350 - 150 * q); c.stroke(); } c.globalAlpha = 1; sarten(c, 780 + (g ? 6 * Math.sin(t * 40) : 0), 1470, 1.1, t, { lado: 1 }); ojos(c, 780 + (g ? 6 * Math.sin(t * 40) : 0), 1536, 0.85, t, { boca: null, cejas: g ? -0.9 : 0, mira: -0.8 }); sombra(c, 280, 1996, 170); const M = [p.mezcla(480, 560, u), p.mezcla(1560, 1400, u) + 6 * w]; const r = gente(c, LOLA, { x: 280, suelo: 1990, alto: 900, pose: "quieto", cara: g ? "listo" : "feliz", mira: 0.8, miraY: 0.2, giro: 0.04, t, manoD: M }); e.objeto(c, (c) => tira(c, [r.manoD[0], r.manoD[1], r.manoD[0] + 62, r.manoD[1] + 14], 26, "#7d4b32")); if (g) bocadillo(c, 600, 880, "please don't", 112, p.rebota(p.rango(t, f.en("with") - 0.1, f.en("with") + 0.1)), { ang: 0.02, lado: 1 }); else if (t > MIRA - 0.1) letrero(c, 540, 870, "for science", 112, { fondo: "#8fe05c", k: p.rebota(p.rango(t, MIRA - 0.1, MIRA + 0.1)), ang: -0.03 });
  });
}
