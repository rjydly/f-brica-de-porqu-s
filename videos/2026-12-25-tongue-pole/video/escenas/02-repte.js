// «How did you get here? It doesn’t matter. Somebody said, I dare you.» Rebobinado: Bruno y Lola, muy serios, señalan la farola; Teo saca la lengua como un héroe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, LOL, TEU, bocadillo, calle, farola, gente, lengua, letrero, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "how@2", RETO = f.en("dare");
export function pinta(c, t) {
  const g = t > f.en("somebody") - 0.12, w = Math.sin(t * 5), u = p.suaviza(p.rango(t, RETO, f.hasta + 0.3));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [f.en("matter"), 1], [RETO, 1.02], [f.hasta + 0.4, 1.06]])(t) }, () => {
    calle(c, t); if (!g) { sombra(c, 800, 2004, 150); farola(c, 800, 2000, 1.1, t, { boca: "raya", mira: -0.8, cejas: 0.5 }); sombra(c, 400, 2004, 170); const r = gente(c, TEU, { x: 400, suelo: 2000, alto: 900, pose: "piensa", cara: "duda", mira: 0, giro: 0.04 * w, t }); void r; c.fillStyle = "rgba(20,20,60,0.25)"; for (let i = 0; i < 5; i++) c.fillRect(-900, 700 + ((i * 330 - t * 900) % 1650 + 1650) % 1650, 2900, 12); letrero(c, 540, 870, "<< rewind", 118, { fondo: "#2b2a45", color: "#fff", k: p.rebota(p.rango(t, f.desde + 0.1, f.desde + 0.3)), ang: 0 }); return; } sombra(c, 210, 2004, 130); gente(c, BRU, { x: 210, suelo: 2000, alto: 820, pose: "senala", cara: "listo", mira: 0.8, giro: 0.03 * w, t }); sombra(c, 420, 2044, 130); gente(c, LOL, { x: 420, suelo: 2040, alto: 760, pose: "senala", cara: "enfado", mira: 0.8, giro: -0.03 * w, t }); farola(c, 930, 2000, 1.02, t, { boca: "o", cejas: -0.8, mira: -0.8 }); sombra(c, 690, 2004, 130); const r = gente(c, TEU, { x: 690, suelo: 2000, alto: 800, pose: "jarras", cara: "feliz", mira: 0.8, giro: 0.12 * u, t }); if (u > 0.1) lengua(c, r.boca[0] + 6, r.boca[1] + 10, r.boca[0] + 10 + 90 * u, r.boca[1] + 26, { w: 34 }); bocadillo(c, 460, 880, "I dare you", 116, p.rebota(p.rango(t, RETO - 0.25, RETO - 0.05)), { ang: -0.03, lado: -1 });
  });
}
