// «I know. It's thirty feet. You can see the other side. And you're late.» La otra orilla, a un paso, con su casa; Bruno al volante mira un reloj enorme.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, coche, conduce, alVolante, BRU, lluvia, cielo, corriente, corazones, letrero, flecha } from "../comun.js";
const f = voz.frase(2);
export const empieza = "i@2", PIES = f.en("thirty"), OTRO = f.en("other"), TARDE = f.en("late");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [OTRO, 1.07], [f.en('and') - 0.1, 1.05], [f.en('and'), 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t > f.en("and") - 0.05) { alVolante(c, BRU, t, { fondoCol: "#9db7d6", cara: t > TARDE - 0.1 ? "grito" : "preocupado", mira: 0.8, giro: 0.06 * w }); lluvia(c, t, 20); const k = 1 + 0.05 * Math.sin(t * 24); c.save(); c.translate(800, 1060); c.scale(k, k); c.rotate(0.05 * Math.sin(t * 30)); e.objeto(c, (c) => { e.bola(c, 0, 0, 190, "#ff5c5c"); e.bola(c, 0, 0, 156, "#fff"); for (const q of [-1, 1]) e.bola(c, q * 120, -170, 60, "#ffd23f"); }); c.strokeStyle = "#1f1b3d"; c.lineWidth = 20; c.lineCap = "round"; for (const [a, L] of [[t * 9, 118], [t * 1.2, 74]]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * L, -Math.cos(a) * L); c.stroke(); } c.restore(); if (t > TARDE - 0.15) letrero(c, 330, 880, "LATE!", 140, { fondo: "#ff3b4e", color: "#fff", k: entra(t, TARDE - 0.15), ang: -0.06 }); return; }
    cielo(c, t); c.fillStyle = "#565d78"; c.fillRect(-900, 1850, 1130, 900); c.fillRect(850, 1850, 1200, 900); e.objeto(c, (c) => { e.caja(c, 800, 1500, 330, 350, 10, "#ffd98a"); e.caja(c, 920, 1660, 90, 190, 8, "#a8613a"); e.pieza(c, (g) => p.poligono(g, [[750, 1510], [960, 1300], [1170, 1510]]), "#c9543c"); }); lluvia(c, t); corriente(c, 1810, t, { x0: -900, trastos: 1 }); c.fillStyle = "#565d78"; c.fillRect(-900, 1800, 1090, 900); c.fillRect(840, 1800, 1200, 900); coche(c, 40, 1810, 0.62, t, { mira: 1, boca: "raya", dentro: conduce(BRU, t, { cara: "listo" }) }); const k = p.llega(p.rango(t, PIES - 0.2, PIES + 0.15)); if (k > 0) { flecha(c, 515, 1620, 260 * k, 0, "#fff", { ancho: 50 }); flecha(c, 515, 1620, 260 * k, Math.PI, "#fff", { ancho: 50 }); letrero(c, 540, 1460, "30 feet", 110, { k, ang: -0.03 }); } if (t > OTRO - 0.1) { letrero(c, 800, 1180, "home", 100, { fondo: "#8fe05c", k: entra(t, OTRO - 0.1), ang: 0.03 }); corazones(c, 960, 1240, t, { n: 4, ancho: 240, alto: 200, tam: 46 }); }
  });
}
