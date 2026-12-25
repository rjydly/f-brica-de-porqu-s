// «You’re fast. I believe you. The snow does eighty miles an hour, five seconds after it starts.» Dos marcadores: Iris, 20; la nieve, de 0 a 80 mientras un cronómetro cuenta cinco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRI, alud, esquis, fichas, gente, gorro, letrero, nevada, polvo, sombra, texto } from "../comun.js";
const f = voz.frase(2);
export const empieza = "you're@2", RAPIDA = f.en("fast"), OCHENTA = f.en("eighty"), CINCO = f.en("five");
export function pinta(c, t) {
  const n = t > f.en("the") - 0.12, u = p.rango(t, f.en("the"), OCHENTA + 0.3), v = Math.round(80 * p.suaviza(u)), w = Math.sin(t * 9), s = Math.min(5, Math.floor(6 * p.rango(t, CINCO - 0.2, f.hasta)));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [RAPIDA, 1], [f.en("the") - 0.12, 1.05], [f.en("the"), 1], [OCHENTA, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    nevada(c, t, { vx: t * (n ? 2600 : 1100) }); if (!n) { for (let i = 0; i < 2; i++) polvo(c, 330, 1980, 260, (t * 2.2 + i / 2) % 1, { dir: -1, color: "#fff" }); sombra(c, 540, 2000, 200); esquis(c, 520, 1990, 1.15, -0.03); const r = gente(c, IRI, { x: 540, suelo: 1975, alto: 880, pose: "agachado", cara: "listo", mira: 0.8, giro: 0.12 + 0.02 * w, t, manoI: [400, 1700], manoD: [690, 1660] }); gorro(c, r); letrero(c, 540, 870, "you: 20 mph", 112, { fondo: "#ff5c8a", color: "#fff", k: p.rebota(p.rango(t, RAPIDA - 0.15, RAPIDA + 0.05)), ang: -0.03 }); return; } for (let i = 0; i < 3; i++) polvo(c, 120, 1960, 380, (t * 2.4 + i / 3) % 1, { dir: -1, color: "#fff" }); alud(c, 560 + 20 * w, 1990, 0.98, t, { mira: 0.9, miraY: 0, boca: "risa" }); letrero(c, 540, 880, `${v} mph`, 170, { fondo: "#4c8dff", color: "#fff", k: 1 + 0.04 * Math.sin(t * 30), ang: -0.03 }); if (t > CINCO - 0.2) letrero(c, 540, 1090, `0:0${s}`, 96, { fondo: "#1f1b3d", color: "#ffd23f", k: p.rebota(p.rango(t, CINCO - 0.2, CINCO)) }); void fichas; void texto;
  });
}
