// «If it’s hot, the fire is right behind it. Waiting.» La puerta se pone al rojo; la cámara la atraviesa: al otro lado, una llama con pajarita espera con un ramo, como una cita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cuarto, llama, puerta, rayas } from "../comun.js";
const f = voz.frase(3);
export const empieza = "if@3", CALIENTE = f.en("hot"), DETRAS = f.en("behind"), ESPERA = f.en("waiting");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, DETRAS - 0.4, DETRAS + 0.1)), q = p.rango(t, f.desde, CALIENTE + 0.1), w = Math.sin(t * 7);
  p.pantalla(c, { x: p.mezcla(300, 1500, v), y: 1110, zoom: p.recorrido([[f.desde, 1.1], [CALIENTE, 1.2], [DETRAS, 1], [ESPERA, 1.08], [f.hasta + 0.5, 1.18]])(t) }, () => {
    cuarto(c, t, { luz: 0.2 }); c.fillStyle = "#4a1f2a"; c.fillRect(920, -1200, 1900, 3900); c.fillStyle = "#5a2630"; for (let i = 0; i < 10; i++) c.fillRect(960 + i * 180, -1200, 90, 2800); c.fillStyle = "#33161f"; c.fillRect(920, 1600, 1900, 1500); puerta(c, 300, 1760, 1.05, t, { calor: q, cara: 1, boca: q > 0.6 ? "grito" : "raya" }); c.strokeStyle = "#ff8a5c"; c.lineWidth = 14; c.lineCap = "round"; for (let i = 0; i < 5; i++) { const u = (t * 1.1 + i / 5) % 1; c.save(); c.globalAlpha = q * (1 - u); c.beginPath(); const X = 80 + i * 110, Y = 760 - 160 * u; c.moveTo(X, Y); c.quadraticCurveTo(X + 30, Y - 40, X, Y - 80); c.quadraticCurveTo(X - 30, Y - 120, X, Y - 160); c.stroke(); c.restore(); }
    c.save(); c.globalAlpha = 0.25 + 0.08 * Math.sin(t * 13); c.fillStyle = "#ff9d3c"; p.circulo(c, 1500, 1300, 620); c.fill(); c.restore(); e.objeto(c, (c) => { e.caja(c, 900, 700, 60, 1080, 10, "#ff5230"); }); llama(c, 1500, 1790, 1.35, t, { pajarita: 1, boca: "risa", mira: t > ESPERA ? 0 : -1, cejas: 0.5, brazos: [[-250, -330 + 14 * w], [260, -260]] }); e.objeto(c, (c) => { c.save(); c.translate(1150, 1330 + 18 * w); c.rotate(-0.2 + 0.08 * w); e.pieza(c, (g) => p.poligonoRedondo(g, [[-90, -40], [90, -40], [0, 180]], 12), "#fff6df"); for (const [x, y] of [[-60, -70], [0, -110], [60, -70], [-20, -50]]) e.bola(c, x, y, 40, "#ff5c5c"); c.restore(); });
  });
}
