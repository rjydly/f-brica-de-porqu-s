// «I know. The shore is right there, in front of you.» La orilla, cerquísima: la cabaña con la chimenea encendida y una taza de chocolate que le saluda; Teo alarga los brazos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HIELO, cabana, corte, enAgua, nieve, pino, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "i@2", ORILLA = f.en("shore"), AHI = f.en("there");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, ORILLA - 0.3, AHI)), cam = p.mezcla(560, 960, v), w = Math.sin(t * 9);
  p.pantalla(c, { x: cam, y: 980, zoom: p.mezcla(1.24, 0.9, v) }, () => {
    corte(c, t, { x: 300, dentro: (c) => enAgua(c, t, { cara: t < ORILLA ? "preocupado" : "susto", mira: 1, giro: 0.12 * v, manoD: [810, 960 + 14 * w], manoI: [640, 1040 - 14 * w] }) });
    e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(1040, HIELO + 90); g.quadraticCurveTo(1130, HIELO - 90, 1330, HIELO - 90); g.lineTo(2300, HIELO - 90); g.lineTo(2300, 2300); g.lineTo(1040, 2300); g.closePath(); }, "#f3faff")); c.strokeStyle = "#c9e2f5"; c.lineWidth = 12; c.lineCap = "round"; for (let i = 0; i < 9; i++) { const X = 1130 + ((i * 211) % 420), Y = HIELO + 60 + i * 84; c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X + 50, Y - 16, X + 110, Y); c.stroke(); }
    pino(c, 1580, HIELO - 80, 460); cabana(c, 1400, HIELO - 84, 1, t);
    // la taza, que saluda
    e.objeto(c, (c) => { c.save(); c.translate(1230, HIELO - 60 - 30 * Math.abs(w)); c.rotate(0.12 * w); c.strokeStyle = e.color.contorno; c.lineWidth = 34; c.beginPath(); c.arc(96, -70, 40, -1.4, 1.4); c.stroke(); c.strokeStyle = "#ff5c8a"; c.lineWidth = 18; c.stroke(); e.caja(c, -90, -150, 180, 170, 34, "#ff5c8a"); e.pieza(c, (g) => p.ovalo(g, 0, -148, 88, 24), "#6b3a24"); for (const q of [-1, 1]) { c.fillStyle = "#1f1b3d"; p.circulo(c, q * 34, -76, 13); c.fill(); } c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; c.beginPath(); c.arc(0, -62, 26, 0.2, 2.94); c.stroke(); c.lineWidth = 15; c.lineCap = "round"; c.beginPath(); c.moveTo(-88, -60); c.quadraticCurveTo(-150, -80, -150 + 24 * w, -160); c.stroke(); c.restore(); });
    for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${0.9 * (1 - u)})`; c.lineWidth = 13; c.lineCap = "round"; c.beginPath(); c.moveTo(1190 + i * 40, 830 - 130 * u); c.quadraticCurveTo(1215 + i * 40, 800 - 130 * u, 1190 + i * 40, 765 - 130 * u); c.stroke(); }
  });
  nieve(c, t);
}
