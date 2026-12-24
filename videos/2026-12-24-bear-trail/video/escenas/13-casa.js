// «And leave it a way out. Bears want to go home too.» Nora hace de guardia de tráfico y le abre paso; el oso se va... y la cámara llega a su cueva: zapatillas, sofá, tele con salmones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque, cabezaOso, mochila, osoCorre, osoPie, sombra, corazones, flecha } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", SALIDA = f.en("way"), OSOS = f.en("bears"), CASA = f.en("home");
export function pinta(c, t) {
  const w = Math.sin(t * 9);
  if (t < OSOS - 0.12) return p.pantalla(c, { x: 540, y: 1060, zoom: p.entre(t, f.desde, OSOS, 1, 1.1) }, () => {
    bosque(c, t); const u = p.rango(t, f.desde + 0.2, OSOS), ox = p.mezcla(420, 1250, u); flecha(c, 470, 1800, 420, 0, "#2fc77e", { ancho: 90, k: p.rebota(p.rango(t, SALIDA - 0.3, SALIDA - 0.05)) }); sombra(c, ox, 1660, 300); osoCorre(c, ox, 1650, 0.82, t, { ritmo: 0.6, boca: "feliz" }); const x = 200; sombra(c, x, 1866, 170); mochila(c, x - 30, 1860, 860); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1860, alto: 860, quien: NORA, pose: "quieto", cara: "contento", mira: 1, giro: 0.05 * w, t, manoI: [x - 120, 1300 + 20 * w], manoD: [x + 220, 1420 + 30 * w] }));
  });
  p.pantalla(c, { x: 590, y: 1050, zoom: p.recorrido([[OSOS - 0.12, 1.2], [OSOS + 0.4, 1], [f.hasta + 0.7, 1.12]])(t) }, () => {
    c.fillStyle = "#6b5b7b"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#5d4e6d"; for (let i = 0; i < 26; i++) { p.ovalo(c, -500 + ((i * 317) % 2100), 260 + ((i * 193) % 1200), 90, 50); c.fill(); } c.fillStyle = "#8a5a44"; c.fillRect(-900, 1660, 2900, 1300); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 540, 1880, 560, 110), "#c94f4f"); e.pieza(c, (g) => p.ovalo(g, 540, 1880, 430, 76), "#ffc93c", { grosor: 6 }); });
    e.objeto(c, (c) => { e.caja(c, 30, 640, 260, 200, 14, "#c98a4b"); c.fillStyle = "#cfeeff"; c.fillRect(56, 666, 208, 148); }); cabezaOso(c, 160, 760, 0.34, t, { boca: "feliz" }); e.objeto(c, (c) => { e.caja(c, 150, 1130, 660, 560, 120, "#3aa0ff"); e.caja(c, 60, 1330, 170, 420, 80, "#2f86d9"); e.caja(c, 730, 1330, 170, 420, 80, "#2f86d9"); });
    osoPie(c, 480, 1840, 0.86, t, { boca: "risa", mira: 1, miraY: 0.4, ladea: 0.06 * w, manoD: [250, -470 + 24 * w], manoI: [-230, -330] }); e.objeto(c, (c) => { for (const q of [-1, 1]) { e.pieza(c, (g) => p.ovalo(g, 480 + q * 108, 1826 - 16 * Math.max(0, q * w), 104, 48), "#ff5c9c"); for (const k of [-1, 1]) e.bola(c, 480 + q * 108 + k * 34, 1776 - 16 * Math.max(0, q * w), 18, "#ff5c9c", { grosor: 6 }); } const x = 480 + 250 * 0.86, y = 1840 - 470 * 0.86 + 20 * w; e.caja(c, x - 60, y - 130, 120, 140, 16, "#ffffff"); c.fillStyle = "#ff5c5c"; for (let i = 0; i < 3; i++) c.fillRect(x - 46 + i * 38, y - 124, 18, 126); for (let i = 0; i < 6; i++) e.bola(c, x - 50 + i * 20, y - 140 - 14 * (i % 2), 22, "#fff3cf", { grosor: 5 }); });
    e.objeto(c, (c) => { e.caja(c, 830, 1360, 330, 260, 24, "#2b2a45"); c.save(); c.beginPath(); c.rect(856, 1386, 278, 208); c.clip(); c.fillStyle = "#3aa0ff"; c.fillRect(856, 1386, 278, 208); for (let i = 0; i < 2; i++) { const u = (t * 0.9 + i / 2) % 1; c.save(); c.translate(860 + 270 * u, 1580 - 170 * Math.sin(Math.PI * u)); c.rotate(-0.9 + 1.8 * u); e.pieza(c, (g) => p.ovalo(g, 0, 0, 46, 20), "#ff8f6b", { grosor: 5 }); p.poligono(c, [[-40, 0], [-68, -20], [-68, 20]]); c.fillStyle = "#ff8f6b"; c.fill(); c.restore(); } c.restore(); }); corazones(c, 480, 900, t, { n: 5, ancho: 360, alto: 240, tam: 56, desde: CASA - 0.1 });
  });
}
