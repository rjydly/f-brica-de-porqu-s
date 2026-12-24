// «He started January with a big plan too.» Dentro del gimnasio: el elefante corre en la cinta con cinta en la frente; el general, en la de al lado, sale despedido hacia atrás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { GENERAL, elefante, polvo, romano, sombra, texto, rayas } from "../comun.js";
const f = voz.frase(15);
export const empieza = "he@15", GRAN = f.en("big"), TAMBIEN = f.en("too");
export function pinta(c, t) {
  const w = Math.sin(t * 9), u = p.rango(t, GRAN, TAMBIEN + 0.3), sal = 10 * Math.abs(Math.sin(t * 11));
  p.pantalla(c, { x: 540, y: 1060 + sal * 0.6, zoom: p.recorrido([[f.desde - 0.3, 1.14], [GRAN, 1.02], [f.hasta + 0.6, 1.1]])(t) }, () => {
    c.fillStyle = "#ffb36b"; c.fillRect(-900, -900, 2900, 2500); c.fillStyle = "#ffa552"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 2500); c.fillStyle = "#565c86"; c.fillRect(-900, 1560, 2900, 1600); e.objeto(c, (c) => { e.caja(c, 90, 620, 900, 330, 20, "#cfeeff"); }); c.fillStyle = "#ffffff"; for (let i = 0; i < 3; i++) { p.nube(c, 130 + ((i * 330 + t * 60) % 700), 700 + (i % 2) * 80, 170, 70); c.fill(); }
    const cinta = (x, y, l, col) => { e.objeto(c, (c) => { e.caja(c, x - l / 2, y, l, 64, 30, "#2b2a45"); e.caja(c, x + l / 2 - 40, y - 420, 34, 440, 14, col); e.caja(c, x + l / 2 - 110, y - 470, 150, 90, 20, col); }); c.fillStyle = "#6b70a0"; for (let i = 0; i < 8; i++) { const X = x - l / 2 + 30 + ((((i * l) / 8 - t * 700) % l) + l) % l * 0.93; c.fillRect(X, y + 14, 26, 10); } }; sombra(c, 460, 1610, 420); elefante(c, 420, 1540, 0.74, t, { boca: "risa", ritmo: 1.1, manta: "#7dffb0", trompa: 0.4 + 0.3 * w, mira: 1 }); cinta(470, 1530, 900, "#ff5c9c");
    const X = p.mezcla(560, -420, u * u), Y = 1840 - 320 * Math.sin(Math.PI * Math.min(1, u * 1.2)); if (u > 0) rayas(c, t, { dir: -1, n: 6, y0: 1400, y1: 1800 }); cinta(620, 1846, 620, "#3aa0ff"); c.save(); c.translate(X, Y - 300); c.rotate(-u * 5); c.translate(-X, -(Y - 300)); romano(c, GENERAL, { x: X, suelo: Y, alto: 640, pose: u > 0 ? "cae" : "corre", ritmo: 1.6, cara: u > 0 ? "grito" : "dolor", mira: 1, t }, { capa: -1, vendado: 1 }); c.restore(); polvo(c, X + 60, Y, 130, (t * 2.6) % 1, { dir: 1 });
  });
}
