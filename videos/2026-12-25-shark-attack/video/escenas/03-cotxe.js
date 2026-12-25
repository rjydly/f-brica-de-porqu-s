// «So how do you fight a fish the size of a car? Very rudely.» Arriba un coche, abajo el tiburón, igual de largos, con regla; Iris se arremanga y le hace burla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, burbujas, gente, letrero, mar, mascara, ojos, tibu } from "../comun.js";
const f = voz.frase(3);
export const empieza = "so@3", COCHE = f.en("car"), MAL = f.en("rudely");
export function pinta(c, t) {
  const n = t > f.en("very") - 0.15, k = p.rebota(p.rango(t, COCHE - 0.35, COCHE - 0.1)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1180, zoom: p.recorrido([[f.desde, 1], [COCHE, 1.04], [f.en("very"), 1], [MAL, 1.1], [f.hasta + 0.4, 1.14]])(t) }, () => {
    mar(c, t); if (!n) { tibu(c, 575, 1630 + 10 * w, 0.82, t, { cara: "feliz", cejas: 0.3 }); if (k > 0.02) { e.objeto(c, (c) => { c.save(); c.translate(540, 1230 + 6 * w); c.scale(k, k); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-250, -130); g.quadraticCurveTo(-210, -290, -90, -290); g.lineTo(80, -290); g.quadraticCurveTo(190, -280, 250, -130); g.closePath(); }, "#ff5c5c"); e.caja(c, -180, -255, 150, 120, 20, "#cfeaff"); e.caja(c, 10, -255, 150, 120, 20, "#cfeaff"); e.caja(c, -440, -150, 880, 150, 60, "#ff5c5c"); for (const q of [-270, 270]) { e.bola(c, q, 0, 72, "#2b2a45"); e.bola(c, q, 0, 32, "#c9cfe0"); } c.restore(); }); ojos(c, 850, 1156 + 6 * w, 0.62, t, { boca: "o", mira: -0.3, miraY: 0.8 }); } e.objeto(c, (c) => { e.caja(c, 100, 1860, 880, 60, 8, "#ffd23f"); }); c.fillStyle = "#1f1b3d"; for (let i = 1; i < 22; i++) c.fillRect(100 + i * 40, 1862, 6, i % 4 ? 22 : 40); return; } tibu(c, 230, 1480 + 12 * w, 0.85, t, { cejas: -0.7, cara: "mal", pupila: 0.9 }); const r = gente(c, IRIS, { x: 790, suelo: 1960 + 12 * Math.sin(t * 3), alto: 820, pose: "jarras", cara: "enfado", mira: -0.8, giro: 0.05 * w, t }); mascara(c, r); burbujas(c, r.cabeza[0] + 40, r.cabeza[1] - r.radio * 1.1, t, { alto: 300 }); if (t > MAL - 0.2) letrero(c, 540, 860, "EXCUSE ME??", 104, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, MAL - 0.2, MAL)), ang: -0.04 });
  });
}
