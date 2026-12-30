// «How to never help a friend move again, in five steps.» Samir se esconde detrás de una lámpara; al fondo, los demás cargan cajas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, camio, caixa, lampada, sombra, letrero, TEO, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MAI = f.en("never"), AJUDAR = f.en("help"), MUDAR = f.en("move"), CINC = f.en("five");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [MAI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); camio(c, 820, 2010, 0.72, (c) => { caixa(c, -140, -140, 1.1, { txt: "HEAVY" }); caixa(c, 120, -140, 1.2, { txt: "BOOKS" }); caixa(c, -20, -330, 1.0, {}); }); for (const [Q, f0, H] of [[TEO, 0, 560], [IRIS, 0.5, 540]]) { const q = (t * 0.32 + f0) % 1, x = p.mezcla(840, -160, q), b = 8 * Math.abs(Math.sin(t * 9 + f0 * 5)); gente(c, Q, { x, suelo: 2050 - b, alto: H, pose: "quieto", cara: "dolor", sudor: true, mira: -0.8, t, manoI: [x - 60, 1870 - b], manoD: [x + 60, 1870 - b] }); caixa(c, x, 1900 - b, 0.85, { txt: "" }); } const s = t > MAI ? 0 : 30 * Math.sin(t * 5); sombra(c, 330, 2136, 190); const mira = Math.sin(t * 3); gente(c, SAMIR, { x: 330 + s * 0.2, suelo: 2130, alto: 1000, pose: "quieto", cara: t > MAI ? "listo" : "susto", mira: mira, t, manoI: [250, 1770], manoD: [410, 1770] }); lampada(c, 330, 1850, 1.12, t, { ang: 0.03 * Math.sin(t * 6) }); const n = t > CINC - 0.2; letrero(c, 540, 850, n ? "in 5 STEPS" : "NEVER help move", n ? 146 : 106, { fondo: n ? "#ffd23f" : "#ff3b4e", color: n ? undefined : "#fff", k: entra(t, n ? CINC - 0.1 : 0.12), ang: n ? 0.03 : -0.03 });
  });
}
