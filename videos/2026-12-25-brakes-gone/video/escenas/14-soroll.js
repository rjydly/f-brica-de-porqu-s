// «Send this to the friend who says, that noise is normal.» Bruno conduce encantado; el coche pierde un tornillo, un tubo y una puerta; Nora, a su lado, no.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, bocadillo, campo, coche, gente, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", RUIDO = f.en("noise"), NORMAL = f.en("normal");
export function pinta(c, t) {
  const T0 = f.en("friend"), w = Math.sin(t * 20);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [RUIDO, 1.06], [f.hasta + 0.6, 1.14]])(t) }, () => {
    campo(c, t, { vx: t * 900 }); coche(c, 600 + 4 * w, 1900, 1.25, t, { gira: t * 13, bota: 18, boca: "mal", cejas: -0.9, mira: 0.2 * w, ang: 0.02 * Math.sin(t * 16), dentro: (c) => { gente(c, NORA, { x: -100, suelo: 46, alto: 450, pose: "quieto", cara: "susto", mira: -0.8, t }); gente(c, BRUNO, { x: 75, suelo: 46, alto: 450, pose: "quieto", cara: "contento", mira: 0.6, giro: 0.04 * Math.sin(t * 6), t }); } }); for (let i = 0; i < 6; i++) { const q = ((t - T0) * 0.9 + i / 6) % 1; if (t < T0 + i * 0.15) continue; const x = 330 - 620 * q, y = 1760 - 300 * Math.sin(q * 3.0) + 120 * q; e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(q * 9 + i); if (i % 3 === 0) { e.bola(c, 0, 0, 34, "#c9cfe0"); e.bola(c, 0, 0, 13, "#6f7896"); } else if (i % 3 === 1) tira(c, [-60, 0, 20, 0, 60, -40], 30, "#8a92ab"); else { e.caja(c, -14, -50, 28, 90, 8, "#c9cfe0"); e.caja(c, -32, -66, 64, 30, 8, "#c9cfe0"); } c.restore(); }); } for (let i = 0; i < 4; i++) { const q = (t * 1.4 + i / 4) % 1; c.globalAlpha = 0.8 * (1 - q); c.fillStyle = "#5a5670"; p.circulo(c, 60 - 220 * q, 1800 - 120 * q, 40 + 70 * q); c.fill(); } c.globalAlpha = 1; if (t > RUIDO - 0.2) bocadillo(c, 530, 880, "that's normal", 100, p.rebota(p.rango(t, RUIDO - 0.2, RUIDO)), { ang: -0.02, lado: 1 }); void NORMAL;
  });
}
