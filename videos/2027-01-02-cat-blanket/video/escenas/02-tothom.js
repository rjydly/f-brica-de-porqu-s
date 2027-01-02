// «Almost everyone gets this wrong. And almost everyone forgets one last thing. It happens in the morning.» Tres vecinos con su manta, tres aspas; después, un coche y el sol que sale.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, neu, pati, mantaMans, cotxe, sombra, texto, prohibido, rot, TEO, LOLA, ABUELO } from "../comun.js";
const f = voz.frase(2);
export const empieza = "almost@2", MAL = f.en("wrong"), OBLIDA = f.en("forgets"), MATI = f.en("morning");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [OBLIDA - 0.4, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { pati(c, t); [[TEO, 190], [LOLA, 540], [ABUELO, 890]].forEach(([Q, x], i) => { const y = 2030 + (i % 2) * 60, T = MAL - 0.5 + i * 0.22; sombra(c, x, y + 6, 120); gente(c, Q, { x, suelo: y, alto: 760, pose: "quieto", cara: t > T ? "duda" : "feliz", mira: 0.3 * Math.sin(t * 2 + i), t: t + i, manoI: [x - 90, y - 300], manoD: [x + 90, y - 300], delante: (c, h) => mantaMans(c, h, t + i, { col: ["#4cc9f0", "#ffd23f", "#63c132"][i], llarg: 200 }) }); prohibido(c, x, y - 220, 96, entra(t, T)); }); neu(c, t, { n: 40 }); rot(c, t, [[f.desde, "almost EVERYONE"], [MAL - 0.1, "gets it WRONG", "#ff3b4e", "#fff"]]); return; }
    const d = p.suaviza(p.rango(t, MATI - 0.7, MATI + 0.2)); pati(c, t, { dia: d, sol: [300, p.mezcla(2000, 1170, d)] }); c.fillStyle = p.mezclaColor("#cdd8fb", "#f4f8ff", d); c.fillRect(-900, 1900, 2900, 1200); cotxe(c, 540, 2060, 1.08, t); if (d < 0.5) neu(c, t, { n: 40 });
    if (t > OBLIDA - 0.1) for (const [x, q] of [[210, 0], [880, 1.6]]) texto(c, x, 1420 + 22 * Math.sin(t * 3 + q), "?", 260, { color: "#ffd23f", contorno: "#1f1b3d", ang: 0.14 * Math.sin(t * 2 + q), k: entra(t, OBLIDA - 0.1) }); rot(c, t, [[OBLIDA - 0.15, "one LAST thing"], [MATI - 0.2, "in the MORNING", "#ffd23f"]]);
  });
}
