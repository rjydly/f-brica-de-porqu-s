// «Ten minutes. Almost everyone looks down and thinks, it's only snow. And almost everyone forgets one thing.» Bruno mira abajo: la nieve parece una almohada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, entra, serra, cable, cadira, germans, texto, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "ten@3", DEU = f.en("Ten"), AVALL = f.en("down"), NEU = f.en("snow"), OBLIDA = f.en("forgets");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AVALL, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > NEU - 0.5; serra(c, t, { h: 0, y: 1900 }); if (!n || t > f.en("and", 2) - 0.05) { const z = t > f.en("and", 2) - 0.05; cable(c, 540, 1010); cadira(c, 540, 1010, 1, t, {}, (c) => germans(c, t, { g: { cara: z ? "duda" : t > AVALL - 0.3 ? "duda" : "normal", mira: z ? 0.5 * Math.sin(t * 2) : -0.3, miraY: t > AVALL - 0.3 && !z ? 0.9 : 0 }, k: { cara: "preocupado", mira: -0.6 } })); if (z) for (const [x, d] of [[130, 0], [950, 1.5]]) texto(c, x, 1330 + 18 * Math.sin(t * 3 + d), "?", 260, { color: "#ffd23f", contorno: "#1f1b3d", ang: 0.1 * Math.sin(t * 2 + d) }); letrero(c, 540, 850, z ? "but FORGETS..." : t > AVALL - 0.3 ? "looks DOWN" : "10 MINUTES", z ? 126 : 146, { fondo: z ? "#ffd23f" : "#fff", k: entra(t, z ? OBLIDA - 0.25 : t > AVALL - 0.3 ? AVALL - 0.2 : DEU + 0.05), ang: -0.03 }); return; } c.fillStyle = "#dfe8ff"; c.fillRect(-900, -900, 2900, 3900); const b = 1 + 0.02 * Math.sin(t * 5); c.save(); c.translate(540, 1720); c.scale(b, 2 - b); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-430, -210); g.quadraticCurveTo(0, -300, 430, -210); g.quadraticCurveTo(480, 0, 430, 230); g.quadraticCurveTo(0, 310, -430, 230); g.quadraticCurveTo(-480, 0, -430, -210); g.closePath(); }, "#ffffff")); ojos(c, 0, -20, 0.9, t, { boca: "dormida", cierra: 1 }); c.restore(); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; texto(c, 760 + 80 * q, 1420 - 180 * q, "z", 90 + 50 * q, { color: "#8fb0ff", ang: 0.2 }); } letrero(c, 540, 850, "it's ONLY snow", 128, { fondo: "#fff", k: entra(t, NEU - 0.4), ang: 0.03 });
  });
}
