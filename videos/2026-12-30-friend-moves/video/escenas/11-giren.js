// «And everybody turns around. They look at your back. They look at the lamp.» Todos se giran; miran la espalda, miran la lámpara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, lampada, sombra, letrero, flecha, TEO, IRIS, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", TOTS = f.en("everybody"), ESQ = f.en("back"), LLUM = f.en("lamp");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ESQ, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t); const L = t > LLUM - 0.4, g = p.rango(t, TOTS - 0.1, TOTS + 0.3); sombra(c, 730, 2126, 170); gente(c, SAMIR, { x: 720, suelo: 2120, alto: 900, pose: "quieto", cara: "preocupado", sudor: true, mira: -0.8, giro: 0.01 * Math.sin(t * 30), t, manoD: [830, 1900] }); lampada(c, 925, 1880, 0.95, t, { ang: L ? 0.05 * Math.sin(t * 8) : 0 }); [[TEO, 440, 860, 2090], [IRIS, 250, 860, 2110], [ABUELO, 70, 820, 2090]].forEach(([Q, x, H, y], i) => { sombra(c, x, y + 6, 130); gente(c, Q, { x, suelo: y, alto: H, pose: i === 1 ? "jarras" : "quieto", cara: g < 0.3 + i * 0.2 ? "normal" : L ? "enfado" : "duda", mira: p.mezcla(-0.9, 0.9, p.suaviza(p.rango(g, i * 0.2, 0.5 + i * 0.25))), miraY: L ? 0 : 0.3, t: t + i }); }); if (t > ESQ - 0.2) flecha(c, L ? 925 : 830, L ? 1330 + 10 * w : 1640 + 10 * w, 120, 1.571, "#ff3b4e", { ancho: 70, k: entra(t, L ? LLUM - 0.3 : ESQ - 0.15) }); const i = L ? 2 : t > ESQ - 0.2 ? 1 : 0; letrero(c, 540, 850, ["everybody LOOKS", "the BACK...", "the LAMP."][i], [104, 142, 150][i], { fondo: ["#fff", "#ffd23f", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [TOTS - 0.1, ESQ - 0.15, LLUM - 0.3][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
