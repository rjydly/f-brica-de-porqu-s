// «So. First, take your foot off the gas. Slowly. Like leaving a room with a sleeping baby.» El zapato se levanta de puntillas del pedal; en la cuna, un bebé-coche duerme.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, letrero, ojos, pedal, sombra, texto, zapato } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", GAS = f.en("gas"), LENTO = f.en("slowly"), BEBE = f.en("baby");
export function pinta(c, t) {
  const n = t > f.en("like") - 0.12, u = p.suaviza(p.rango(t, f.en("take"), LENTO + 0.6)), w = Math.sin(t * 4);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [GAS, 1], [f.en("like") - 0.12, 1.06], [f.en("like"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { c.fillStyle = "#ffcf9e"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#e8a878"; c.fillRect(-900, 1960, 2900, 900); pedal(c, 420, 1680, 1.7, t, { baja: 0.8 * (1 - u), col: "#5cc06a", boca: u > 0.5 ? "feliz" : "o", cejas: u > 0.5 ? 0 : -0.6, miraY: -0.5, nombre: "GAS" }); zapato(c, 430, 1470 - 400 * u + 6 * w, 1, 0.25 + 0.1 * u); letrero(c, 330, 880, t > LENTO - 0.2 ? "slooow" : "foot off", 112, { fondo: "#8fe05c", k: p.rebota(p.rango(t, t > LENTO - 0.2 ? LENTO - 0.2 : GAS - 0.3, (t > LENTO - 0.2 ? LENTO - 0.2 : GAS - 0.3) + 0.2)), ang: -0.03 }); return; }
    fondo(c, "#4a5aa8", "#5464b4", 1900, "#3a4488"); c.fillStyle = "#ffe9a0"; p.circulo(c, 850, 1090, 80); c.fill(); c.fillStyle = "#4a5aa8"; p.circulo(c, 884, 1070, 70); c.fill(); const Y = 1850; c.save(); c.translate(400, Y); c.rotate(0.05 * w); sombra(c, 0, 130, 280); e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (h) => { h.beginPath(); h.moveTo(q * 300, 110); h.quadraticCurveTo(0, 190, q * 40, 130); h.lineTo(q * 250, 70); h.closePath(); }, "#c98a4c"); e.caja(c, -300, -330, 40, 430, 14, "#c98a4c"); e.caja(c, 260, -330, 40, 430, 14, "#c98a4c"); e.bola(c, -60, -190, 160, "#ffd2b0"); e.pieza(c, (h) => { h.beginPath(); h.moveTo(-60, -346); h.quadraticCurveTo(-20, -420, 30, -370); h.quadraticCurveTo(-6, -376, -20, -340); h.closePath(); }, "#a8653c"); e.caja(c, -290, -150, 580, 220, 40, "#8fd0ff"); }); ojos(c, -60, -210, 1.1, t, { cierra: 1, boca: "o" }); c.restore(); for (let i = 0; i < 3; i++) { const q = (t * 0.45 + i / 3) % 1; c.globalAlpha = 1 - q; texto(c, 430 + 200 * q + i * 14, 1500 - 320 * q, "z", 70 + 50 * q, { color: "#fff" }); c.globalAlpha = 1; } const X = p.mezcla(720, 900, p.rango(t, f.en("like"), f.hasta)), st = Math.abs(Math.sin(t * 6)); c.save(); c.translate(X, 1930 - 40 * st); c.rotate(0.25); c.scale(0.5, 0.5); zapato(c, 0, 0, 1, 0); c.restore(); letrero(c, 540, 870, "shhhhh", 136, { fondo: "#2b2a45", color: "#fff", k: p.rebota(p.rango(t, BEBE - 0.6, BEBE - 0.4)), ang: -0.03 });
  });
}
