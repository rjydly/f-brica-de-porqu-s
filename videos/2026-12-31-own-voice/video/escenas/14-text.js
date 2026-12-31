// «Send this to the friend who says, don't call me, text me.» El teléfono suena; Bruno lo mira con horror y escribe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, movil, sombra, texto, letrero, BRUNO } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIC = f.en("friend"), TRUCA = f.en("call"), TEXT = f.en("text");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fc3ff", "#86b9f7", 2060, "#5f8fd0"); const n = t > TEXT - 0.2, z = n ? 0 : 0.09 * Math.sin(t * 38) * (Math.sin(t * 5) > -0.3 ? 1 : 0); sombra(c, 300, 2126, 180); gente(c, BRUNO, { x: 300, suelo: 2120, alto: 960, pose: n ? "quieto" : "boca", cara: n ? "contento" : "susto", mira: 0.8, t, ...(n ? { manoD: [530, 1660] } : {}) }); movil(c, 770, 1630, 1.4, t, { ang: z, dentro: (c) => { c.fillStyle = n ? "#fff" : "#2b3170"; c.fillRect(-140, -250, 280, 500); if (!n) { e.bola(c, 0, -100, 70, "#ff9ec2"); texto(c, 0, 14, "calling...", 54, { color: "#fff" }); for (const [x, col] of [[-66, "#ff3b4e"], [66, "#2fae6b"]]) { c.fillStyle = col; p.circulo(c, x, 140, 46); c.fill(); } } else [["text", -1], ["me", 1], ["pls", -1]].forEach(([s, d], i) => { const k = entra(t, TEXT - 0.2 + i * 0.14); c.save(); c.translate(d * 26, -150 + i * 130); c.scale(k, k); c.fillStyle = d > 0 ? "#8fe05c" : "#c9dcff"; c.beginPath(); c.roundRect(-92, -46, 184, 92, 34); c.fill(); texto(c, 0, 4, s, 62); c.restore(); }); } }); letrero(c, 540, 850, n ? "TEXT me" : t > TRUCA - 0.4 ? "DON'T call me" : "THIS friend", n ? 184 : 134, { fondo: n ? "#8fe05c" : t > TRUCA - 0.4 ? "#ff3b4e" : "#ffd23f", color: !n && t > TRUCA - 0.4 ? "#fff" : undefined, k: entra(t, n ? TEXT - 0.15 : t > TRUCA - 0.4 ? TRUCA - 0.35 : AMIC - 0.1), ang: -0.03 });
  });
}
