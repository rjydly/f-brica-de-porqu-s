// «They’ll wait. Right above your head. Until you need to breathe.» Partido por la mitad: abajo, Bruno se va poniendo morado; arriba, las abejas en colchonetas miran el reloj.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, abeja, agua, gente } from "../comun.js";
const f = voz.frase(2);
export const empieza = "they'll@2", ENCIMA = f.en("above"), RESPIRA = f.en("breathe");
export function pinta(c, t) {
  const u = p.rango(t, f.desde, RESPIRA), k = p.rango(t, RESPIRA - 0.2, RESPIRA + 0.2), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: p.mezcla(1180, 1080, u), zoom: p.recorrido([[f.desde, 1.12], [ENCIMA, 1], [RESPIRA, 1.06], [f.hasta + 0.4, 1.18]])(t) }, () => {
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); agua(c, 1130, t); c.fillStyle = "rgba(20,90,150,0.35)"; c.fillRect(-900, 1500, 2900, 1700); gente(c, BRUNO, { x: 540 + 20 * w, suelo: 2090 - 60 * k + 20 * Math.sin(t * 3), alto: 830, pose: "nada", cara: k > 0.4 ? "ahogo" : "preocupado", mira: 0, miraY: -1, giro: 0.08 * w, t, tinte: ["#8a5fe0", 0.1 + 0.55 * u] }); for (let i = 0; i < 12; i++) { const q = (t * 0.7 + i / 12) % 1; c.strokeStyle = "#e6faff"; c.lineWidth = 8; c.globalAlpha = 1 - q; p.circulo(c, 440 + ((i * 67) % 230) + 20 * Math.sin(t * 4 + i), 1440 - 280 * q, 14 + (i % 4) * 8); c.stroke(); c.globalAlpha = 1; }
    [[230, 1040, "#ff7a9c"], [840, 1040, "#7dffb0"]].forEach(([x, y, col], i) => { const Y = y + 16 * Math.sin(t * 3 + i); e.objeto(c, (c) => { e.caja(c, x - 220, Y, 440, 80, 40, col); e.caja(c, x - 230, Y - 60, 130, 120, 50, col); }); abeja(c, x + 20, Y - 60, 1.15, t, { ang: -0.18, boca: "raya", cejas: 0, mira: i ? -1 : 1, miraY: 1, fase: i * 2, extra: (c) => { if (i) { c.fillStyle = "#1f1b3d"; for (const q of [30, 94]) { c.beginPath(); c.roundRect(q - 30, -36, 58, 40, 12); c.fill(); } c.fillRect(40, -30, 50, 9); } } }); }); const Y = 840 + 22 * w; abeja(c, 520, Y, 1.3, t, { boca: k > 0.3 ? "risa" : "raya", cejas: 0.6, miraY: 1, mira: 0 }); e.objeto(c, (c) => { const X = 690, q = Y + 50; e.bola(c, X, q, 74, "#fff"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 10; c.lineCap = "round"; c.beginPath(); c.moveTo(X, q); c.lineTo(X + 50 * Math.sin(t * 5), q - 50 * Math.cos(t * 5)); c.moveTo(X, q); c.lineTo(X + 26, q + 12); c.stroke(); });
  });
}
