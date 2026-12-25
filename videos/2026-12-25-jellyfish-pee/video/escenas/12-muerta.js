// «And that one on the sand? The dead one? It can still sting you.» Velatorio: la medusa en la arena con flores y velas; Bruno se acerca con el dedo; ella abre un ojo y ¡zas!
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HEROE, estallido, gente, medusa, playa, sombra, tiembla } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", MUERTA = f.en("dead"), PICA = f.en("sting");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, MUERTA, PICA - 0.05)), z = t > PICA, w = Math.sin(t * 6), [a, b] = tiembla(t, PICA, 0.4, 26), ojo = t > MUERTA + 0.5 && !z;
  p.pantalla(c, { x: 540 + a, y: 1200 + b, zoom: p.recorrido([[f.desde, 1.12], [MUERTA, 1.02], [PICA, 1.14], [f.hasta + 0.4, 1.08]])(t) }, () => {
    playa(c, t, { y: 1450, mar: 1150 }); c.fillStyle = "rgba(40,30,80,0.18)"; c.fillRect(-900, -900, 2900, 3700); e.objeto(c, (c) => { for (const x of [190, 610]) { e.caja(c, x - 24, 1560, 48, 200, 10, "#fff"); e.pieza(c, (g) => p.ovalo(g, x, 1520 + 6 * w, 20, 40), "#ffb52e"); } for (let i = 0; i < 5; i++) { const x = 200 + i * 100; for (let j = 0; j < 5; j++) e.bola(c, x + 26 * Math.cos(j * 1.257 + t * 0.6), 1990 + 26 * Math.sin(j * 1.257 + t * 0.6), 20, ["#ff5c9c", "#ffd23c", "#a06bff"][i % 3], { grosor: 5 }); e.bola(c, x, 1990, 15, "#fff", { grosor: 5 }); } }); sombra(c, 400, 1906, 260); medusa(c, 400, 1790, 0.95, t, { seca: z ? 0 : 1, cierra: !z && !ojo, boca: z ? "risa" : "raya", cejas: z ? 1 : 0, mira: z ? 1 : 0.9, col: z ? "#ff5cab" : "#d9a0c0" }); const x = z ? 830 + 40 * Math.sin(t * 30) * 0.2 : p.mezcla(1250, 830, u); sombra(c, x, 1926, 160); gente(c, HEROE, { x, suelo: 1920 - (z ? 190 * Math.sin(Math.PI * p.rango(t, PICA, PICA + 0.5)) : 0), alto: 900, pose: z ? (t < PICA + 0.5 ? "salta" : "tiembla") : u < 0.8 ? "camina" : "senala", cara: z ? "grito" : "duda", mira: -1, giro: 0.03 * w, t }); estallido(c, 620, 1640, 460, p.rango(t, PICA, PICA + 0.2), "#ffe04a");
  });
}
