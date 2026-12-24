// «But every car floats before it sinks. That’s your moment.» Desde fuera: el coche cabecea en la superficie como un corcho y las ventanas se iluminan en verde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AGUA, AGUA2, NORA, agua, burbujas, coche, lago, texto } from "../comun.js";
const f = voz.frase(6);
export const empieza = "but@6", FLOTA = f.en("floats"), VERDE = f.en("moment");
export function pinta(c, t) {
  const w = t * 3.4, sube = p.rebota(p.rango(t, FLOTA - 0.25, FLOTA + 0.25)), y = p.mezcla(1700, 1370, sube) + 26 * Math.sin(w) + 60 * p.rango(t, f.en("sinks"), f.hasta), v = p.rebota(p.rango(t, VERDE - 0.05, VERDE + 0.25));
  p.pantalla(c, { x: 540, y: p.recorrido([[f.desde, 1150], [FLOTA, 990], [f.hasta, 1020]])(t), zoom: p.recorrido([[f.desde, 1.2], [FLOTA + 0.1, 1.02], [f.en("that's"), 1.04], [f.hasta + 0.3, 1.24]])(t) }, () => {
    lago(c, t, { y: 960 }); agua(c, 990, t, { color: AGUA2, amp: 10 });
    for (const [i, x] of [[0, 150], [1, 930]]) { const X = x + 50 * Math.sin(t * 0.8 + i), Y = 1130 + 14 * Math.sin(w + i); e.objeto(c, (c) => { c.save(); c.translate(X, Y); c.scale(i ? -1 : 1, 1); e.pieza(c, (g) => p.ovalo(g, 0, 0, 74, 40), "#ffffff"); e.bola(c, 58, -52, 32, "#2a9d66"); e.pieza(c, (g) => p.poligono(g, [[86, -60], [126, -48], [86, -38]]), "#ffb03a", { grosor: 5 }); c.fillStyle = "#1f1b3d"; p.circulo(c, 66, -58, 6); c.fill(); c.restore(); }); }
    coche(c, 540, y, 900, { ang: 0.08 * Math.sin(w * 0.8) + 0.06, brillo: v, dentro: (c) => p.persona(c, e, { x: 60, suelo: 150, alto: 570, quien: NORA, pose: t > VERDE ? "arriba" : "quieto", cara: t > VERDE ? "feliz" : t > FLOTA ? "duda" : "susto", mira: 1, t }) });
    if (v > 0) for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + t * 0.7, r = 470 + 20 * Math.sin(t * 9 + i); c.strokeStyle = "#7dffb0"; c.lineWidth = 18; c.lineCap = "round"; c.globalAlpha = v; c.beginPath(); c.moveTo(540 + Math.cos(a) * r, y - 290 + Math.sin(a) * r * 0.62); c.lineTo(540 + Math.cos(a) * (r + 80), y - 290 + Math.sin(a) * (r + 80) * 0.62); c.stroke(); c.globalAlpha = 1; }
    agua(c, 1300, t, { color: AGUA, amp: 22, opacidad: 0.82 }); burbujas(c, 540, 1800, 800, 420, t);
  });
}
