// «And nobody thinks about what they’re sure of. Nobody misses their fridge.» De noche, la nevera, arreglada y con flores, espera; Bruno pasa, coge un yogur sin mirarla y se va. Se le cae un imán.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, gente, nevera, sala, sombra } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", NADIE = f.en("misses") - 0.35, NEVERA = f.en("fridge");
export function pinta(c, t) {
  const u = p.rango(t, f.desde, NADIE), v = p.rango(t, NADIE, f.hasta + 0.3), x = u < 0.45 ? p.mezcla(-200, 300, u / 0.45) : u < 1 ? 300 : p.mezcla(300, -260, v), anda = u < 0.45 || u >= 1, w = Math.sin(t * 6), triste = u >= 1, pet = t > NEVERA ? p.rango(t, NEVERA, NEVERA + 0.6) : 0;
  p.pantalla(c, { x: 540, y: 1100, zoom: p.recorrido([[f.desde, 1], [NADIE, 1.06], [NEVERA, 1.12], [f.hasta + 0.5, 1.26]])(t) }, () => {
    sala(c, t, { pared: "#39406f", raya: "#414980", suelo: "#5a4a6b" }); c.save(); c.globalAlpha = 0.18; c.fillStyle = "#cfeeff"; p.circulo(c, 740, 1300, 620 + 20 * w); c.fill(); c.restore(); sombra(c, 740, 1846, 260); c.save(); c.translate(740, 1840); c.rotate(0.03 * w); nevera(c, 0, 0, 1.06, t, { boca: triste ? "mal" : u > 0.4 ? "risa" : "feliz", mira: -1, brazos: 1 }); e.objeto(c, (c) => { c.save(); c.translate(-290, -580 + 20 * w); c.rotate(-0.2 - (triste ? 0.9 * p.rango(v, 0, 0.3) : 0)); e.pieza(c, (g) => p.poligonoRedondo(g, [[-60, -20], [60, -20], [0, 120]], 10), "#fff6df"); for (const [a, b] of [[-40, -50], [0, -84], [40, -50]]) e.bola(c, a, b - 0, 34, "#ff5c9c"); if (pet > 0) for (let i = 0; i < 3; i++) { p.ovalo(c, -20 + i * 30 + 20 * Math.sin(t * 5 + i), 60 + 500 * pet, 18, 10, t * 3); c.fillStyle = "#ff5c9c"; c.fill(); } c.restore(); }); c.restore();
    sombra(c, x, 1916, 160); const r = gente(c, BRUNO, { x, suelo: 1910, alto: 860, pose: anda ? "camina" : "quieto", cara: "dormido", mira: triste ? -1 : 1, t, giro: 0.03 * w, ...(anda ? {} : { manoD: [480, 1500] }) }); if (u > 0.7) e.objeto(c, (c) => { const [X, Y] = r.manoD; e.caja(c, X - 30, Y - 80, 70, 84, 12, "#fff"); c.fillStyle = "#ff5c9c"; c.fillRect(X - 26, Y - 52, 62, 24); });
  });
}
