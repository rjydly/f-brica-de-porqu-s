// «It came out in 2005. In a press release. From a travel agency.» La maleta, bajo el foco del interrogatorio, suda; cae la nota de prensa de 2005 en la mesa; se le caen las gafas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { letrero, maleta, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "it@8", ANO = f.en("2005"), NOTA = f.en("press"), VIAJES = f.en("travel");
export function pinta(c, t) {
  const g = t > VIAJES - 0.1, w = 0.12 * Math.sin(t * 2.4), q = p.llega(p.rango(t, NOTA - 0.25, NOTA + 0.05));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [ANO, 1], [NOTA, 1.04], [VIAJES, 1.14], [f.hasta + 0.4, 1.18]])(t) }, () => {
    c.fillStyle = "#2f3358"; c.fillRect(-900, -900, 2900, 3700); c.save(); c.translate(540, 780); c.rotate(w); c.fillStyle = "rgba(255,240,170,0.28)"; p.poligono(c, [[-60, 200], [60, 200], [520, 1400], [-520, 1400]]); c.fill(); e.objeto(c, (c) => { e.pieza(c, (h) => { h.beginPath(); h.moveTo(-120, 220); h.quadraticCurveTo(-90, 90, 0, 90); h.quadraticCurveTo(90, 90, 120, 220); h.closePath(); }, "#5cc0a8"); }); c.restore(); maleta(c, 540, 1900, 1.25, t, { gafas: g ? 0 : 1, boca: g ? "o" : "raya", cejas: -0.9, suda: 1, mira: g ? 0 : 0.3, ang: g ? 0.01 * Math.sin(t * 40) : 0, brazos: [[-250, -30], [250, -30]] }); if (g) { const v = p.rango(t, VIAJES - 0.1, VIAJES + 0.5); c.save(); c.translate(540 + 260 * v, 1560 - 160 * Math.sin(v * 3.14) + 330 * v * v); c.rotate(2.5 * v); e.objeto(c, (c) => { for (const z of [-1, 1]) e.caja(c, z * 72 - 64, -40, 128, 88, 28, "#1f1b3d"); }); c.restore(); } e.objeto(c, (c) => e.caja(c, -100, 1860, 1280, 90, 20, "#8a5a34")); e.objeto(c, (c) => e.caja(c, 20, 1930, 1040, 400, 10, "#6f4526")); if (q > 0) { c.save(); c.translate(p.mezcla(-300, 260, q), 1850); c.rotate(-0.12); e.objeto(c, (c) => e.caja(c, -170, -130, 340, 250, 8, "#fff")); texto(c, 0, -62, "PRESS", 62, { color: "#e8334f" }); texto(c, 0, 4, "RELEASE", 58, { color: "#1f1b3d" }); texto(c, 0, 72, "2005", 54, { color: "#8a92ab" }); c.restore(); } letrero(c, 540, 1125, g ? "TRAVEL AGENCY" : t > NOTA - 0.2 ? "read this" : "2005", g ? 100 : 130, { fondo: g ? "#ff8a4c" : "#fff", k: p.rebota(p.rango(t, g ? VIAJES - 0.1 : t > NOTA - 0.2 ? NOTA - 0.2 : ANO - 0.2, (g ? VIAJES - 0.1 : t > NOTA - 0.2 ? NOTA - 0.2 : ANO - 0.2) + 0.2)), ang: -0.03 });
  });
}
