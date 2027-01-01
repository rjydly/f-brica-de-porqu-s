// «Send this to the friend who says, I could totally jump that.» Samir, en la silla, con pose de héroe; su amiga lo sujeta del abrigo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, neu, serra, cable, cadira, esquis, letrero, NORA, SAMIR } from "../comun.js";
const f = voz.frase(20);
export const empieza = "send@20", AMIC = f.en("friend"), TOTAL = f.en("totally"), SALTA = f.en("jump");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 2, y: 2010 }); const n = t > TOTAL - 0.2; cable(c, 540, 1010); cadira(c, 540, 1010, 1, t, { barra: 0.02 }, (c) => { gente(c, { ...SAMIR, ropa: "#8a5cff", franja: "#ffd23f" }, { x: -150, suelo: 190, alto: 680, pose: n ? "jarras" : "quieto", cara: n ? "listo" : "normal", habla: n, miraY: n ? -0.2 : 0.7, giro: 0.03 * Math.sin(t * 4), t }); esquis(c, -150, 190, 0.9, t, 0); gente(c, { ...NORA, gorro: "lana", colorGorro: "#ff9ec2" }, { x: 160, suelo: 190, alto: 620, pose: "quieto", cara: n ? "enfado" : "duda", mira: -0.7, t, manoI: [30, -40] }); esquis(c, 160, 190, 0.9, t, 1); }); neu(c, t, 12); letrero(c, 540, 850, n ? (t > SALTA - 0.15 ? "sit. DOWN." : "I could TOTALLY...") : "THIS friend", n ? (t > SALTA - 0.15 ? 166 : 92) : 134, { fondo: n ? (t > SALTA - 0.15 ? "#ff3b4e" : "#fff") : "#ffd23f", color: n && t > SALTA - 0.15 ? "#fff" : undefined, k: entra(t, n ? (t > SALTA - 0.15 ? SALTA - 0.1 : TOTAL - 0.15) : AMIC - 0.1), ang: -0.03 });
  });
}
