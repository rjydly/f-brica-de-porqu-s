// «Send this to the friend you’d want next to you. Or the one you can outrun.» Dos amigos corren de una horda (y de la gallina); se dan la mano... y uno acelera: el otro se da cuenta de que va el último.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, TEO, calle, gallina, polvo, rayas, sombra, texto, zombi } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", LADO = f.en("next"), CORRE = f.en("outrun");
export function pinta(c, t) {
  const v = (t - f.desde) * 900, u = p.suaviza(p.rango(t, CORRE - 0.25, CORRE + 0.35)), w = Math.sin(t * 11), A = p.mezcla(740, 830, u), B = p.mezcla(500, 350, u), junto = t > LADO - 0.2 && u === 0;
  p.pantalla(c, { x: 540, y: 1080 + 8 * Math.abs(w), zoom: p.recorrido([[f.desde, 1.1], [LADO, 1.16], [CORRE, 1], [f.hasta + 0.6, 1.1]])(t) }, () => {
    calle(c, t, { corre: v, noche: 1 }); rayas(c, t, { dir: -1, n: 11, y0: 760, y1: 1700 }); [0, 1, 2, 3].forEach((i) => { const x = -260 + (i % 2) * 150 + i * 40 + 70 * p.rango(t, f.desde, f.hasta) + 60 * u; zombi(c, i, { x, suelo: 1690 + i * 50, alto: 720, t: t * 1.7 + i, dir: 1, cara: "contento", pose: "quieto" }); }); sombra(c, B, 1886, 150); const op = (x, q, cara, o) => p.persona(c, e, { x, suelo: 1880 - 20 * Math.abs(Math.sin(t * 11 + o)), alto: 820, quien: q, pose: "corre", ritmo: 1.5, cara, mira: o ? 1 : u > 0.4 ? -1 : 1, t: t + o * 0.2 });
    for (const d of [0, 0.5]) { polvo(c, B - 60, 1880, 180, (t * 2.4 + d) % 1, { dir: -1 }); polvo(c, A - 60, 1880, 180 + 160 * u, (t * 2.8 + d) % 1, { dir: -1 }); } e.objeto(c, (c) => op(B, TEO, u > 0.3 ? "grito" : "contento", 0)); e.objeto(c, (c) => op(A, BRUNO, u > 0.3 ? "listo" : "contento", 1)); gallina(c, p.mezcla(120, 200, u), 1990, 0.46, t, { anda: 1.4, ala: 1, pico: 0.6 }); if (u > 0.2) { texto(c, A - 10, 800, "1st", 130, { color: "#7dffb0", contorno: "#1f1b3d", k: p.rebota(p.rango(u, 0.2, 0.6)) }); texto(c, B + 10, 860, "2nd", 130, { color: "#ff8a94", contorno: "#1f1b3d", k: p.rebota(p.rango(u, 0.5, 0.95)), ang: 0.05 * w }); }
  });
}
