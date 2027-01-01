// «You wake up next to a T. rex. And you only have one advantage.» Nora en la cama; al lado, bajo la misma manta, el T. rex ronca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, NO, habitacio, llitGran, capRex, texto, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, REX = f.en("rex"), UNA = f.en("one"), AVAN = f.en("advantage");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.05], [UNA, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > 0.45; habitacio(c, t); llitGran(c, t, { yM: 1880 + 8 * Math.sin(t * 2) }, (c) => { capRex(c, 760, 1680, 0.94, t, { boca: 0.35 + 0.35 * Math.sin(t * 2.2), ulls: "tancats" }); gente(c, NO, { x: 250, suelo: 2320, alto: 880, pose: t > UNA - 0.2 ? "piensa" : n ? "boca" : "quieto", cara: n ? (t > UNA ? "duda" : "susto") : "dormido", mira: n ? 0.9 : 0, giro: n ? 0.01 * Math.sin(t * 24) : 0, t }); }); for (let i = 0; i < 3; i++) { const q = (t * 0.55 + i / 3) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, 480 - 50 * q, 1500 - 320 * q, "Z", 90 + 80 * q, { color: "#fff", contorno: "#1f1b3d", ang: -0.2 }); c.globalAlpha = 1; } letrero(c, 540, 850, t > UNA - 0.2 ? "ONE advantage" : "a T. REX?!", t > UNA - 0.2 ? 126 : 176, { fondo: t > UNA - 0.2 ? "#8fe05c" : "#ff3b4e", color: t > UNA - 0.2 ? undefined : "#fff", k: entra(t, t > UNA - 0.2 ? UNA - 0.15 : 0.5), ang: -0.03 });
  });
}
