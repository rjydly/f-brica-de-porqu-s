// «Now it's his. It sleeps in his bed. And it snores.» El T. rex en la cama de Bruno; a él le queda la orilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, habitacio, llitGran, capRex, texto, letrero, BRUNO } from "../comun.js";
const f = voz.frase(14);
export const empieza = "now@14", SEU = f.en("his"), LLIT = f.en("bed"), RONCA = f.en("snores");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habitacio(c, t, { nit: 1 }); c.fillStyle = "rgba(40,40,120,0.35)"; c.fillRect(-900, -900, 2900, 3900); const z = t > RONCA - 0.2, a = z ? 6 * Math.sin(t * 20) : 0; c.save(); c.translate(a, 0); llitGran(c, t, { yM: 1900 + (z ? 16 * Math.sin(t * 3) : 0), col: "#4c8dff" }, (c) => { capRex(c, 370, 1700, 1.05, t, { boca: z ? 0.5 + 0.5 * Math.sin(t * 3) : 0.1, ulls: "tancats", mira: 1 }); gente(c, BRUNO, { x: 915, suelo: 2280, alto: 720, pose: "quieto", cara: z ? "dolor" : "preocupado", mira: -0.6, giro: 0.14, t }); }); c.restore(); if (z) for (let i = 0; i < 4; i++) { const q = (t * 0.7 + i / 4) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, 760 + 150 * Math.sin(i * 1.7), 1480 - 340 * q, "Z", 110 + 120 * q, { color: "#fff", contorno: "#1f1b3d", ang: 0.2 }); c.globalAlpha = 1; } letrero(c, 540, 850, z ? "and it SNORES" : t > LLIT - 0.4 ? "in HIS bed" : "it's HIS now", z ? 126 : 146, { fondo: z ? "#ffd23f" : "#fff", k: entra(t, z ? RONCA - 0.15 : t > LLIT - 0.4 ? LLIT - 0.35 : SEU - 0.1), ang: 0.03 });
  });
}
