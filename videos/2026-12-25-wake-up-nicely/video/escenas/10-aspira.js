// «Send this to the person who wakes you up with the vacuum cleaner.» La aspiradora, con cara de volcán, entra rugiendo; Lola, tan contenta; Bruno salta en la cama.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, PIJAMA, anillos, cama, cuarto, gente, letrero, ojos, ronca, sombra, texto, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "send@10", DESPIERTA = f.en("wakes"), ASPIRA = f.en("vacuum");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("person") - 0.1, DESPIERTA + 0.3)), g = t > DESPIERTA, dx = g ? 7 * Math.sin(t * 57) : 0, w = Math.sin(t * 9), x = p.mezcla(1420, 640, u) + 40 * Math.sin(t * 4) * u;
  p.pantalla(c, { x: 540 + dx, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [DESPIERTA, 1], [ASPIRA, 1.03], [f.hasta + 0.6, 1.1]])(t) }, () => {
    cuarto(c, t, { luz: 1 }); cama(c, PIJAMA, t, { x: 290, s: 0.9, y: g ? -20 * Math.abs(w) : 0, cara: g ? "grito" : "dormido", mira: 0.9, giro: g ? 0.03 * Math.sin(t * 40) : 0 }); if (!g) ronca(c, 400, 1330, t, texto); else anillos(c, x, 1850, t, DESPIERTA, { n: 14, cada: 0.22, v: 700, col: "#ffd0a0" }); if (u > 0) { sombra(c, x + 290, 2030, 150); const r = gente(c, LOLA, { x: x + 300, suelo: 2025, alto: 860, pose: "empuja", cara: "contento", mira: -0.6, giro: 0.03 * w, t, manoI: [x + 170, 1640], manoD: [x + 200, 1690] }); tira(c, [r.manoI[0], r.manoI[1], x + 90, 1790, x + 40, 1900], 34, "#5c6480"); e.objeto(c, (c) => { c.save(); c.translate(x, 2010); e.caja(c, -200, -70, 400, 90, 30, "#5c6480"); e.pieza(c, (h) => { h.beginPath(); h.moveTo(-160, -60); h.quadraticCurveTo(-120, -300, 0, -300); h.quadraticCurveTo(120, -300, 160, -60); h.closePath(); }, "#ff5c4f"); for (let i = 0; i < 3; i++) { const q = (t * 2 + i / 3) % 1; e.bola(c, -20 + 30 * i, -310 - 130 * q, 18 + 26 * q, "#c9c4d8"); } c.restore(); }); ojos(c, x, 1850, 1.1, t, { boca: "risa", cejas: 0.9, mira: -0.6 }); } if (t > ASPIRA - 0.2) letrero(c, 540, 860, "VRRRRR", 140, { fondo: "#ff5c4f", color: "#fff", k: p.rebota(p.rango(t, ASPIRA - 0.2, ASPIRA)), ang: 0.03 * Math.sin(t * 30) });
  });
}
