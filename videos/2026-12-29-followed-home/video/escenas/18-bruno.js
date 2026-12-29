// «Send this to the friend who walks home with both headphones in.» Bruno camina con los cascos puestos, bailando, sin enterarse de que lo sigue un pato.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, auriculars, sombra, letrero, BRUNO } from "../comun.js";
const f = voz.frase(18);
export const empieza = "send@18", AMIC = f.en("friend"), CASCOS = f.en("headphones");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CASCOS, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t, t * 240); const b = Math.abs(Math.sin(t * 6)); for (let i = 0; i < 3; i++) { const x = 290 - i * 130, y = 2050 - 16 * Math.abs(Math.sin(t * 8 + i)); c.save(); c.translate(x, y); c.scale(0.8, 0.8); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, -10, -60, 72, 52), "#ffd23f"); e.bola(c, 40, -128, 42, "#ffd23f"); e.pieza(c, (g) => p.poligonoRedondo(g, [[70, -140], [118, -122], [70, -108]], 6), "#ff8a1f"); }); c.fillStyle = "#1f1b3d"; p.circulo(c, 52, -136, 7); c.fill(); c.restore(); } sombra(c, 620, 2046, 180); const r2 = gente(c, BRUNO, { x: 620, suelo: 2040 - 24 * b, alto: 980, pose: "camina", cara: "contento", mira: 0.6, giro: 0.08 * Math.sin(t * 6), t, ritmo: 1.2 }); auriculars(c, r2, "#7a5cff"); for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.translate(940 + 40 * Math.sin(q * 6 + i), 1420 - 320 * q); e.caja(c, 14, -80, 11, 80, 4, "#8fe05c", { grosor: 4 }); e.bola(c, 0, 0, 22, "#8fe05c"); c.restore(); } letrero(c, 540, 850, t > CASCOS - 0.2 ? "take one OUT" : "this friend", 124, { fondo: t > CASCOS - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > CASCOS - 0.2 ? CASCOS : AMIC - 0.1), ang: -0.03 });
  });
}
