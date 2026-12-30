// «Send this to the friend who takes hide and seek way too seriously.» Samir, dentro de una lavadora de cartón, con casco y ramas; nadie lo busca ya.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, texto, letrero, SAMIR } from "../comun.js";
const f = voz.frase(19);
export const empieza = "send@19", AMIC = f.en("friend"), SERIO = f.en("seriously");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fd6a8", "#84cc9d", 1980, "#5aa878"); const h = 5 * Math.sin(t * 9); sombra(c, 540, 2090, 330); gente(c, { ...SAMIR, gorro: "casco", colorGorro: "#2fae6b" }, { x: 540, suelo: 2300, alto: 1000, pose: "quieto", cara: t > SERIO - 0.2 ? "listo" : "normal", mira: Math.sin(t * 2.2), t }); for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { c.save(); c.translate(540 + q * (90 + i * 34), 1330 + i * 20); c.rotate(q * (0.3 + i * 0.35) + 0.04 * Math.sin(t * 5 + i)); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 0, -70, 26, 76), "#3f9a5a")); c.restore(); } e.objeto(c, (c) => { e.caja(c, 230 + h, 1680, 620, 420, 14, "#c98a5a"); e.caja(c, 230 + h, 1680, 620, 90, 14, "#b5784a"); }); p.circulo(c, 540 + h, 1935, 120); c.fillStyle = "#8fc3ff"; c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.stroke(); texto(c, 360 + h, 1726, "washer", 60); letrero(c, 540, 850, t > SERIO - 0.35 ? "WAY too serious" : "THIS friend", t > SERIO - 0.35 ? 110 : 134, { fondo: t > SERIO - 0.35 ? "#ffd23f" : "#fff", k: entra(t, t > SERIO - 0.35 ? SERIO - 0.25 : AMIC - 0.1), ang: -0.03 });
  });
}
