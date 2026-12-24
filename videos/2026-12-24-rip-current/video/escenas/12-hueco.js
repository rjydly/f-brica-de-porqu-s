// «And before you go in, look at the waves. That calm, dark gap where nothing breaks? That is the river.» Teo en la arena; el hueco liso entre dos zonas de espuma se ilumina.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ARENA, ARENA2, MAR2, MAR3, TEO, agua, sombra } from "../comun.js";
const f16 = voz.frase(16), f17 = voz.frase(17);
export const empieza = "and@16", HUECO = f17.en("gap"), MARCA = f17.en("nothing"), RIO = f17.en("river");
// El mar de frente desde la arena: olas que rompen a los lados y un pasillo liso en medio.
export function marDeFrente(c, t, { luz = 0, corre = 0, orilla = 1290 } = {}) {
  e.cielo(c, { tiempo: "despejado", t });
  c.fillStyle = "#2f7fd0"; c.fillRect(-600, 760, 2300, 900); c.fillStyle = MAR2; c.fillRect(-600, 900, 2300, 800); c.fillStyle = MAR3; c.fillRect(-600, 1120, 2300, 600);
  const hueco = (g, m = 0, lados = false) => { g.beginPath(); const o = (y) => 9 * Math.sin(y / 42 + t * 1.4), an = (y) => 62 + 150 * ((y - 770) / 520) ** 1.5; g.moveTo(580 - an(770) - m, 770); for (let y = 770; y <= orilla + 20; y += 20) g.lineTo(580 - an(y) - m + o(y), y); if (lados) g.moveTo(580 + an(orilla + 10) + m + o(orilla + 100), orilla + 10); for (let y = orilla + 10; y >= 770; y -= 20) g.lineTo(580 + an(y) + m + o(y + 90), y); if (!lados) g.closePath(); };
  hueco(c); { const g = c.createLinearGradient(0, 770, 0, 1010); g.addColorStop(0, "rgba(21,92,166,0)"); g.addColorStop(1, "#155ca6"); c.fillStyle = g; c.fill(); }
  c.save(); hueco(c); c.clip(); c.strokeStyle = "rgba(143,208,255,0.55)"; c.lineCap = "round"; for (let i = 0; i < 8; i++) { const v = (i * 0.13 + 1 - (t * 0.05) % 1) % 1, y = 790 + v * 480; c.lineWidth = 4 + 5 * v; c.beginPath(); c.moveTo(540 - 40 * v + 30 * Math.sin(i * 3), y); c.lineTo(620 + 20 * Math.sin(i * 5), y); c.stroke(); }
  if (corre > 0) for (let i = 0; i < 6; i++) { const u = (t * 0.7 + i / 6) % 1, y = orilla - u * 500, s = 1 - 0.62 * u; c.globalAlpha = corre * Math.sin(u * Math.PI); c.beginPath(); c.moveTo(582 - 52 * s, y + 30 * s); c.lineTo(582, y - 22 * s); c.lineTo(582 + 52 * s, y + 30 * s); c.strokeStyle = "#ffffff"; c.lineWidth = 26 * s; c.lineJoin = "round"; c.stroke(); } c.restore();
  // las olas de los lados: suben, rompen y llegan
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = (t * 0.2 + i / 4 + (s > 0 ? 0.12 : 0)) % 1, y = 800 + u * (orilla - 790), a = Math.sin(Math.min(1, u * 1.1) * Math.PI), borde = (yy) => 580 + s * (90 + 130 * ((yy - 770) / 520) ** 1.6), h = 20 + 62 * u;
    c.save(); c.globalAlpha = Math.min(1, a * 1.4); c.fillStyle = "#ffffff"; c.beginPath(); const x0 = borde(y); for (let X = 0; X < 760; X += 40) { const x = x0 + s * X; c.moveTo(x + h, y); c.arc(x, y + 6 * Math.sin(X / 50 + i), h * (0.55 + 0.22 * Math.sin(X * 0.31 + i * 2 + t * 5)), 0, Math.PI * 2); } c.fill(); c.fillStyle = "#cfe9ff"; c.beginPath(); for (let X = 0; X < 760; X += 80) { const x = x0 + s * (X + 20); c.moveTo(x + h * 0.4, y + h * 0.3); c.arc(x, y + h * 0.3, h * 0.24, 0, Math.PI * 2); } c.fill(); c.restore(); }
  c.fillStyle = "#e8bd74"; c.beginPath(); c.moveTo(-600, 2600); for (let x = -600; x <= 1700; x += 30) c.lineTo(x, orilla + 14 * Math.sin(x / 120 + t)); c.lineTo(1700, 2600); c.fill();
  c.fillStyle = ARENA; c.beginPath(); c.moveTo(-600, 2600); for (let x = -600; x <= 1700; x += 30) c.lineTo(x, orilla + 66 + 12 * Math.sin(x / 160 + 1)); c.lineTo(1700, 2600); c.fill();
  c.fillStyle = ARENA2; for (let i = 0; i < 26; i++) { p.ovalo(c, (i * 197) % 1080, orilla + 130 + ((i * 83) % 420), 13, 6); c.fill(); }
  if (luz > 0) { c.save(); c.globalAlpha = luz; hueco(c, 12, true); c.lineJoin = "round"; c.setLineDash([60, 34]); c.lineDashOffset = -t * 60; for (const [col, w] of [[e.color.contorno, 26], ["#ffc93c", 14]]) { c.strokeStyle = col; c.lineWidth = w; c.stroke(); } c.restore(); }
}
export function pinta(c, t) {
  const z = p.recorrido([[f16.desde, 1], [f16.hasta, 1.04], [HUECO + 0.5, 1.42], [f17.hasta + 0.3, 1.5]])(t), u = p.rango(z, 1.04, 1.42);
  p.pantalla(c, { x: p.mezcla(540, 575, u), y: p.mezcla(960, 1000, u), zoom: z }, () => {
    marDeFrente(c, t, { luz: p.rango(t, MARCA - 0.1, MARCA + 0.25), corre: p.rango(t, RIO - 0.35, RIO + 0.1) });
    const x = p.recorrido([[f16.desde, 190], [f16.hasta, 215], [HUECO, 40], [HUECO + 0.5, -120]])(t);
    sombra(c, x, 1652, 170);
    e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1650, alto: 900, quien: TEO, pose: "senala", cara: "listo", mira: 1, miraY: -0.3, t }));
  });
}
