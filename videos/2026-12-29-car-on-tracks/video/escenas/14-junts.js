// «The car is way down there. You're up here. Both of you.» El coche, hecho un acordeón, a lo lejos; los hermanos se abrazan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, camp, sombra, corazones, letrero, flecha, TEO } from "../comun.js";
const f = voz.frase(14);
export const empieza = "the@14", BAIX = f.en("down"), AMUNT = f.en("here"), TOTS = f.en("both");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AMUNT, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); c.save(); c.translate(170, 1420); c.scale(0.34, 0.34); e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[-260, 0], [-280, -190], [-190, -130], [-110, -280], [-30, -170], [60, -300], [130, -160], [230, -200], [250, 0]], 22), "#ffd23f"); e.bola(c, -150, -10, 70, "#2b2a45"); e.bola(c, 160, -30, 70, "#2b2a45"); }); c.restore(); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; c.fillStyle = "rgba(90,86,120," + 0.5 * (1 - q) + ")"; p.circulo(c, 170 + 20 * Math.sin(i + q * 4), 1330 - 170 * q, 18 + 40 * q); c.fill(); } const n = t > AMUNT - 0.3; if (!n) flecha(c, 400, 1160 + 14 * w, 210, 2.45, "#fff", { ancho: 60, k: entra(t, BAIX - 0.2) }); sombra(c, 660, 2076, 190); gente(c, TEO, { x: 720, suelo: 2070, alto: 1000, pose: "quieto", cara: n ? "contento" : "susto", mira: -0.8, miraY: n ? 0.4 : -0.1, t, manoI: n ? [560, 1700 + 5 * w] : undefined }); gente(c, PETIT, { x: 445, suelo: 2080, alto: 680, pose: "quieto", cara: n ? "contento" : "susto", mira: n ? 0.8 : -0.7, miraY: n ? -0.4 : -0.2, t, manoD: n ? [575, 1800 + 5 * w] : undefined }); if (n) corazones(c, 560, 1450, t); letrero(c, 540, 850, t > TOTS - 0.2 ? "BOTH of you" : n ? "you: up HERE" : "car: down THERE", t > TOTS - 0.2 ? 140 : 110, { fondo: t > TOTS - 0.2 ? "#ffd23f" : n ? "#8fe05c" : "#fff", k: entra(t, t > TOTS - 0.2 ? TOTS - 0.1 : n ? AMUNT - 0.2 : BAIX - 0.2), ang: n ? -0.03 : 0.03 });
  });
}
