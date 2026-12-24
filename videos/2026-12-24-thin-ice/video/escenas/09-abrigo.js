// «Keep your coat on. The air inside helps you float.» Teo va a quitarse el abrigo: prohibido. El abrigo se hincha de aire como un flotador y lo sube.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HIELO, TEO, burbuja, corte, gorro, nieve, prohibido, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "keep@8", QUIETO = f.en("on") - 0.05, HINCHA = f.en("air"), FLOTA = f.en("float");
export function pinta(c, t) {
  const h = p.rebota(p.rango(t, HINCHA - 0.05, HINCHA + 0.35)), sube = 70 * h + 60 * p.rebota(p.rango(t, FLOTA - 0.1, FLOTA + 0.2)), b = (8 + 10 * h) * Math.sin(t * 5), S = HIELO + 34 + 560 + b - sube, w = Math.sin(t * 11);
  p.pantalla(c, { x: 540, y: p.mezcla(1050, 1010, h), zoom: p.recorrido([[f.desde, 1.26], [HINCHA, 1.3], [HINCHA + 0.4, 1.16], [f.hasta + 0.4, 1.1]])(t) }, () => {
    corte(c, t, { hoyo: [230, 850], dentro: (c) => {
      e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540, suelo: S, alto: 960, quien: TEO, pose: "quieto", cara: t < QUIETO ? "duda" : h < 0.5 ? "susto" : "contento", mira: t < QUIETO ? 0.4 * w : 0, miraY: h < 0.5 ? 0.6 : 0, t, manoI: h > 0.3 ? [300, S - 480 + 20 * w] : [470, S - 440 + 14 * w], manoD: h > 0.3 ? [780, S - 480 - 20 * w] : [610, S - 440 - 14 * w] });
        if (h > 0.02) { const Y = S - 370; e.pieza(c, (g) => p.ovalo(g, 540, Y, 124 + 130 * h, 140 + 40 * h), TEO.ropa); c.save(); p.ovalo(c, 540, Y, 124 + 130 * h, 140 + 40 * h); c.clip(); c.fillStyle = TEO.franja; c.fillRect(200, Y + 20, 700, 46); const q = p.azar("aire"); for (let i = 0; i < 12; i++) burbuja(c, 540 + q.entre(-190, 190) * h + 12 * Math.sin(t * 6 + i), Y + q.entre(-120, 130) + 12 * Math.cos(t * 5 + i), q.entre(14, 34) * h); c.restore(); texto(c, 540, Y - 58, "AIR", 100, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, HINCHA + 0.05, HINCHA + 0.3)), ang: 0.05 * w }); }
        gorro(c, r); });
    } });
    prohibido(c, 540, S - 470, 140, t < HINCHA - 0.05 && t > QUIETO ? 1 + 0.9 * (1 - p.llega(p.rango(t, QUIETO, QUIETO + 0.16))) : 0);
  });
  nieve(c, t);
}
