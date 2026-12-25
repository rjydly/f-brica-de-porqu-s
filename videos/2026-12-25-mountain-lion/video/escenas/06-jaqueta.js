// «Stand tall. Open your jacket. Arms up. You just gained a hundred pounds.» Nora se estira, abre la chaqueta como un murciélago y su sombra se hace enorme; el puma, cada vez más pequeño.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA2, alas, gente, letrero, monte, puma, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "stand@6", CHAQUETA = f.en("jacket"), BRAZOS = f.en("arms"), LIBRAS = f.en("pounds");
export function pinta(c, t) {
  const a = p.llega(p.rango(t, f.desde, f.desde + 0.5)), j = p.rebota(p.rango(t, CHAQUETA - 0.25, CHAQUETA + 0.05)), b = t > BRAZOS - 0.1, k = p.suaviza(p.rango(t, BRAZOS, LIBRAS)), w = Math.sin(t * 5), H = 840 + 120 * a;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [CHAQUETA, 1.03], [BRAZOS, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    monte(c, t); if (k > 0) { c.save(); c.globalAlpha = 0.32; c.fillStyle = "#5a2a4a"; const s = 0.7 + 0.5 * k; c.translate(640, 1980); c.scale(s, s); p.circulo(c, 0, -820, 170); c.fill(); p.poligono(c, [[-120, 0], [-230, -560], [-470 - 20 * w, -960], [-380, -1010], [-120, -690], [120, -690], [380, -1010], [470 + 20 * w, -960], [230, -560], [120, 0]]); c.fill(); c.restore(); } const m = 1 - 0.32 * k; sombra(c, 170, 1990, 230 * m); puma(c, 150, 1980, 0.78 * m, t, { boca: k > 0.4 ? "o" : "raya", cejas: k > 0.3 ? -0.9 : 0.3, orejas: k, baja: 0.7 * k, miraX: 0.7, miraY: -0.6 }); sombra(c, 670, 1996, 190); const op = { x: 670, suelo: 1990, alto: H, pose: b ? "arriba" : "quieto", cara: "enfado", mira: -0.7, giro: 0.02 * w, t, ...(!b && j > 0 ? { manoI: [670 - 210 * j - 40, 1560], manoD: [670 + 210 * j + 40, 1560] } : {}) }; if (j > 0.05) { const r = gente(c, NORA2, op); alas(c, r, t); } gente(c, NORA2, op); if (t > LIBRAS - 0.5) letrero(c, 540, 850, "+100 lb", 140, { fondo: "#ff7a3d", color: "#fff", k: p.rebota(p.rango(t, LIBRAS - 0.5, LIBRAS - 0.3)), ang: -0.04 });
  });
}
