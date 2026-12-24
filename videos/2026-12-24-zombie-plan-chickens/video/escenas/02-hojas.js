// «It has six phases, and a page that says it’s not a joke.» La carpeta se despliega como un acordeón, 1, 2, 3... 6; en la última, NOT A JOKE, y la cara del general, muy seria, pegada a ella.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { general, polvo, sala, texto, tiembla } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it@2", SEIS = f.en("six"), PAGINA = f.en("page"), BROMA = f.en("joke"), HOJAS = [0, 1, 2, 3, 4, 5].map((i) => f.desde - 0.25 + i * ((SEIS + 0.7 - f.desde) / 6));
const COL = ["#ff8fa3", "#ffd23c", "#7dffb0", "#8fd6ff", "#c9a0ff", "#ff9d6b"];
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, PAGINA - 0.35, PAGINA + 0.1)), w = Math.sin(t * 9), k = p.rebota(p.rango(t, BROMA - 0.3, BROMA - 0.08)), [a, b] = tiembla(t, BROMA - 0.3, 0.3, 24);
  p.pantalla(c, { x: 540 + a, y: 1060 + b, zoom: p.recorrido([[f.desde, 1], [SEIS + 0.4, 1.08], [PAGINA, 1], [f.hasta + 0.5, 1.14]])(t) }, () => {
    sala(c, t, { mapa: 0 }); if (v < 1) e.objeto(c, (c) => { c.save(); c.translate(-1300 * v, 0); HOJAS.forEach((T, i) => { const q = p.rebota(p.rango(t, T, T + 0.2)); if (q <= 0) return; const x = 60 + (i % 3) * 330, y = 700 + Math.floor(i / 3) * 440; c.save(); c.translate(x + 150, y + 200); c.rotate(0.03 * Math.sin(t * 7 + i)); c.scale(q, 1); e.caja(c, -150, -190, 300, 390, 16, COL[i]); texto(c, 0, 0, String(i + 1), 240, { color: "#ffffff", contorno: "#1f1b3d" }); c.restore(); }); c.restore(); });
    if (v > 0) { const X = 1300 * (1 - v); general(c, { x: 540 + X, suelo: 2150, alto: 1250, pose: "quieto", cara: "enfado", t, giro: 0.02 * w, manoI: [250 + X, 1560], manoD: [830 + X, 1560] }); e.objeto(c, (c) => { c.save(); c.translate(540 + X, 1610 + 5 * w); c.rotate(0.012 * w); e.caja(c, -330, -230, 660, 520, 14, "#fffdf2"); c.fillStyle = "#c9c4b0"; for (let i = 0; i < 3; i++) c.fillRect(-270, -170 + i * 40, 540 - i * 90, 14); if (k > 0) { c.save(); c.rotate(-0.07); c.scale(k, k); c.strokeStyle = "#d8283c"; c.lineWidth = 16; c.strokeRect(-280, -20, 560, 230); texto(c, 0, 46, "NOT", 110, { color: "#d8283c" }); texto(c, 0, 146, "A JOKE", 120, { color: "#d8283c" }); c.restore(); } c.restore(); }); }
  });
}
