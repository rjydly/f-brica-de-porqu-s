// «Send this to the friend who screams when they see one bee.» Teo, subido a la silla con una zapatilla, grita; una abeja pequeñita con un paraguas lo saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, abeja, gente, fondo, sombra, texto } from "../comun.js";
const f = voz.frase(16);
export const empieza = "send@16", GRITA = f.en("screams"), UNA = f.en("one");
export function pinta(c, t) {
  const g = t > GRITA - 0.05, w = Math.sin(t * (g ? 24 : 7)), z = p.suaviza(p.rango(t, UNA - 0.3, UNA + 0.1)), x = 850 + 20 * Math.sin(t * 3), y = 1330 + 26 * Math.sin(t * 4);
  p.pantalla(c, { x: p.mezcla(540, 640, z), y: p.mezcla(1110, 1180, z), zoom: p.recorrido([[f.desde, 1.02], [GRITA, 1.1], [UNA, 1.3], [f.hasta + 0.6, 1.4]])(t) }, () => {
    fondo(c, "#ffd98a", "#ffd07a", 1780, "#c98a5c"); sombra(c, 400, 1936, 210); e.objeto(c, (c) => { c.save(); c.translate(400, 1930); c.rotate(g ? 0.02 * w : 0); for (const q of [-120, 120]) e.caja(c, q - 20, -260, 40, 260, 10, "#a8703c"); e.caja(c, -160, -290, 320, 50, 16, "#c98a52"); e.caja(c, -160, -560, 40, 290, 12, "#a8703c"); c.restore(); }); gente(c, TEO, { x: 400 + (g ? 5 * w : 0), suelo: 1650, alto: 800, pose: g ? "cabeza" : "tiembla", cara: g ? "grito" : "susto", mira: 1, giro: g ? 0.03 * w : 0.02 * w, t }); if (g) texto(c, 800, 930, "AAAAH!", 118 + 6 * w, { color: "#ff5c6c", contorno: "#fff", k: p.rebota(p.rango(t, GRITA - 0.05, GRITA + 0.12)), ang: -0.06 }); abeja(c, x, y, 0.62, t, { dir: -1, boca: "feliz", cejas: 0, mira: 0.6, extra: (c) => { c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(96, 30); c.quadraticCurveTo(150, 20, 160, -40 + 30 * Math.sin(t * 13)); c.stroke(); } }); if (z > 0.6) texto(c, 850, 1200 + 8 * Math.sin(t * 5), "hi :)", 92, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(z, 0.6, 1)) });
  });
}
