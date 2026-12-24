// «So you roll. Like a sausage. Away from the hole.» Desde arriba: Teo rueda sobre el hielo con una salchicha de verdad rodando a su lado, y el agujero se queda atrás.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, gorro, nieve, polvo } from "../comun.js";
const f = voz.frase(12);
export const empieza = "so@12", RUEDA = f.en("roll"), SALCHI = f.en("sausage"), LEJOS = f.en("away");
export function pinta(c, t) {
  const g = Math.max(0, t - RUEDA + 0.1), a = g * 8.2, av = g * 460, y = p.mezcla(1120, 1000, p.rango(t, f.desde, f.hasta)), cz = Math.cos(a), hy = 1560 + av;
  p.pantalla(c, { x: 540, y: 1010, zoom: p.recorrido([[f.desde, 1.12], [SALCHI, 1], [f.hasta + 0.3, 1.04]])(t) }, () => {
    c.fillStyle = "#dff2ff"; c.fillRect(-500, -500, 2100, 2900); const r = p.azar("vetas"); c.lineCap = "round"; for (let i = 0; i < 26; i++) { const X = r.entre(-300, 1380), Y = ((r() * 2600 + av) % 2600) - 400, L = r.entre(60, 260); c.strokeStyle = i % 2 ? "#ffffff" : "#b9dcf5"; c.lineWidth = r.entre(6, 18); c.beginPath(); c.moveTo(X, Y); c.lineTo(X + L, Y - L * 0.35); c.stroke(); }
    if (hy < 2500) { e.pieza(c, (q) => p.estrella(q, 540, hy + 160, 13, 420, 340, 0.2), "#1f5fae"); c.strokeStyle = "rgba(255,255,255,0.6)"; c.lineWidth = 10; for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; c.beginPath(); p.circulo(c, 540, hy + 160, 60 + 240 * u); c.stroke(); } }
    c.strokeStyle = "rgba(140,185,225,0.75)"; c.lineWidth = 26; for (let i = 1; i < 9; i++) { const Y = y + i * 120 + ((av * 1) % 120); if (Y < hy - 200 && i * 120 < av) { c.beginPath(); c.moveTo(150, Y); c.lineTo(930, Y); c.stroke(); } }
    c.fillStyle = "rgba(31,27,61,0.2)"; p.ovalo(c, 540, y + 40, 430, 110); c.fill();
    // Teo tumbado de lado a lado: la anchura es el coseno, y por detrás solo se ve pelo y abrigo
    c.save(); c.translate(540, y); c.rotate(-Math.PI / 2 + 0.06 * Math.sin(a)); const s = 0.42 + 0.58 * Math.abs(cz); c.scale(s, 1); e.objeto(c, (c) => { const q = p.persona(c, e, { x: 0, suelo: 420, alto: 880, quien: TEO, pose: "quieto", cara: Math.floor(a / 6.283) % 2 ? "contento" : "dolor", t: 0, manoI: [-62, 130], manoD: [62, 130] }); if (cz < 0) { e.pieza(c, (h) => p.circulo(h, q.cabeza[0], q.cabeza[1], q.radio * 1.02), TEO.colorPelo); } gorro(c, q); }); c.restore();
    const k = p.rebota(p.rango(t, SALCHI - 0.25, SALCHI + 0.05)); if (k > 0) { const Y = y - 330, m = Math.cos(a + 0.7); c.save(); c.translate(p.mezcla(1500, 540, k), Y); c.rotate(0.05 * Math.sin(a)); c.fillStyle = "rgba(31,27,61,0.2)"; p.ovalo(c, 0, 60, 330, 60); c.fill(); e.objeto(c, (c) => { e.pieza(c, (h) => { h.beginPath(); h.moveTo(-250, -50); h.quadraticCurveTo(0, -20, 250, -50); h.arc(260, 14, 66, -1.7, 1.7); h.quadraticCurveTo(0, 112, -250, 80); h.arc(-260, 14, 66, 1.5, 4.7); h.closePath(); }, "#e0663f"); c.strokeStyle = "#a8401f"; c.lineWidth = 12; for (const X of [-150, 150]) { c.beginPath(); c.moveTo(X - 20, 20 + 40 * m); c.lineTo(X + 20, -4 + 40 * m); c.stroke(); } if (m > 0) { for (const q of [-1, 1]) { e.bola(c, q * 40, 20 - 30 * (1 - m), 26, "#fff", { grosor: 6 }); c.fillStyle = "#1f1b3d"; p.circulo(c, q * 40, 20 - 30 * (1 - m), 11); c.fill(); } } }); c.restore(); }
    polvo(c, 200, y + 90, 130, (t * 2.4) % 1, { dir: -1, color: "#ffffff" }); polvo(c, 880, y + 90, 130, (t * 2.4 + 0.5) % 1, { color: "#ffffff" });
  });
  nieve(c, t, 30);
}
