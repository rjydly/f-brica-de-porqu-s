// «There's a cat freezing outside your door. Never give it a blanket.» El gatito tiembla en el escalón; Nora trae la manta y un aspa la para.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, gatet, neu, entrada, mantaMans, alenada, sombra, prohibido, rot, NORA } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FRED = f.en("freezing"), MAI = f.en("Never"), MANTA = f.en("blanket");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [MAI, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    entrada(c, t, { porta: 800 }); const u = p.llega(p.rango(t, FRED + 0.1, MAI - 0.05)); sombra(c, 800 + 130 * (1 - u), 2066, 170);
    const X = p.mezcla(930, 800, u); gente(c, NORA, { x: X, suelo: 2060 - 16 * Math.abs(Math.sin(t * 9)) * (u < 1 ? 1 : 0), alto: 1000, giro: -0.03, pose: "quieto", cara: t > MAI ? "susto" : "feliz", mira: -0.7, miraY: 0.3, t, manoI: [X - 130, 1690], manoD: [X + 90, 1690], delante: (c, h) => mantaMans(c, h, t) });
    sombra(c, 310, 2096, 210); gatet(c, 310, 2090, 1.5, t, { tremola: 1, mira: u > 0.4 ? 0.8 : 0, miraY: -0.3, boca: "mal", cejas: -0.8 }); alenada(c, 400, 1680, t); neu(c, t);
    prohibido(c, X - 20, 1850, 190, entra(t, MAI - 0.05)); rot(c, t, [[0.1, "FREEZING cat"], [MAI - 0.05, "NOT a blanket", "#ff3b4e", "#fff"]]);
  });
}
