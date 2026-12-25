// «And even if it said hey back right now, the hey would take a whole day to get here.» El «hey» con alas sale fresco; sudando, con ojeras, cruza estrellas; un reloj da la vuelta entera; la Tierra, al final.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { espacio, hey, letrero, ojos, robot, sombra, tira } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", DICE = f.en("hey"), VUELA = f.en("hey", 2), DIA = f.en("day");
export function pinta(c, t) {
  const u = p.rango(t, VUELA - 0.2, f.hasta + 0.2), w = Math.sin(t * 5), g = t > VUELA - 0.2, can = t > DIA - 0.6;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [DICE, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    espacio(c, t, { vx: g ? 260 : 0 }); if (!g) { robot(c, 380, 1680 + 10 * w, 1.05, t, { boca: t > DICE - 0.1 ? "risa" : "feliz", mira: 0.6, brazos: [[-280, 40], [250, -160 + 30 * w]] }); hey(c, p.mezcla(560, 800, p.rebota(p.rango(t, DICE - 0.15, DICE + 0.15))), 1330 + 10 * w, 0.85 * p.rebota(p.rango(t, DICE - 0.15, DICE + 0.05)), t, { alas: 1, mira: 0.6 }); letrero(c, 540, 870, "right now?", 122, { k: p.rebota(p.rango(t, f.en("now") - 0.15, f.en("now") + 0.05)), ang: 0.03 }); return; } const x = p.mezcla(290, 560, u), y = 1500 + 40 * Math.sin(t * (can ? 3 : 6)) + 60 * u; hey(c, x, y, 1.05, t, { alas: can ? 0.6 : 1.1, cejas: can ? -0.9 : 0.4, mira: 0.8, ang: can ? 0.12 + 0.04 * w : -0.06 }); c.fillStyle = "#8fdcff"; if (can) for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; p.ovalo(c, x - 130 + i * 80, y - 130 + 380 * q * q, 12, 22); c.fill(); } const E = 1320 - 420 * p.suaviza(p.rango(t, DIA - 0.6, f.hasta + 0.3)); e.objeto(c, (c) => { e.bola(c, E, 1960, 200, "#4f9ae8"); for (const [a, b, r, s] of [[-70, -60, 80, 50], [60, 40, 70, 60]]) e.pieza(c, (h) => p.ovalo(h, E + a, 1960 + b, r, s), "#6fc06a"); }); ojos(c, E, 1950, 1.1, t, { boca: "feliz", mira: -0.8, miraY: -0.6 }); const [a, b] = [230, 1900]; e.objeto(c, (c) => { e.bola(c, a, b, 130, "#fff"); tira(c, [a, b, a + 84 * Math.sin(u * 25.1), b - 84 * Math.cos(u * 25.1)], 12, "#1f1b3d"); tira(c, [a, b, a + 54 * Math.sin(u * 6.28), b - 54 * Math.cos(u * 6.28)], 16, "#e8334f"); }); letrero(c, 540, 870, t > DIA - 0.3 ? "24 HOURS" : "flap flap", 130, { fondo: t > DIA - 0.3 ? "#ff5c5c" : "#fff", color: t > DIA - 0.3 ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, t > DIA - 0.3 ? DIA - 0.3 : VUELA, (t > DIA - 0.3 ? DIA - 0.3 : VUELA) + 0.2)), ang: -0.03 }); void sombra;
  });
}
