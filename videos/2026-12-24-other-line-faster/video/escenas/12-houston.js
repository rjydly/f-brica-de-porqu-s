// «In Houston, people hated waiting for their bags. So the airport moved the gates further away.» Pasajeros furiosos ante una cinta vacía; la puerta de embarque echa a correr con patas hacia el horizonte.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, SAMIR, polvo, rayas, sombra, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "in@12", ODIAN = f.en("hated"), HUYE = f.en("moved"), LEJOS = f.en("further");
export function pinta(c, t) {
  if (t < f.en("so") - 0.05) { p.pantalla(c, { x: 540 + (t > ODIAN ? 6 * Math.sin(t * 50) : 0), y: 1040, zoom: p.recorrido([[f.desde, 1.12], [ODIAN, 1.02], [f.en("bags") + 0.4, 1.1]])(t) }, () => {
    c.fillStyle = "#bfe0f5"; c.fillRect(-500, -400, 2100, 2800); c.fillStyle = "#d3ebfa"; for (let i = 0; i < 6; i++) c.fillRect(-140 + i * 240, 520, 200, 520); c.fillStyle = "#9fb3cc"; c.fillRect(-500, 1420, 2100, 1100);
    e.objeto(c, (c) => { e.caja(c, 250, 590, 580, 130, 26, "#23233f"); texto(c, 540, 658, "BAGGAGE", 92, { color: "#ffe05c" }); });
    const furia = t > ODIAN; [[110, IRIS], [390, SAMIR], [690, LOLA], [970, BRUNO]].forEach(([x, q], i) => { const s = furia ? 44 * Math.abs(Math.sin(t * 9 + i * 1.3)) : 0; e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1540 - s, alto: 760, quien: q, pose: furia ? "arriba" : "jarras", cara: furia ? "grito" : "enfado", mira: furia ? 0 : Math.sin(t * 3 + i), miraY: 0.5, tinte: furia ? ["#ff3b4e", 0.28] : undefined, t: t + i })); });
    e.objeto(c, (c) => { e.caja(c, -120, 1500, 1320, 190, 60, "#565c86"); c.save(); p.rectRedondo(c, -120, 1500, 1320, 90, 40); c.clip(); c.fillStyle = "#3a3f5e"; c.fillRect(-120, 1500, 1320, 90); c.fillStyle = "#565c86"; for (let i = 0; i < 16; i++) { const X = ((i * 100 + t * 260) % 1600) - 200; p.poligono(c, [[X, 1500], [X + 14, 1500], [X - 16, 1590], [X - 30, 1590]]); c.fill(); } c.restore(); });
    const X = -100 + 640 * (t - f.desde); c.save(); c.translate(X, 1500); c.rotate(X / 60); c.strokeStyle = "#b5854a"; c.lineWidth = 8; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(0, 0, 40, i * 1.05, i * 1.05 + 2.4); c.stroke(); c.beginPath(); c.arc(8, -6, 24, i, i + 2); c.stroke(); } c.restore();
  }); return; }
  // la puerta se levanta sobre dos patas y sale corriendo
  const u = p.rango(t, HUYE, f.hasta + 0.4), k = 1 / (1 + 7 * p.suaviza(u) ), H = 900, y = H + 860 * k, lev = p.rebota(p.rango(t, HUYE - 0.35, HUYE - 0.1)), x = 540 + 60 * Math.sin(t * 16) * k;
  e.cielo(c, { t }); c.fillStyle = "#8b95b5"; c.beginPath(); c.moveTo(-300, 1920); c.lineTo(500, H); c.lineTo(580, H); c.lineTo(1380, 1920); c.fill(); c.fillStyle = "#63b36a"; c.beginPath(); c.moveTo(-10, H); c.lineTo(500, H); c.lineTo(-300, 1920); c.lineTo(-10, 1930); c.moveTo(1090, H); c.lineTo(580, H); c.lineTo(1380, 1920); c.lineTo(1090, 1930); c.fill();
  c.fillStyle = "#fff"; for (let i = 0; i < 7; i++) { const q = ((i / 7 + (u > 0 ? t * 0.9 : 0)) % 1) ** 2.4, Y = H + 1020 * q; p.poligono(c, [[540 - 14 * q - 1, Y], [540 + 14 * q + 1, Y], [540 + 22 * q + 1, Y + 120 * q], [540 - 22 * q - 1, Y + 120 * q]]); c.fill(); }
  sombra(c, x, y, 260 * k); c.save(); c.translate(x, y - 110 * k * lev - 40 * k * Math.abs(Math.sin(t * 18)) * (u > 0 ? 1 : 0)); c.scale(k, k); c.rotate(u > 0 ? 0.08 * Math.sin(t * 16) : 0);
  if (lev > 0) for (const s of [-1, 1]) { const b = u > 0 ? Math.sin(t * 18 + (s > 0 ? Math.PI : 0)) : 0; c.strokeStyle = e.color.contorno; c.lineWidth = 40; c.lineCap = "round"; c.beginPath(); c.moveTo(s * 110, -10); c.lineTo(s * 110, 110 * lev - 60 * Math.max(0, b)); c.stroke(); e.caja(c, s * 110 - 40, 96 * lev - 60 * Math.max(0, b), 100, 46, 22, "#ff5c5c"); }
  e.objeto(c, (c) => { e.caja(c, -250, -720, 500, 720, 40, "#ffffff"); e.caja(c, -180, -470, 360, 470, 20, "#2f3350"); e.caja(c, -200, -680, 400, 170, 26, "#ffc93c"); texto(c, 0, -592, "GATE 7", 104); for (const s of [-1, 1]) { e.bola(c, s * 70, -300, 54, "#fff"); c.fillStyle = "#1f1b3d"; p.circulo(c, s * 70 + 8, -300 + (u > 0 ? -14 : 14), 24); c.fill(); } }); c.restore();
  if (u > 0) { polvo(c, 540, 1760, 420, p.rango(t, HUYE, HUYE + 0.7)); polvo(c, 540, 1760, 420, p.rango(t, HUYE, HUYE + 0.7), { dir: -1 }); }
  const g = p.rebota(p.rango(t, HUYE + 0.1, HUYE + 0.4)); [[200, SAMIR], [880, LOLA]].forEach(([X, q], i) => { if (g > 0) e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: 2600 - 560 * g, alto: 760, quien: q, pose: "cabeza", cara: "susto", mira: i ? -1 : 1, miraY: -0.5, t: t + i })); });
}
