// «So open the last photo of you two. Go on. I’ll wait.» Un móvil gigante pasa fotos con el dedo; a su lado, un reloj con cara espera y tamborilea.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, EL, ELLA, LOLA, fondo, letrero, ojos, pareja, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "so@12", FOTO = f.en("photo"), VENGA = f.en("go"), ESPERO = f.en("wait");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("last") - 0.2, FOTO)), w = Math.sin(t * 6), n = t > f.en("i'll") - 0.15;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [FOTO, 1.02], [VENGA, 1.06], [ESPERO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#ff9a7a", "#ff8f6e", 2300, "#d9603f"); const x = 420; e.objeto(c, (c) => { e.caja(c, x - 320, 980, 640, 1060, 70, "#1f1b3d"); }); c.save(); c.beginPath(); c.roundRect(x - 286, 1014, 572, 992, 46); c.clip(); c.fillStyle = "#fff"; c.fillRect(0, 900, 1080, 1300); for (const [i, A, B, col] of [[0, BRUNO, LOLA, "#d6f5c4"], [1, EL, ELLA, "#ffe0b8"]]) { c.save(); c.translate(x + (i - u) * 600, 1470); c.fillStyle = col; c.fillRect(-290, -460, 580, 920); c.scale(2.55, 2.55); pareja(A, B, t, { cara: i ? "contento" : "feliz", giro: 0.04 * w })(c); c.restore(); } c.restore(); if (u < 1 || t < VENGA) e.objeto(c, (c) => { const X = 650 - 330 * u; tira(c, [X + 260, 2300, X + 120, 2020, X, 1830], 84, "#b97a50"); }); if (n) { const d = p.latido((t * 3) % 1, 0.3, 0.3), k = p.rebota(p.rango(t, f.en("i'll") - 0.15, f.en("i'll") + 0.1)); c.save(); c.translate(870, 1760); c.scale(0.9 * k, 0.9 * k); e.objeto(c, (c) => { for (const q of [-1, 1]) tira(c, [q * 80, 120, q * 90, 230 - (q > 0 ? 26 * d : 0)], 36, "#1f1b3d"); tira(c, [-140, 20, -210, 70, -130, 120], 34, "#4c8dff"); tira(c, [140, 20, 210, 70, 130, 120], 34, "#4c8dff"); e.bola(c, 0, 0, 170, "#4c8dff"); e.bola(c, 0, 0, 132, "#fff"); }); c.strokeStyle = "#ff5c5c"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -30); c.lineTo(Math.cos(t * 5) * 100, -30 + Math.sin(t * 5) * 70); c.stroke(); ojos(c, 0, -10, 1.05, t, { boca: "raya", cejas: -0.3, mira: -0.8 }); c.restore(); } if (t > VENGA - 0.15) letrero(c, 540, 870, n ? "tick tock" : "go on", 124, { fondo: "#ffd23f", k: p.rebota(p.rango(t, n ? f.en("i'll") - 0.15 : VENGA - 0.15, (n ? f.en("i'll") - 0.15 : VENGA - 0.15) + 0.2)), ang: -0.03 });
  });
}
