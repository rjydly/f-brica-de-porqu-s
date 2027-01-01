// «Send this to the friend whose dad tells the same joke every Sunday.» El padre de Bruno con una camiseta que dice HA; Bruno recita el chiste.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, texto, letrero, BRUNO, ABUELO } from "../comun.js";
const f = voz.frase(20);
export const empieza = "send@20", AMIC = f.en("friend"), MATEIX = f.en("same"), DIUM = f.en("Sunday");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffc48a", "#fbbb7e", 2060, "#c98a5a"); const n = t > MATEIX - 0.2; sombra(c, 740, 2126, 190); const h = gente(c, { ...ABUELO, pelo: "corto", gafas: false, barba: true, colorPelo: "#b08a5a", ropa: "#ff5c5c", franja: null }, { x: 740, suelo: 2120 - (n ? 12 * Math.abs(Math.sin(t * 8)) : 0), alto: 1000, pose: n ? "arriba" : "jarras", cara: "feliz", habla: true, t }); texto(c, h.pecho[0], h.pecho[1] + 70, "HA!", 110, { color: "#fff" }); sombra(c, 290, 2126, 160); gente(c, BRUNO, { x: 290, suelo: 2120, alto: 860, pose: "jarras", cara: n ? "enfado" : "normal", mira: 0.7, miraY: -0.3, giro: 0.02 * Math.sin(t * 3), t }); if (n) for (let i = 0; i < 4; i++) { const q = (t * 0.8 + i / 4) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, 900 - 520 * (i % 2) * 0.3 + 60 * Math.sin(i * 2), 1240 - 160 * q, "ha", 90 + 30 * q, { color: "#fff", contorno: "#1f1b3d", ang: 0.2 * Math.sin(i) }); c.globalAlpha = 1; } letrero(c, 540, 850, n ? "AGAIN?!" : "THIS friend", n ? 190 : 134, { fondo: n ? "#fff" : "#ffd23f", k: entra(t, n ? MATEIX - 0.1 : AMIC - 0.1), ang: -0.03 });
  });
}
