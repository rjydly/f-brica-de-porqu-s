// «Not hay. Hay gets soggy too. Straw pushes the water away, and the cat can dig right in.» El heno mojado se hunde; en la paja el agua rebota y el gato se mete dentro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, gatCap, gatet, palla, texto, prohibido, rot } from "../comun.js";
const f = voz.frase(8);
export const empieza = "not@8", FENC = f.en("hay"), XOP = f.en("soggy"), FORA = f.en("away"), CAVA = f.en("dig");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAVA - 0.2, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#7fb8e8", "#78b0e0", 2000, "#5f86b8"); const n = t > f.en("straw") - 0.1, m = t > CAVA - 0.2, a = p.rango(t, XOP - 0.5, XOP + 0.2), X = m ? 540 : 790, k = m ? 1.5 : 1;
    if (!m) { c.fillStyle = "rgba(70,110,190," + 0.6 * a + ")"; p.ovalo(c, 280, 2040, 270, 44); c.fill(); palla(c, 280, 2040, 420 + 50 * a, 330 - 150 * a, t, { col: p.mezclaColor("#8fc95a", "#5a7a4a", a), fosc: "#4a7a34", semilla: "fenc" }); c.strokeStyle = "#fff"; c.lineWidth = 12; c.setLineDash([40, 30]); c.beginPath(); c.moveTo(540, 1180); c.lineTo(540, 2100); c.stroke(); c.setLineDash([]); texto(c, 280, 2110, "HAY", 90, { color: "#fff", contorno: "#1f1b3d" }); }
    if (m) { const u = p.llega(p.rango(t, CAVA - 0.2, CAVA + 0.25)), z = t > CAVA + 0.3; if (!z) { c.save(); c.translate(540 + 10 * Math.sin(t * 18) * u, p.mezcla(1040, 1470, u)); c.rotate(3.14 * 0.96); gatet(c, 0, 0, 1.05, t, {}); c.restore(); } palla(c, 540, 2080, 820, 560, t); if (z) { const q = p.rebota(p.rango(t, CAVA + 0.3, CAVA + 0.5)); gatCap(c, 540, 1705 + 120 * (1 - q), 1.7 * q, t, { boca: "feliz", cierra: t > CAVA + 1 ? 1 : 0 }); palla(c, 540, 2090, 700, 230, t, { semilla: "davant" }); } }
    else { palla(c, 790, 2040, 440, 350, t); texto(c, 790, 2110, "STRAW", 90, { color: "#ffd23f", contorno: "#1f1b3d" }); }
    if (!m) for (const [cx, sec] of [[280, 0], [790, 1]]) { for (let i = 0; i < 8; i++) { const q = (t * 1.3 + i * 0.317) % 1, x = cx - 170 + i * 48, top = sec ? 1720 + Math.abs(i - 3.5) * 32 : 1790 + 90 * a; let x1 = x, y = p.mezcla(1230, top, Math.min(1, q / 0.62)), al = 1; if (q > 0.62) { const z = (q - 0.62) / 0.38; if (!sec) al = 0; else { x1 = x + (i < 4 ? -1 : 1) * 120 * z; y = top - 260 * z * (1 - z) * 1.6 + 120 * z * z; al = 1 - z; } } c.save(); c.globalAlpha *= al; e.pieza(c, (g) => p.gota(g, x1, y, 20), "#4c8dff", { grosor: 5 }); c.restore(); } e.objeto(c, (c) => e.pieza(c, (g) => p.nube(g, cx, 1180, 360, 170), "#eef3ff")); }
    if (!n && a > 0) prohibido(c, 280, 1880, 130, entra(t, XOP)); rot(c, t, [[FENC - 0.1, "NOT hay", "#ff3b4e", "#fff"], [XOP - 0.1, "SOGGY", "#8fc95a"], [f.en("straw") - 0.1, "STRAW stays dry", "#ffd23f"], [CAVA - 0.15, "dig IN!", "#8fe05c"]], { y: 850 });
  });
}
