// «And when you jump, the chair jumps too. And your little brother is still on it.» La silla rebota y el pequeño se agarra a la barra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, neu, serra, cable, cadira, germans, letrero, flecha } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", SALTES = f.en("jump"), REBOTA = f.en("jumps"), GERMA = f.en("brother");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GERMA, 1.12], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 0, y: 2010 }); const d = Math.max(0, t - REBOTA + 0.1), b = t > REBOTA - 0.1 ? 130 * Math.exp(-d * 0.8) * Math.sin(d * 8) : 0; cable(c, 540, 1060, b); cadira(c, 540, 1060 + b, 1, t, { ang: 0.05 * Math.exp(-d * 0.5) * Math.sin(d * 6) * (d > 0 ? 1 : 0) + 0.015 * Math.sin(t * 2) }, (c) => germans(c, t, { sol: 2, k: { cara: d > 0 ? "grito" : "susto", mira: -0.6, miraY: d > 0 ? 0 : 0.5, manoI: [85, -76], manoD: [235, -76] } })); if (d > 0) for (const q of [-1, 1]) { c.save(); c.translate(540 + q * 455, 1560 + b); flecha(c, 0, Math.sin(d * 8) > 0 ? -60 : 60, 150, Math.sin(d * 8) > 0 ? 1.571 : -1.571, "#ffd23f", { ancho: 80 }); c.restore(); } neu(c, t, 12); const m = t > GERMA - 0.4; letrero(c, 540, 850, m ? "little BROTHER!" : t > REBOTA - 0.5 ? "the CHAIR jumps" : "YOU jump...", m ? 118 : t > REBOTA - 0.5 ? 112 : 146, { fondo: m ? "#ff3b4e" : t > REBOTA - 0.5 ? "#ffd23f" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? GERMA - 0.3 : t > REBOTA - 0.5 ? REBOTA - 0.4 : SALTES - 0.1), ang: 0.03 });
  });
}
