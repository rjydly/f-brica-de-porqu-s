// «Now you walk instead of wait. Fewer complaints.» Todos caminan tan contentos por un pasillo sin fin, y su maleta les alcanza sola; el buzón de quejas se queda vacío.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, SAMIR, sombra, texto } from "../comun.js";
const f = voz.frase(13);
export const empieza = "now@13", MALETA = f.en("instead"), QUEJAS = f.en("fewer");
const maleta = (c, x, y, s, col, t) => e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(0.05 * Math.sin(t * 13)); c.strokeStyle = e.color.contorno; c.lineWidth = 16; c.beginPath(); c.moveTo(-40, -250); c.lineTo(-40, -340); c.lineTo(40, -340); c.lineTo(40, -250); c.stroke(); e.caja(c, -100, -260, 200, 230, 30, col); c.fillStyle = "rgba(255,255,255,0.5)"; c.fillRect(-60, -230, 14, 170); c.fillRect(46, -230, 14, 170); for (const q of [-62, 62]) e.bola(c, q, -14, 20, "#2f3350", { grosor: 6 }); c.restore(); });
export function pinta(c, t) {
  const v = 620 * (t - f.desde), q = p.suaviza(p.rango(t, QUEJAS - 0.15, QUEJAS + 0.15));
  p.pantalla(c, { x: 540, y: 1040, zoom: p.mezcla(1.02, 1.1, p.rango(t, f.desde, f.hasta)) }, () => {
    c.fillStyle = "#cfe9f7"; c.fillRect(-500, -400, 2100, 2800); for (let i = 0; i < 6; i++) { const X = ((i * 420 - v * 0.6) % 2520 + 2520) % 2520 - 600; c.fillStyle = "#8fd6ff"; p.rectRedondo(c, X, 560, 350, 520, 30); c.fill(); c.fillStyle = "#fff"; p.nube(c, X + 40, 680, 200, 90); c.fill(); if (i % 2) { c.save(); c.translate(X + 180, 850); c.rotate(-0.2); c.fillStyle = "#fff"; p.rectRedondo(c, -90, -18, 180, 36, 18); c.fill(); p.poligono(c, [[-10, 0], [-50, 70], [-20, 70], [40, 0]]); c.fill(); p.poligono(c, [[-86, -8], [-110, -56], [-80, -56], [-50, -8]]); c.fill(); c.restore(); } }
    c.fillStyle = "#9fb3cc"; c.fillRect(-500, 1500, 2100, 1100); c.fillStyle = "#b3c5da"; for (let i = 0; i < 10; i++) { const X = ((i * 260 - v) % 2600 + 2600) % 2600 - 600; p.poligono(c, [[X, 1500], [X + 130, 1500], [X + 60, 2100], [X - 120, 2100]]); c.fill(); }
    [[160, IRIS, 1590, "#ff5c5c"], [470, SAMIR, 1700, "#ffc93c"], [800, LOLA, 1590, "#21c063"], [1050, BRUNO, 1720, "#a895ff"]].forEach(([X, g, y, col], i) => { const b = 14 * Math.abs(Math.sin(t * 8 + i)); sombra(c, X, y + 6, 130); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: y - b, alto: 800, quien: g, pose: "camina", ritmo: 1.6, cara: i % 2 ? "contento" : "feliz", mira: 1, giro: 0.04 * Math.sin(t * 8 + i), t: t + i * 0.4 })); const u = p.rebota(p.rango(t, MALETA + i * 0.12, MALETA + 0.5 + i * 0.12)); if (u > 0) maleta(c, p.mezcla(-900, X - 170, u), y + 14, 0.85, col, t + i); });
  });
  if (q > 0) { const y = p.mezcla(2500, 1480, p.rebota(q)); e.objeto(c, (c) => { c.save(); c.translate(540, y); c.rotate(0.05 * Math.sin(t * 9)); e.caja(c, -300, -240, 600, 480, 40, "#ff5c5c"); e.caja(c, -200, -150, 400, 50, 20, "#23233f"); texto(c, 0, 20, "COMPLAINTS", 82, { color: "#fff" }); texto(c, 0, 140, "0", 170, { color: "#fff", k: p.rebota(p.rango(t, f.en("complaints") - 0.02, f.en("complaints") + 0.2)) }); c.restore(); }); const g = p.rango(t, QUEJAS + 0.1, f.hasta + 0.5); e.bola(c, 540 + 330 * Math.sin(g * 6), y - 300 - 120 * Math.abs(Math.sin(g * 5)), 15, "#23233f", { plano: true, sinBorde: true }); }
}
