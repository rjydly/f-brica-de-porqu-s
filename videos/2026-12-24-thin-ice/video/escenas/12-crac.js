// «Standing puts all of you on two small feet. Crack.» Visto desde debajo del hielo: dos suelas aprietan, las grietas corren y un pez las mira con horror.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { burbuja, estallido, grieta, pez, tiembla } from "../comun.js";
const f = voz.frase(11);
export const empieza = "standing@11", PIES = f.en("two"), CRAC = f.en("crack");
export function pinta(c, t) {
  const [dx, dy] = tiembla(t, CRAC, 0.4, 28), ap = p.rebota(p.rango(t, f.desde, f.desde + 0.25)), k = p.rango(t, f.desde + 0.2, CRAC), roto = p.rango(t, CRAC, CRAC + 0.14);
  p.pantalla(c, { x: 540 + dx, y: 1010 + dy, zoom: p.recorrido([[f.desde, 1], [PIES, 1.14], [CRAC, 1.2], [CRAC + 0.12, 1.06], [f.hasta + 0.4, 1.1]])(t) }, () => {
    const g = c.createRadialGradient(540, 1000, 60, 540, 1000, 1100); g.addColorStop(0, "#d8f1ff"); g.addColorStop(1, "#3a86d0"); c.fillStyle = g; c.fillRect(-400, -400, 1900, 2800); c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 26; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-300 + i * 260, 2300); c.lineTo(200 + i * 260, -300); c.stroke(); }
    c.save(); c.globalAlpha = 0.3; c.fillStyle = "#2b3a66"; p.ovalo(c, 540, 960, 330 * ap, 300 * ap); c.fill(); p.circulo(c, 540, 760, 150 * ap); c.fill(); c.restore();
    for (const q of [-1, 1]) { const s = 1 + 0.03 * Math.sin(t * 26); e.objeto(c, (c) => { c.save(); c.translate(540 + q * 135, 1010); c.rotate(q * 0.1); c.scale(ap * s, ap * s); e.pieza(c, (h) => { h.beginPath(); h.moveTo(-70, -190); h.bezierCurveTo(-90, -290, 90, -290, 76, -170); h.bezierCurveTo(70, -60, 40, -20, 56, 90); h.bezierCurveTo(66, 210, -66, 210, -56, 90); h.bezierCurveTo(-46, -20, -64, -80, -70, -190); h.closePath(); }, "#8a5a44"); c.strokeStyle = "#5d3a2b"; c.lineWidth = 15; c.lineCap = "round"; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-40, -210 + i * 44); c.lineTo(42, -210 + i * 44); c.stroke(); } for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-28, 70 + i * 40); c.lineTo(28, 70 + i * 40); c.stroke(); } c.restore(); }); }
    for (let i = 0; i < 12; i++) { const a = i * 0.5236 + 0.2, q = i % 2 ? 1 : -1; grieta(c, 540 + q * 135 + Math.cos(a) * 90, 1010 + Math.sin(a) * 190, 260 + 560 * roto, a, Math.max(0.16 + 0.5 * k * ((i * 0.37) % 1 + 0.3), roto), { semilla: 40 + i, w: 9 + 12 * roto, color: "#1f5a94" }); }
    estallido(c, 540, 1010, 420, p.rango(t, CRAC, CRAC + 0.22), "#ffffff"); const r = p.azar("bb"); for (let i = 0; i < 12; i++) burbuja(c, r.entre(0, 1080), 1900 - ((r() * 1500 + t * r.entre(90, 190)) % 1500), r.entre(8, 22));
    pez(c, p.mezcla(250, 210, k) - 500 * p.parte(p.rango(t, CRAC + 0.1, CRAC + 0.6)), 1430, 1.35, t, { dir: t > CRAC + 0.05 ? -1 : 1, cara: 1 });
  });
}
