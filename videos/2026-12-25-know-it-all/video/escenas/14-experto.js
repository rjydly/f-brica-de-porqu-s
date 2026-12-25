// «Exactly. Send this to your expert. Don’t tell them why.» El móvil le vibra a Bruno en el suelo entre libros: en la pantalla, su propia cara en el pedestal; Lola se va silbando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LISTO, LOLA, gente, libros, sala, sombra, texto } from "../comun.js";
const f = voz.frase(14);
export const empieza = "exactly@14", ENVIA = f.en("send"), EXPERTO = f.en("expert"), PORQUE = f.en("why");
export function pinta(c, t) {
  const n = t > EXPERTO - 0.1, u = p.rango(t, ENVIA, EXPERTO), w = Math.sin(t * 6), v = n ? 6 * Math.sin(t * 60) * p.rango(EXPERTO + 0.5 - t, 0, 0.3) : 0;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [EXPERTO, 1], [f.hasta + 0.6, 1.1]])(t) }, () => {
    sala(c, t); libros(c, 120, 1960, 3, t); libros(c, 990, 1960, 4, t, { ancho: 360 }); const L = p.mezcla(910, 1500, p.suaviza(p.rango(t, PORQUE - 0.5, PORQUE + 0.6))); sombra(c, 300, 2046, 240); const r = gente(c, LISTO, { x: 300, suelo: 2040, alto: 980, pose: "quieto", cara: n ? "duda" : "normal", mira: n ? 0.6 : 0, miraY: n ? 0.4 : 0, giro: 0.03 * w, t, manoD: [510, 1640] }); void r; gente(c, LOLA, { x: L, suelo: 2090, alto: 900, pose: t > PORQUE - 0.5 ? "camina" : "jarras", cara: "listo", mira: t > PORQUE - 0.5 ? 1 : -1, giro: 0.03 * w, t }); c.save(); c.translate(560 + v, 1530); c.rotate(-0.06); c.scale(0.86, 0.86); e.objeto(c, (c) => { e.caja(c, -140, -260, 280, 470, 40, "#1f1b3d"); c.save(); c.beginPath(); c.roundRect(-118, -238, 236, 426, 24); c.clip(); c.fillStyle = n ? "#4b5bd6" : "#39405e"; c.fillRect(-120, -240, 240, 430); if (n) { libros(c, 0, 230, 2, t, { ancho: 210 }); p.persona(c, e, { x: 0, suelo: 70, alto: 270, quien: LISTO, pose: "arriba", cara: "listo", giro: 0.08 * w, t }); } c.restore(); }); c.restore(); e.objeto(c, (c) => e.bola(c, 520 + v, 1680, 48, "#ffd2b0")); if (u > 0 && u < 1) e.objeto(c, (c) => { c.save(); c.translate(p.mezcla(880, 640, u), p.mezcla(1500, 1300, u) - 230 * Math.sin(Math.PI * u)); c.rotate(-0.3 * Math.sin(Math.PI * u)); e.pieza(c, (g) => p.poligono(g, [[-90, 0], [90, -60], [30, 70], [0, 20]]), "#fff"); c.restore(); }); if (t > PORQUE - 0.3) for (let i = 0; i < 2; i++) { const q = (t * 0.8 + i / 2) % 1; texto(c, Math.min(L + 40, 960) + 40 * q, 1080 - 230 * q, "♪", 110, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
  });
}
