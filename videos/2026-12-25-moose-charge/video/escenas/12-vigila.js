// «And don’t get up too early. He’s still there. He’s checking.» La bola abre un ojo; detrás de un matorral, el alce con prismáticos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { alce, copos, letrero, nevado, sombra, tira } from "../comun.js";
import { bola } from "./11-bola.js";
const f = voz.frase(12);
export const empieza = "and@12", PRONTO = f.en("early"), AHI = f.en("there"), MIRA = f.en("checking");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("still") - 0.2, AHI)), a = t > PRONTO - 0.2, w = Math.sin(t * 4), z = p.suaviza(p.rango(t, MIRA - 0.4, MIRA));
  p.pantalla(c, { x: p.mezcla(540, 500, z), y: p.mezcla(1180, 1190, z), zoom: p.recorrido([[f.desde, 1.12], [PRONTO, 1.16], [AHI, 1], [MIRA, 1.2], [f.hasta + 0.4, 1.26]])(t) }, () => {
    nevado(c, t); const y = p.mezcla(2500, 1960, u); if (u > 0) { alce(c, 240, y, 0.78, t, { cara: "duda" }); const hx = 240 + 0.78 * 350, hy = y - 0.78 * 800; e.objeto(c, (c) => { c.save(); c.translate(hx + 24, hy + 12 + 4 * w); c.rotate(0.1); for (const q of [-46, 46]) { e.caja(c, q - 42, -36, 84, 96, 18, "#2b2a45"); e.bola(c, q, 60, 46, "#9fe0ff"); } e.caja(c, -20, -10, 40, 30, 6, "#2b2a45"); c.restore(); }); } e.objeto(c, (c) => { for (let i = 0; i < 9; i++) e.bola(c, -60 + i * 88, 1840 - (i % 3) * 34, 86, i % 2 ? "#3f9a6a" : "#2f8a5a"); }); c.fillStyle = "#f4fbff"; c.fillRect(-300, 1870, 1700, 330); sombra(c, 650, 1976, 230); bola(c, 650, 1970, 0.8, t, { abre: a ? 1 : 0 }); copos(c, t, 26, 30); if (a && t < AHI - 0.1) letrero(c, 540, 860, "too early", 130, { fondo: "#ff5c6c", color: "#fff", k: p.rebota(p.rango(t, PRONTO - 0.2, PRONTO)), ang: -0.03 });
  });
}
