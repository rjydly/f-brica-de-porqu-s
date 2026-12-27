// «Your muscles run on tiny electric orders. And the wall is shouting.» El cerebro susurra por teléfono; el enchufe grita por un megáfono y lo despeina todo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, cerebro, movil, endoll, texto, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "your@5", ORDRES = f.en("orders"), PARET = f.en("wall"), CRIDA = f.en("shouting");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [ORDRES, 1.06], [f.en('and') - 0.05, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { rayos(c, t, "#c8d4ff", "#bccaff", 1500); const b = 14 * w; cerebro(c, 480, 1620 + b, 270, t, { boca: "o", cejas: -0.2, mira: 0.8, cierra: Math.sin(t * 3) > 0.7 ? 1 : 0, brazos: [[-1.35, 0.9], [1.1, 0.35]] }); movil(c, 800, 1690 + b, 0.5, t, { ang: 0.15 }); for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; texto(c, 650 + 250 * q, 1480 - 220 * q, "bzz", 40 + 30 * q, { color: "rgba(58,68,104," + (1 - q) + ")" }); } letrero(c, 540, 850, "psst... close", 116, { k: entra(t, ORDRES - 0.5), ang: 0.02 }); return; } const k = Math.max(0, Math.sin(t * 9)), z = 8 * Math.sin(t * 50); rayos(c, t * 3, "#ff8a7a", "#ff7b6a", 1500); endoll(c, 330 + z, 1660, 1.35, t, { boca: "o", cejas: 0.95, mira: 0.8, ang: -0.05 + 0.04 * k }); e.objeto(c, (c) => { c.save(); c.translate(540 + z, 1760); c.rotate(-0.14); c.scale(1 + 0.08 * k, 1 + 0.08 * k); e.pieza(c, (g) => p.poligonoRedondo(g, [[-60, -50], [260, -190], [260, 190], [-60, 50]], 14), "#ffd23f"); e.caja(c, 240, -205, 44, 410, 20, "#fff"); c.restore(); }); c.strokeStyle = "#fff"; c.lineCap = "round"; c.lineWidth = 22; for (let i = 0; i < 3; i++) { const q = (t * 2.2 + i / 3) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.arc(820, 1720, 90 + 260 * q, -0.75, 0.55); c.stroke(); } c.globalAlpha = 1; letrero(c, 540, 880, "CLOOOSE!!!", 164, { fondo: "#ff3b4e", color: "#fff", k: entra(t, CRIDA - 0.3) * (1 + 0.05 * k), ang: -0.04 });
  });
}
