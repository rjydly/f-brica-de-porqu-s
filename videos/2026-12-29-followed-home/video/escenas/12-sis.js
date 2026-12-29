// «You walk in. And you say six words. Someone is following me. Please help.» Nora habla con el pizzero; las seis palabras se van contando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, CUINER, dins, talloPizza, sombra, letrero, NORA } from "../comun.js";
const f = voz.frase(12);
export const empieza = "you@12", ENTRA = f.en("in"), SIS = f.en("six"), ALGU = f.en("someone"), AJUDA = f.en("help");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ALGU, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t); const T = [ALGU, f.en("is"), f.en("following"), f.en("me"), f.en("please"), AJUDA], k = T.filter((x) => t > x - 0.06).length; gente(c, CUINER, { x: 800, suelo: 2080, alto: 960, pose: "quieto", cara: k > 2 ? "susto" : "contento", mira: -0.9, t, gorro: undefined }); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(690, 1240); g.quadraticCurveTo(640, 1070, 740, 1080); g.quadraticCurveTo(800, 1010, 860, 1080); g.quadraticCurveTo(960, 1070, 910, 1240); g.closePath(); }, "#fff"); }); e.objeto(c, (c) => { e.caja(c, 560, 1830, 700, 420, 20, "#b5503f"); e.caja(c, 530, 1790, 760, 70, 20, "#fff"); }); talloPizza(c, 960, 1740, 0.6, 0.1 * w); const u = p.llega(p.rango(t, f.desde - 0.1, ENTRA + 0.3)); sombra(c, p.mezcla(-80, 310, u), 2076, 170); gente(c, NORA, { x: p.mezcla(-80, 310, u), suelo: 2070, alto: 980, pose: u < 1 ? "camina" : "quieto", cara: k ? "preocupado" : "ahogo", mira: 0.9, habla: k > 0, t, manoD: u < 1 ? undefined : [490, 1650 + 6 * w] }); if (!k) letrero(c, 540, 850, "6 words", 150, { fondo: "#ffd23f", k: entra(t, SIS - 0.15), ang: -0.03 }); else { const S = ["Someone", "is", "following", "me.", "Please", "help."]; for (let i = 0; i < k; i++) { const q = i < 4 ? 0 : 1, X = q ? [400, 680][i - 4] : [205, 395, 630, 880][i]; letrero(c, X, 840 + q * 130, S[i], q ? 76 : 58, { fondo: i === 5 ? "#ff3b4e" : "#fff", color: i === 5 ? "#fff" : undefined, k: entra(t, T[i] - 0.06), ang: i % 2 ? 0.03 : -0.03 }); } }
  });
}
