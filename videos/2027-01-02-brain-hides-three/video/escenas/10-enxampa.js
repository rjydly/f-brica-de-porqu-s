// «Your eyes are moving. And you can't catch them. Not even once.» Lola se acerca de golpe al espejo; su reflejo, inocente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, bany, mirall, sombra, texto, rot, LOLA } from "../comun.js";
const f = voz.frase(10);
export const empieza = "your@10", MOUEN = f.en("moving"), NO = f.en("can't"), UNA = f.en("once");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [UNA, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    bany(c, t); c.fillStyle = "#8ac6c0"; c.fillRect(-900, 2030, 2900, 1200); const n = t > NO - 0.1, k = n ? p.rebota(p.rango(t, NO - 0.1, NO + 0.15)) : 0, d = 70 * k + 8 * Math.sin(t * 3), X = 260 + d, CA = t > UNA - 0.1 ? "enfado" : n ? "duda" : "normal", PO = ["quieto", "jarras", p.rango(t, NO - 0.1, NO + 0.2)]; mirall(c, 620, 1040, 390, 980, (c) => { gente(c, { ...LOLA }, { x: 850 - d, suelo: 2000, alto: 800, pose: PO, cara: CA, mira: -0.9, t }); });
    sombra(c, X, 2106, 170); gente(c, { ...LOLA }, { x: X, suelo: 2100, alto: 880, pose: PO, cara: CA, mira: 0.9, giro: 0.03 * k, t }); if (n) for (let i = 0; i < 2; i++) texto(c, 150 + 110 * i, 1120 + 12 * Math.sin(t * 5 + i), "?", 130, { color: "#ffd23f", contorno: "#1f1b3d", k: entra(t, NO + i * 0.12), ang: 0.15 * Math.sin(t * 3 + i) });
    rot(c, t, [[f.desde + 0.1, "they're MOVING"], [NO - 0.1, "can't CATCH them", "#ff3b4e", "#fff"], [UNA - 0.15, "NOT ONCE", "#ffd23f"]]);
  });
}
