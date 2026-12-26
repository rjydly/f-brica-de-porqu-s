// «Clothes stuck to the skin? Leave them there, and call for help.» Dos dedos van a tirar de un trozo de tela; una mano con guante de médico los para y saca el teléfono.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, fondo, entra, PIEL, texto, letrero, prohibido } from "../comun.js";
const f = voz.frase(15);
export const empieza = "clothes@15", PEGADA = f.en("stuck"), DEJA = f.en("leave"), LLAMA = f.en("call"), AYUDA = f.en("help");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [PEGADA, 1.06], [DEJA, 1.02], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.desde, PEGADA)), b = p.suaviza(p.rango(t, DEJA - 0.25, DEJA + 0.1)), n = t > LLAMA - 0.25; fondo(c, "#ffd6e6", "#ffcadf", 1980, "#ff9cc0"); if (!n) { e.objeto(c, (c) => { tira(c, [-200, 1700, 300, 1650, 900, 1720], 260, PIEL); e.pieza(c, (g) => p.poligonoRedondo(g, [[400, 1540], [700, 1550], [740, 1790], [560, 1840], [380, 1780]], 30), "#a06bff"); e.caja(c, 470, 1650, 170, 34, 6, "#ffd23f"); }); ojos(c, 560, 1700, 1.2, t, { boca: "o", cejas: -0.8, miraY: -0.9 }); const Y = p.mezcla(700, 1330, u) - 90 * b, q = 0.18 + 0.1 * Math.sin(t * 9); e.objeto(c, (c) => { c.save(); c.translate(600, Y); tira(c, [40, -700, 40, -200], 170, "#5cc0ff"); for (const s of [-1, 1]) tira(c, [s * 50, -110, s * 110, 20, s * (30 + 120 * q), 130], 62, "#ffd2b0"); e.caja(c, -90, -260, 220, 200, 80, "#ffd2b0"); c.restore(); }); prohibido(c, 560, 1500, 230, b > 0 ? p.rebota(b) : 0); if (t > DEJA - 0.2) letrero(c, 540, 850, "hands off", 136, { fondo: "#ff3b4e", color: "#fff", k: entra(t, DEJA - 0.2), ang: -0.03 }); return; }
    const k = p.rebota(p.rango(t, LLAMA - 0.25, LLAMA + 0.05)), z = t > AYUDA - 0.1 ? 0.05 * Math.sin(t * 40) : 0; c.save(); c.translate(540, 1540); c.scale(k, k); c.rotate(z); e.objeto(c, (c) => { e.caja(c, -250, -440, 500, 880, 70, "#23233f"); e.caja(c, -218, -390, 436, 780, 40, "#3fb85a"); }); ojos(c, 0, -140, 2.2, t, { boca: "o", cejas: 0.4 }); texto(c, 0, 190, "HELP", 150, { color: "#fff" }); c.restore(); c.strokeStyle = "#ff5c5c"; c.lineCap = "round"; c.lineWidth = 20; for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const v = (t * 1.6 + i / 3) % 1; c.globalAlpha = 1 - v; c.beginPath(); c.arc(540 + q * 230, 1500, 80 + 190 * v, q > 0 ? -0.7 : 2.44, q > 0 ? 0.7 : 3.84); c.stroke(); } c.globalAlpha = 1; letrero(c, 540, 850, "call for help", 116, { fondo: "#8fe05c", k: entra(t, LLAMA - 0.2), ang: 0.02 });
  });
}
