// «On time. With flowers.» La puerta se abre de par en par: Teo, de traje, con reflejos, y un ramo que crece hasta taparlo todo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO_TRAJE, confeti, puerta, sombra } from "../comun.js";
const f = voz.frase(15);
export const empieza = "on@15", ABRE = f.en("on") + 0.05, FLORES = f.en("flowers");
export const FLOR = ["#ff5c8a", "#ffc93c", "#ffffff", "#a895ff", "#ff7a3d"];
export function ramo(c, x, y, s, t) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (i - 5) * 0.24, r = 170 + (i % 3) * 46, X = Math.cos(a) * r, Y = Math.sin(a) * r + 6 * Math.sin(t * 6 + i); c.strokeStyle = "#2a9d66"; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(X, Y); c.stroke(); } for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (i - 5) * 0.24, r = 170 + (i % 3) * 46, X = Math.cos(a) * r, Y = Math.sin(a) * r + 6 * Math.sin(t * 6 + i); e.pieza(c, (g) => { g.beginPath(); for (let k = 0; k < 6; k++) { const b = (k / 6) * 6.283 + t; g.moveTo(X + Math.cos(b) * 30 + 26, Y + Math.sin(b) * 30); g.arc(X + Math.cos(b) * 30, Y + Math.sin(b) * 30, 26, 0, 6.283); } }, FLOR[i % 5], { grosor: 6 }); e.bola(c, X, Y, 20, i % 5 === 1 ? "#ff7a3d" : "#ffe05c", { plano: true, grosor: 5 }); } e.pieza(c, (g) => p.poligonoRedondo(g, [[-120, -90], [120, -90], [40, 150], [-40, 150]], 18), "#ff9ec4"); c.restore(); }); }
export function pinta(c, t) {
  const a = p.rebota(p.rango(t, ABRE, ABRE + 0.22)), k = p.rebota(p.rango(t, FLORES - 0.1, FLORES + 0.2));
  p.pantalla(c, { x: 540, y: 1010, zoom: p.recorrido([[f.desde - 0.2, 0.98], [FLORES - 0.1, 1.08], [FLORES + 0.2, 1.24], [f.hasta + 0.3, 1.28]])(t) }, () => {
    c.fillStyle = "#ffb997"; c.fillRect(-500, -300, 2200, 2700); c.fillStyle = "#a9623f"; c.fillRect(-500, 1720, 2200, 900);
    puerta(c, 540, 1740, 640, 1150, a, { fondo: "#2a2f63", dentro: (c) => { c.save(); c.translate(540, 1200); c.rotate(t * 0.6); c.fillStyle = "rgba(255,246,184,0.25)"; for (let i = 0; i < 12; i++) { c.rotate(6.283 / 12); p.poligono(c, [[0, 0], [110, -1000], [-110, -1000]]); c.fill(); } c.restore(); } });
    if (a > 0.3) { const b = 20 * Math.abs(Math.sin(t * 7)); sombra(c, 540, 1746, 170); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540, suelo: 1740 - b, alto: 980, quien: TEO_TRAJE, pose: "quieto", cara: k > 0 ? "contento" : "listo", t, giro: 0.04 * Math.sin(t * 7), manoD: [640, 1330 - b], manoI: [440, 1330 - b] }); e.pieza(c, (g) => { const [X, Y] = [540, r.cabeza[1] + r.radio * 1.12]; g.beginPath(); g.moveTo(X, Y); g.lineTo(X - 60, Y - 32); g.lineTo(X - 60, Y + 32); g.closePath(); g.moveTo(X, Y); g.lineTo(X + 60, Y - 32); g.lineTo(X + 60, Y + 32); g.closePath(); }, "#ff3b4e", { grosor: 6 }); }); ramo(c, 540, 1380 - b, 0.45 + 0.75 * k, t); }
    confeti(c, 540, 1200, t, FLORES, { n: 40, fuerza: 1000 });
  });
}
