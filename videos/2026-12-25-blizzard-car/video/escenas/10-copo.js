// «Yes, a window. In a blizzard. Trust me.» Por la rendija entra un copo de nieve con maleta, se sienta y saluda; Samir mira a cámara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, gente, nieve, ojos, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "yes@10", VENTISCA = f.en("blizzard"), FIATE = f.en("trust");
export function copo(c, x, y, s, t, { boca = "risa", mira = 0, brazo = 1 } = {}) { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * 1.047 + 0.12 * Math.sin(t * 3)); tira(c, [0, -60, 0, -190], 26, "#dff2ff"); tira(c, [0, -130, 46, -176], 18, "#dff2ff"); tira(c, [0, -130, -46, -176], 18, "#dff2ff"); c.restore(); } e.bola(c, 0, 0, 104, "#f4fbff"); ojos(c, 0, -14, 0.85, t, { boca, mira }); if (brazo) tira(c, [96, -10, 170, -20, 190, -110 + 26 * Math.sin(t * 13)], 24, "#dff2ff"); c.restore(); }); }
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde + 0.1, VENTISCA)), w = Math.sin(t * 6), z = p.rango(t, FIATE - 0.2, f.hasta + 0.3);
  p.pantalla(c, { x: p.mezcla(540, 440, z), y: 1160, zoom: p.recorrido([[f.desde, 1], [VENTISCA, 1.04], [f.hasta + 0.4, 1.2]])(t) }, () => {
    c.fillStyle = "#a6c2e2"; c.fillRect(-900, -900, 2900, 3700); nieve(c, t, { n: 70, viento: 1.4, s: 1.4 }); c.fillStyle = "rgba(255,255,255,0.22)"; c.fillRect(-900, 840, 2900, 460); e.objeto(c, (c) => { e.caja(c, -400, -900, 1900, 1480, 30, "#ffb52e"); e.caja(c, -200, 1290, 1480, 90, 30, "#3a3560"); }); c.fillStyle = "#4a4575"; c.fillRect(-900, 1360, 2900, 1700); e.objeto(c, (c) => { e.caja(c, 50, 1300, 450, 900, 90, "#6b64a0"); e.caja(c, 590, 1300, 450, 900, 90, "#6b64a0"); }); gente(c, FRIO, { x: 280, suelo: 2240, alto: 1040, pose: t > FIATE ? "quieto" : "tiembla", cara: t > FIATE ? "listo" : "duda", mira: t > FIATE ? 0 : 1, giro: 0.04 * w, t }); const X = p.mezcla(1150, 800, u), Y = p.mezcla(800, 1560, p.rebota(p.rango(u, 0.2, 1))); copo(c, X, Y, 0.95, t, { mira: -0.8 }); if (u > 0.7) e.objeto(c, (c) => { e.caja(c, 900, 1700, 170, 130, 18, "#a8573c"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.beginPath(); c.arc(985, 1700, 36, Math.PI, 0); c.stroke(); }); for (let i = 0; i < 10; i++) { const q = (t * 0.9 + i / 10) % 1; c.fillStyle = "#fff"; c.globalAlpha = 1 - q; p.circulo(c, 900 - 500 * q + 40 * Math.sin(i * 3), 900 + 460 * q, 12); c.fill(); c.globalAlpha = 1; }
  });
}
