// «And if the brakes start working again, don’t trust them. That’s an ex texting you at two in the morning.» El pedal, con flores y ojitos; en el móvil, a las 2:00: «hey».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cuerpoMovil, fondo, letrero, pedal, texto, tira, corazones } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", FIES = f.en("trust"), EX = f.en("ex"), DOS = f.en("two");
export function pinta(c, t) {
  const n = t > f.en("that's") - 0.12, w = Math.sin(t * 5), k = p.rebota(p.rango(t, EX, EX + 0.25)), k2 = p.rebota(p.rango(t, DOS - 0.1, DOS + 0.15));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [FIES, 1.03], [f.en("that's") - 0.12, 1.08], [f.en("that's"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { fondo(c, "#ffd6e6", "#ffcadf", 1960, "#ff9cc0"); pedal(c, 480, 1750, 1.45, t, { baja: 0.12 * Math.abs(w), boca: "feliz", cejas: -0.4, mira: 0.8 * w, nombre: "BRAKE" }); e.objeto(c, (c) => { c.save(); c.translate(830, 1560 + 10 * w); c.rotate(0.2); tira(c, [-150, 120, -60, 60], 34, "#ff5c5c"); e.pieza(c, (g) => p.poligono(g, [[-70, -20], [70, -20], [14, 150], [-14, 150]]), "#8fdcff"); for (const [a, b, col] of [[-50, -50, "#ff5c8a"], [50, -50, "#ffd23f"], [0, -90, "#a06bff"]]) { e.bola(c, a, b, 44, col); e.bola(c, a, b, 15, "#fff"); } c.restore(); }); corazones(c, 480, 1240, t, { n: 5, ancho: 500, alto: 230, tam: 44 }); if (t > FIES - 0.2) letrero(c, 540, 870, "nope", 140, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, FIES - 0.2, FIES)), ang: -0.04 }); return; } fondo(c, "#7a6ad8", "#8474e0", 2100, "#5a4ab0"); cuerpoMovil(c, 540, 1480, 1.55, 0.03 * w, (c) => { c.fillStyle = "#20204a"; c.fillRect(-180, -300, 360, 600); texto(c, 0, -200, "2:00", 120, { color: "#fff" }); c.save(); c.translate(0, -40); c.scale(k, k); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(-150, -56, 300, 112, 34); c.fill(); texto(c, -10, 0, "hey", 72, { color: "#1f1b3d" }); c.restore(); if (k2 > 0.02 && t > DOS - 0.1) { c.save(); c.translate(0, 100); c.scale(k2, k2); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(-150, -56, 300, 112, 34); c.fill(); texto(c, 0, 0, "i work now", 50, { color: "#1f1b3d" }); c.restore(); } }); letrero(c, 540, 880, "BRAKES", 110, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, f.en("that's") - 0.1, f.en("that's") + 0.1)), ang: -0.03 });
  });
}
