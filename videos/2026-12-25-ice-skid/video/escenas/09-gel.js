// «No big moves. The ice is grumpy, and you just woke it up.» El hielo, con gorro de dormir, ronca; el coche pasa de puntillas; abre los ojos: mal despertar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { coche, estallido, hielera, hielon, letrero, nieva, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "no@9", GRUÑE = f.en("grumpy"), DESPIERTA = f.en("woke");
export function pinta(c, t) {
  const g = t > DESPIERTA - 0.1, w = Math.sin(t * 3), x = p.recorrido([[f.desde, 250], [DESPIERTA, 640], [f.hasta + 0.4, 700]])(t), z = g ? 6 * Math.sin(t * 50) * (1 - p.rango(t, DESPIERTA, DESPIERTA + 0.5)) : 0;
  p.pantalla(c, { x: 540 + z, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [GRUÑE, 1], [DESPIERTA, 1.08], [f.hasta + 0.4, 1.14]])(t) }, () => {
    hielera(c, t, { a: "#7f9fe0", b: "#93b0ea" }); hielon(c, 540, 1985, 1.12, t, { abre: g, boca: g ? "mal" : "raya", cejas: 1, mira: g ? 0.4 : 0 }); if (!g) for (let i = 0; i < 3; i++) { const q = (t * 0.45 + i / 3) % 1; c.globalAlpha = 1 - q; texto(c, 230 - 60 * q, 1690 - 420 * q, "z", 70 + 50 * q, { color: "#fff" }); c.globalAlpha = 1; } coche(c, x, 1525 - 10 * Math.abs(Math.sin(t * 8)) + (g ? -40 * Math.sin(p.rango(t, DESPIERTA, DESPIERTA + 0.4) * 3.14) : 0), 0.56, t, { ang: g ? 0.08 * Math.sin(t * 20) : 0.03 * w, gira: t * 2, boca: g ? "o" : "raya", cejas: -0.7, miraY: 0.8 }); estallido(c, 540, 1500, 330, p.rango(t, DESPIERTA - 0.1, DESPIERTA + 0.2), "#ffe04a"); nieva(c, t); letrero(c, 540, 870, g ? "WHAT." : t > GRUÑE - 0.3 ? "grumpy ice" : "tiny moves", g ? 160 : 118, { fondo: g ? "#ff5c5c" : "#fff", color: g ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, g ? DESPIERTA - 0.1 : t > GRUÑE - 0.3 ? GRUÑE - 0.3 : f.desde + 0.2, (g ? DESPIERTA - 0.1 : t > GRUÑE - 0.3 ? GRUÑE - 0.3 : f.desde + 0.2) + 0.2)), ang: g ? 0.03 : -0.03 });
  });
}
