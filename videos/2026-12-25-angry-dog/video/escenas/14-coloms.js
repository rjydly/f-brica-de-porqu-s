// «Send this to the friend who runs from pigeons.» Teo corre con los brazos en alto; detrás, una sola paloma andando, sin ninguna prisa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, calle, gente, ojos, polvo, sombra, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", CORRE = f.en("runs"), PALOMA = f.en("pigeons");
export function pinta(c, t) {
  const w = Math.sin(t * 6), z = p.suaviza(p.rango(t, PALOMA - 0.3, PALOMA + 0.2)), s = 0.55 + 0.5 * z, b = 10 * Math.abs(Math.sin(t * 9));
  p.pantalla(c, { x: p.mezcla(560, 540, z), y: p.mezcla(1150, 1200, z), zoom: p.recorrido([[f.desde, 1.06], [CORRE, 1], [f.hasta + 0.6, 1.1]])(t) }, () => {
    calle(c, t, { corre: 1 }); sombra(c, 740, 1956, 170); polvo(c, 640, 1950, 200, (t * 2.6) % 1, { dir: -1 }); const r = gente(c, TEO, { x: 710 + 14 * w, suelo: 1950 - 30 * Math.abs(Math.sin(t * 11)), alto: 940, pose: "corre", ritmo: 1.5, cara: "grito", mira: 1, giro: 0.06, t }); void r; e.objeto(c, (c) => { c.save(); c.translate(230, 2040 - b); c.scale(s, s); const h = 22 * Math.sin(t * 9); for (const q of [-1, 1]) { tira(c, [q * 34, -60, q * 34 + 26 * Math.sin(t * 9 + q), 0], 18, "#ff8f5c"); } e.pieza(c, (g) => { g.beginPath(); g.moveTo(-230, -130); g.quadraticCurveTo(-40, -290, 120, -200); g.quadraticCurveTo(170, -60, 0, -50); g.quadraticCurveTo(-130, -50, -230, -130); g.closePath(); }, "#8a93ad"); e.pieza(c, (g) => p.ovalo(g, -40, -150, 110, 52, -0.2), "#6f7690"); tira(c, [90, -190, 110 + h, -270, 120 + h, -320], 84, "#5fae9a"); e.bola(c, 126 + h, -340, 76, "#8a93ad"); e.pieza(c, (g) => p.poligono(g, [[186 + h, -356], [262 + h, -330], [186 + h, -310]]), "#ffb52e"); ojos(c, 140 + h, -352, 0.7, t, { boca: null, mira: 0.8, cejas: 0 }); c.restore(); });
  });
}
