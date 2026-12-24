// «And tonight, sleep with your bedroom door closed. That’s the free trick.» Nora duerme como un tronco con el gato encima; al otro lado de la puerta, el humo llama con flores y nadie le abre.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, cuarto, gato, humo, puerta, texto } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", DUERME = f.en("sleep"), CERRADA = f.en("closed"), GRATIS = f.en("free");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, CERRADA - 0.4, CERRADA + 0.1)), w = Math.sin(t * 3), toc = Math.abs(Math.sin(t * 11)) * (t > CERRADA ? 1 : 0);
  p.pantalla(c, { x: p.mezcla(420, 1240, v), y: 1130, zoom: p.recorrido([[f.desde, 1.16], [DUERME, 1.08], [CERRADA, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    cuarto(c, t); c.fillStyle = "#6b5a78"; c.fillRect(1240, -1200, 1500, 3900); c.fillStyle = "#52435e"; c.fillRect(1240, 1700, 1500, 1500); e.objeto(c, (c) => { e.caja(c, 320, 700, 260, 300, 14, "#fff"); }); c.fillStyle = "#1c2050"; c.fillRect(342, 722, 216, 256); c.fillStyle = "#fff3c4"; p.circulo(c, 470, 800, 44); c.fill(); e.objeto(c, (c) => { e.caja(c, -120, 1230, 90, 640, 30, "#8a5a44"); e.caja(c, -80, 1580, 1040, 270, 50, "#6b7fe0"); e.caja(c, -50, 1500, 300, 130, 56, "#fff"); }); c.save(); c.translate(560, 1500); c.rotate(-Math.PI / 2); e.objeto(c, (c) => p.persona(c, e, { x: 0, suelo: 470, alto: 860, quien: NORA, pose: "quieto", cara: "dormido", t })); c.restore(); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(430, 1420 + 10 * w); g.quadraticCurveTo(700, 1340 + 16 * w, 980, 1470); g.lineTo(980, 1760); g.lineTo(430, 1760); g.closePath(); }, "#ff9ad0")); gato(c, 720, 1400 + 14 * w, 0.62, t); for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; texto(c, 250 + 90 * q, 1300 - 330 * q, "Z", 70 + 70 * q, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
    e.objeto(c, (c) => e.caja(c, 1190, 720, 100, 1060, 12, "#c98a52")); humo(c, 1620, 1240, 1.15, t, { boca: "mal", mira: -1, cejas: -0.7 }); for (const [col, W] of [["#1f1b3d", 104], ["#4a4a63", 82]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(1450, 1330); c.quadraticCurveTo(1390, 1290, 1360 - 26 * toc, 1220); c.stroke(); } if (t > CERRADA) for (let i = 0; i < 2; i++) { const q = (t * 3.5 + i / 2) % 1; texto(c, 1370, 1080 - 80 * q - i * 60, "KNOCK", 66, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q), ang: i ? 0.12 : -0.12 }); } if (t > GRATIS - 0.05) texto(c, 1240, 740, "FREE", 170, { color: "#7dffb0", contorno: "#1f1b3d", k: p.rebota(p.rango(t, GRATIS - 0.05, GRATIS + 0.14)), ang: -0.05 + 0.02 * Math.sin(t * 9) });
  });
}
