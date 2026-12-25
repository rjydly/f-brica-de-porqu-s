// «Your mouth isn’t moving. But the crew that moves it is already on stage.» Primer plano de la boca cerrada; telón: lengua, mandíbula y labios, tocando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { banda, foco, letrero, notitas, rayos } from "../comun.js";
const f = voz.frase(6);
export const empieza = "your@6", EQUIPO = f.en("crew"), ESCENA = f.en("stage");
export function pinta(c, t) {
  const n = t > f.en("but") - 0.1, u = p.suaviza(p.rango(t, f.en("but"), EQUIPO + 0.2)), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [f.en("but") - 0.1, 1.1], [EQUIPO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    if (!n) { c.fillStyle = "#b97a50"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#c4855a"; p.ovalo(c, 540, 1080, 150, 110); c.fill(); c.fillStyle = "#8f5a3a"; for (const q of [-1, 1]) { p.ovalo(c, 540 + q * 62, 1130, 30, 18); c.fill(); } c.strokeStyle = "#1f1b3d"; c.lineWidth = 20; c.lineCap = "round"; c.beginPath(); c.moveTo(250, 1500); c.quadraticCurveTo(540, 1530 + 8 * w, 830, 1500); c.stroke(); c.fillStyle = "rgba(230,110,100,0.45)"; for (const q of [-1, 1]) { p.circulo(c, 540 + q * 420, 1420, 110); c.fill(); } if (t > f.en("moving") - 0.2) letrero(c, 540, 1740, "closed", 110, { k: p.rebota(p.rango(t, f.en("moving") - 0.2, f.en("moving"))), ang: -0.03 }); return; } rayos(c, t * 2, "#2f2268", "#38297a", 1500); for (const [x, col] of [[220, "rgba(255,90,150,0.25)"], [540, "rgba(255,240,170,0.28)"], [860, "rgba(90,200,255,0.25)"]]) foco(c, x + 40 * Math.sin(t * 3 + x), 560, 1840, 190, col); e.objeto(c, (c) => e.caja(c, -100, 1820, 1300, 300, 10, "#a8703c")); banda(c, 1830, t); notitas(c, 540, 1420, t, { alto: 420, ancho: 900, n: 7, col: "#ffd23f" }); e.objeto(c, (c) => { for (const q of [-1, 1]) { const x = 540 + q * (270 + 560 * u); for (let i = 0; i < 4; i++) e.caja(c, x - 280 + i * 140, 700, 150, 1200, 40, i % 2 ? "#e8233f" : "#c81b34"); } }); if (t > ESCENA - 0.2) letrero(c, 540, 870, "THE MOUTH", 126, { fondo: "#ffd23f", k: p.rebota(p.rango(t, ESCENA - 0.2, ESCENA)), ang: -0.03 });
  });
}
