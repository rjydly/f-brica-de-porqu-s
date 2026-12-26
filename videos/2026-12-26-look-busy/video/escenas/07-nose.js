// «Nobody knows what it's for. Neither do you.» Teo y la hoja de cálculo se miran y se encogen de hombros a la vez.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, rayos, entra, TEU, hoja, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "nobody@7", TU = f.en("you");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [TU, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("neither") - 0.05, h = 26 * Math.max(0, Math.sin((t - f.desde) * 7)); rayos(c, t, "#ffd6e6", "#ffcadf", 1500); sombra(c, 290, 2060, 170); gente(c, TEU, { x: 290, suelo: 2054, alto: 1040, pose: "quieto", cara: n ? "duda" : "normal", mira: n ? 0.7 : 0, t, manoI: [70, 1540 - h], manoD: [510, 1540 - h] }); hoja(c, 790, 1640 - h * 0.5, 420, 560, t, { boca: "raya", cejas: -0.5, mira: n ? -0.8 : 0 }); for (const q of [-1, 1]) e.objeto(c, (c) => { tira(c, [790 + q * 206, 1700, 790 + q * 270, 1720, 790 + q * 262, 1590 - h], 36, "#3fae68"); e.bola(c, 790 + q * 262, 1570 - h, 36, "#fff"); }); for (let i = 0; i < 5; i++) { const q = (t * 0.6 + i / 5) % 1; texto(c, 200 + i * 170, 1250 - 260 * q, "?", 110 * Math.sin(q * 3.1) + 1, { color: "#ff4f8a", ang: 0.3 * Math.sin(i * 3) }); } letrero(c, 540, 850, n ? "no idea" : "what is it for?", 118, { k: entra(t, n ? f.en("neither") - 0.05 : f.desde + 0.1), ang: 0.03 });
  });
}
