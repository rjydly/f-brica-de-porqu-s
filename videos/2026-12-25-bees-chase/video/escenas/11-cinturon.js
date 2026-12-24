// «A few will get in with you. Still better than the whole hive.» Dentro del coche: dos abejas con el cinturón puesto en el asiento de al lado; fuera, mil pegadas al cristal.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, abeja, gente, nube, ojos } from "../comun.js";
import { tapa } from "./09-bandido.js";
const f = voz.frase(11);
export const empieza = "a@11", CONTIGO = f.en("with"), TODA = f.en("whole");
export function pinta(c, t) {
  const w = Math.sin(t * 6), g = p.suaviza(p.rango(t, TODA - 0.4, TODA));
  p.pantalla(c, { x: 540, y: p.mezcla(1180, 1080, g), zoom: p.recorrido([[f.desde, 1.16], [CONTIGO, 1.22], [TODA, 1.02], [f.hasta + 0.4, 1.1]])(t) }, () => {
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); nube(c, 540, 980, t, { n: 34, rx: 620, ry: 230, s: 0.72 }); for (let i = 0; i < 9; i++) abeja(c, 90 + i * 115, 1120 - 40 * (i % 3), 0.8, t, { ang: 0.4 * Math.sin(i * 3 + t * 2), boca: "o", miraY: 1, fase: i }); c.fillStyle = "rgba(255,255,255,0.28)"; p.poligono(c, [[120, 600], [300, 600], [60, 1260], [-120, 1260]]); c.fill(); e.objeto(c, (c) => { e.caja(c, -200, 1240, 1480, 90, 30, "#3a3560"); e.caja(c, -400, -900, 1900, 1590, 30, "#ff5c6c"); }); c.fillStyle = "#4a4575"; c.fillRect(-900, 1310, 2900, 1700); e.objeto(c, (c) => { e.caja(c, 60, 1250, 430, 900, 90, "#6b64a0"); e.caja(c, 590, 1250, 430, 900, 90, "#6b64a0"); }); const r = gente(c, BRUNO, { x: 280, suelo: 2210, alto: 1010, pose: "quieto", cara: "preocupado", mira: 1, giro: 0.03 * w, t }); tapa(c, r, 1); [[700, 1490], [910, 1530]].forEach(([x, y], i) => abeja(c, x, y, 1.25, t, { dir: -1, boca: "feliz", cejas: 0, mira: 1, fase: i * 2 })); e.objeto(c, (c) => { for (const x of [700, 910]) { c.save(); c.translate(x, 1510 + 8 * w); c.rotate(-0.6); e.caja(c, -150, -20, 300, 40, 10, "#2b2a45"); e.caja(c, -24, -30, 60, 60, 10, "#ff5c6c"); c.restore(); } });
  });
}
