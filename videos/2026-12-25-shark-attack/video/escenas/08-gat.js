// «Like a cat that wants your sandwich.» Un gato con aleta de cartón da vueltas a un bocadillo asustado, sobre la mesa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, letrero, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(8);
export const empieza = "like@8", GATO = f.en("cat"), BOCATA = f.en("sandwich");
export function pinta(c, t) {
  const a = (t - f.desde) * 2.1 + 2.9, x = 540 + 250 * Math.cos(a), prof = Math.sin(a), m = -Math.sin(a) > 0 ? 1 : -1, s = 1.05 + 0.2 * prof, y = 1690 + 90 * prof;
  const gato = () => { e.objeto(c, (c) => { c.save(); c.translate(x, y); c.scale(s * m, s); tira(c, [-130, -90, -220, -120, -210 + 20 * Math.sin(t * 7), -250], 34, "#ff9a3d"); for (const [q, i] of [[-100, 0], [-60, 2], [70, 1], [110, 3]]) tira(c, [q, -60, q + 22 * Math.sin(t * 9 + i * 1.6), 14], 36, "#ff9a3d"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-50, -170); g.quadraticCurveTo(-30, -290, -90, -320); g.quadraticCurveTo(60, -300, 70, -170); g.closePath(); }, "#8a9bb8"); e.caja(c, -150, -190, 300, 140, 66, "#ff9a3d"); c.fillStyle = "#e07a1f"; for (const q of [-90, -40, 10]) c.fillRect(q, -186, 18, 60); for (const q of [120, 200]) e.pieza(c, (g) => p.poligono(g, [[q - 32, -250], [q + 32, -250], [q, -330]]), "#ff9a3d"); e.bola(c, 160, -200, 88, "#ff9a3d"); c.restore(); }); ojos(c, x + 166 * s * m, y - 206 * s, 0.8 * s, t, { boca: "feliz", mira: -Math.cos(a), cejas: 0.6 }); };
  p.pantalla(c, { x: 540, y: 1220, zoom: p.recorrido([[f.desde, 1], [BOCATA, 1.1], [f.hasta + 0.4, 1.16]])(t) }, () => {
    fondo(c, "#b9e8c8", "#adddbd", 1500, "#e0a55c"); if (prof < 0) gato(); sombra(c, 540, 1760, 170); e.objeto(c, (c) => { c.save(); c.translate(540 + 4 * Math.sin(t * 40), 1740); e.caja(c, -170, -70, 340, 70, 26, "#e8b872"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-190, -76); for (let i = 0; i < 6; i++) g.quadraticCurveTo(-160 + i * 64, -40, -126 + i * 64, -80); g.lineTo(190, -110); g.lineTo(-190, -110); g.closePath(); }, "#63c132"); e.caja(c, -176, -126, 352, 36, 12, "#ff7a8a"); e.caja(c, -180, -146, 360, 26, 8, "#ffd23f"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-180, -140); g.quadraticCurveTo(-180, -280, 0, -280); g.quadraticCurveTo(180, -280, 180, -140); g.closePath(); }, "#e8b872"); c.restore(); }); ojos(c, 540 + 4 * Math.sin(t * 40), 1550, 0.95, t, { boca: "o", cejas: -0.9, mira: Math.cos(a) }); if (prof >= 0) gato(); if (t > BOCATA - 0.2) letrero(c, 540, 870, "same look", 124, { k: p.rebota(p.rango(t, BOCATA - 0.2, BOCATA)), ang: -0.03 }); void GATO;
  });
}
