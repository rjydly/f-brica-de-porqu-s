// «It’s a tsunami. And you may have only minutes.» Iris y un cubo diminutos; detrás, la ola crece y tapa el cielo; un reloj de arena se vacía.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, gente, letrero, ojos, ola, playa, sombra } from "../comun.js";
const f = voz.frase(4);
export const empieza = "it's@4", ES = f.en("tsunami"), MIN = f.en("minutes");
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, f.desde, MIN)), k = p.rebota(p.rango(t, MIN - 0.45, MIN - 0.2)), w = Math.sin(t * 6), v = (1 - p.rango(t, MIN - 0.4, f.hasta + 0.6));
  p.pantalla(c, { x: 540 + 5 * g * Math.sin(t * 40), y: 1150, zoom: p.recorrido([[f.desde, 1.08], [ES, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    playa(c, t, { fuga: 1, cielo: "#7cc0e6" }); ola(c, 560, 1620, p.mezcla(0.5, 1.16, g), t, { boca: "risa", mira: -0.4, cejas: 1 }); c.fillStyle = "#d2b070"; c.fillRect(-300, 1600, 1800, 400); c.fillStyle = "#e9cf94"; c.fillRect(-300, 1760, 1800, 800); sombra(c, 300, 2036, 150); gente(c, IRIS, { x: 300, suelo: 2030, alto: 720, pose: t > ES ? "cabeza" : "quieto", cara: t > ES ? "grito" : "duda", mira: 0.6, miraY: -0.6, giro: 0.04 * w, t }); if (k > 0) { c.save(); c.translate(800, 1810); c.rotate(0.06 * w); c.scale(k, k); e.objeto(c, (c) => { e.pieza(c, (q) => { q.beginPath(); q.moveTo(-110, -190); q.lineTo(110, -190); q.quadraticCurveTo(110, -60, 18, 0); q.quadraticCurveTo(110, 60, 110, 190); q.lineTo(-110, 190); q.quadraticCurveTo(-110, 60, -18, 0); q.quadraticCurveTo(-110, -60, -110, -190); q.closePath(); }, "#e8f7ff"); c.save(); c.beginPath(); c.moveTo(-100, -186); c.lineTo(100, -186); c.quadraticCurveTo(100, -60, 12, 0); c.quadraticCurveTo(100, 60, 100, 186); c.lineTo(-100, 186); c.quadraticCurveTo(-100, 60, -12, 0); c.quadraticCurveTo(-100, -60, -100, -186); c.clip(); c.fillStyle = "#ffb52e"; c.fillRect(-120, -170 * v, 240, 170 * v); c.fillRect(-120, 186 - 150 * (1 - v), 240, 160); c.fillRect(-6, 0, 12, 190); c.restore(); e.caja(c, -140, -226, 280, 46, 14, "#c98a52"); e.caja(c, -140, 180, 280, 46, 14, "#c98a52"); }); c.restore(); }
  });
}
