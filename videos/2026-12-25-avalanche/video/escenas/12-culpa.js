// «The strange part? About nine times out of ten, the person in the avalanche started it. Or their friends did.» Rueda de reconocimiento: Iris y sus amigos silban y miran al techo; el alud los señala.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRI, NOR, alud, gente, gorro, letrero, nevada, sombra, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "the@12", RARO = f.en("strange"), NUEVE = f.en("nine"), EMPEZO = f.en("started"), AMIGOS = f.en("friends");
export function pinta(c, t) {
  const w = Math.sin(t * 5), a = t > EMPEZO - 0.15, b = t > AMIGOS - 0.2;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [NUEVE, 1.02], [EMPEZO, 1.07], [AMIGOS, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    nevada(c, t, { y: 1640 }); alud(c, 540, 1690, 0.72, t, { boca: a ? "raya" : "o", cejas: a ? 0.8 : -0.6, miraY: 0.8, mira: b ? 0.9 * Math.sign(w) : 0 }); [[BRUNO, 190, "#4cc3ff"], [IRI, 540, "#8a5ae0"], [NOR, 890, "#ffd23f"]].forEach(([Q, x, col], i) => { const yo = i === 1, cul = yo ? a : b; sombra(c, x, 2026, 140); const r = gente(c, Q, { x, suelo: 2020, alto: 760, pose: yo && a ? "saluda" : "jarras", cara: cul ? (yo ? "preocupado" : "susto") : "listo", mira: cul ? 0 : i ? 0.9 : -0.9, miraY: cul ? 0 : -0.9, giro: 0.02 * Math.sin(t * 3 + i), t }); gorro(c, r, col); if (!cul && !yo) for (let j = 0; j < 2; j++) { const q = (t * 0.8 + j / 2) % 1; c.globalAlpha = 1 - q; texto(c, r.boca[0] + (i ? -40 : 40) + 40 * q, r.cabeza[1] - r.radio * 1.7 - 90 * q, "la", 64, { color: "#fff", contorno: "#1f1b3d" }); } c.globalAlpha = 1; }); if (t > NUEVE - 0.2) letrero(c, 540, 860, a ? "it was me" : "9 / 10", a ? 124 : 150, { fondo: a ? "#ff5c8a" : "#ffd23f", color: a ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, a ? EMPEZO - 0.15 : NUEVE - 0.2, (a ? EMPEZO - 0.15 : NUEVE - 0.2) + 0.2)), ang: -0.03 }); void RARO;
  });
}
