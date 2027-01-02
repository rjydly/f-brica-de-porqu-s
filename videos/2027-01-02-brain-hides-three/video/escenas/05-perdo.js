// «And now you can't stop seeing it. Sorry.» La cena con Nora, y la nariz en medio de todo; el cerebro pide perdón.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, cervell, nasGran, visio, llum, rot, NORA } from "../comun.js";
const f = voz.frase(5);
export const empieza = "and@5", PARAR = f.en("stop"), VEURE = f.en("seeing"), PERDO = f.en("Sorry");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PERDO, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#7a3550", "#84405a", 2060, "#4f2238"); for (const X of [200, 880]) { llum(c, X, 1100, t); } gente(c, NORA, { x: 640, suelo: 2240, alto: 1060, pose: "quieto", cara: t > VEURE ? "duda" : "feliz", habla: t < VEURE, mira: 0.1 * Math.sin(t * 3), t }); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 560, 2060, 620, 110), "#fffaf2"); e.pieza(c, (g) => p.ovalo(g, 760, 2040, 130, 34), "#ffffff"); e.bola(c, 740, 2016, 36, "#e8503e"); e.bola(c, 796, 2018, 30, "#63c132"); }); visio(c, t, 0.7);
    nasGran(c, t, { k: 1, g: 0.95 + 0.42 * p.suaviza(p.rango(t, f.desde, VEURE + 0.2)) + 0.03 * Math.sin(t * 9), blur: 14 }); const u = p.rebota(p.rango(t, PERDO - 0.2, PERDO + 0.1)); if (t > PERDO - 0.2) cervell(c, 850, 2150 + 500 * (1 - u), 0.8, t, { boca: "mal", cejas: -1, miraY: -0.2, mira: -0.4, sua: 1, mI: [-70, -120], mD: [70, -120] });
    rot(c, t, [[PARAR - 0.3, "can't UNSEE it", "#ffd23f"], [PERDO - 0.1, "sorry."]]);
  });
}
