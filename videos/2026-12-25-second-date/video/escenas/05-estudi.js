// «In two thousand seventeen, researchers studied real speed dates.» Una sala de citas rápidas con campana; debajo de una mesa asoma un científico con gafas y libreta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, IRIS, LOLA, TEO, bar, gente, letrero, mesita, sombra } from "../comun.js";
const f = voz.frase(5);
export const empieza = "in@5", CIENCIA = f.en("researchers"), CITAS = f.en("speed");
const DOC = { ...ABUELO, ropa: "#ffffff", franja: "#dfe7f5" };
export function pinta(c, t) {
  const w = Math.sin(t * 7), u = p.llega(p.rango(t, CIENCIA - 0.2, CIENCIA + 0.25)), camb = Math.floor(Math.max(0, t - CITAS + 0.2) * 2.4) % 3;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [CIENCIA, 1.08], [CITAS, 1], [f.hasta + 0.4, 1.04]])(t) }, () => {
    bar(c, t, { a: "#4a7fc8", b: "#4376c0", s: "#2f538f" }); const Q = [BRUNO, TEO, { ...TEO, pelo: "largo", colorPelo: "#e6c25a", piel: "clara", ropa: "#ff9a3d" }]; sombra(c, 220, 1966, 150); sombra(c, 860, 1966, 150); gente(c, Q[camb].piel === "clara" ? BRUNO : Q[camb], { x: 220, suelo: 1960, alto: 780, pose: "saluda", cara: "feliz", mira: 0.8, giro: 0.05 * w, t }); gente(c, camb % 2 ? LOLA : IRIS, { x: 860, suelo: 1960, alto: 780, pose: "boca", cara: "contento", mira: -0.8, giro: 0.04 * w, t }); e.objeto(c, (c) => { e.caja(c, 370, 1560, 340, 60, 20, "#ff5c7a"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(380, 1610); g.lineTo(700, 1610); g.lineTo(720, 1980); for (let i = 0; i < 4; i++) g.quadraticCurveTo(675 - i * 90, 1940, 630 - i * 90, 1980); g.closePath(); }, "#ff8fa6"); }); if (u > 0) {  gente(c, DOC, { x: 540, suelo: p.mezcla(2800, 2060, u) + 4 * w, alto: 640, pose: "agachado", cara: "listo", mira: Math.sin(t * 4), t }); } e.objeto(c, (c) => { c.save(); c.translate(540, 1545); c.rotate(t > CITAS - 0.2 ? 0.25 * Math.sin(t * 24) : 0); e.pieza(c, (g) => { g.beginPath(); g.arc(0, 0, 60, Math.PI, 0); g.closePath(); }, "#ffd23f"); e.bola(c, 0, -66, 14, "#ffd23f"); c.restore(); }); if (t > f.en("two") - 0.1) letrero(c, 540, 850, t > CITAS - 0.2 ? "speed dates" : "2017", 120, { fondo: "#ffd23f", k: p.rebota(p.rango(t, f.en("two") - 0.1, f.en("two") + 0.1)), ang: -0.03 });
  });
}
