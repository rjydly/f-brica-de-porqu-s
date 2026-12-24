// «So you get smart. Dinner’s at eight. You tell them seven.» A Lola se le enciende la bombilla; se cuelga de la aguja del reloj y la baja de las ocho a las siete.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, comedor, estallido, reloj, sombra, texto } from "../comun.js";
const f = voz.frase(10);
export const empieza = "so@10", IDEA = f.en("smart"), OCHO = f.en("eight"), SIETE = f.en("seven");
export function pinta(c, t) {
  if (t < f.en("dinner's") - 0.1) { const k = p.rebota(p.rango(t, IDEA - 0.05, IDEA + 0.2)); p.pantalla(c, { x: 540, y: 1000, zoom: p.entre(t, f.desde, IDEA + 0.3, 1.02, 1.18, p.suaviza) }, () => { comedor(c, t); e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: 1960 - 60 * p.latido(t, IDEA + 0.1, 0.3), alto: 1180, quien: LOLA, pose: t < IDEA ? "piensa" : "senala", cara: t < IDEA ? "duda" : "listo", mira: t < IDEA ? Math.sin(t * 6) : 0, miraY: t < IDEA ? -0.6 : 0, t })); if (k > 0) { for (let i = 0; i < 9; i++) { const a = -Math.PI + (i / 8) * Math.PI; c.strokeStyle = "#fff6b8"; c.lineWidth = 16; c.lineCap = "round"; const r0 = 120 + 14 * Math.sin(t * 20 + i); c.beginPath(); c.moveTo(800 + Math.cos(a) * r0, 700 + Math.sin(a) * r0); c.lineTo(800 + Math.cos(a) * (r0 + 60) * k, 700 + Math.sin(a) * (r0 + 60) * k); c.stroke(); } e.objeto(c, (c) => { c.save(); c.translate(800, 700); c.scale(k, k); e.bola(c, 0, 0, 84, "#ffe05c"); e.caja(c, -36, 74, 72, 56, 12, "metal"); c.restore(); }); } }); return; }
  const u = p.suaviza(p.rango(t, f.en("tell") - 0.15, SIETE)), h = 8 - u, a = (h / 12) * Math.PI * 2, R = 430, cx = 540, cy = 1130, L = R * 0.62, mx = cx + Math.sin(a) * L, my = cy - Math.cos(a) * L;
  p.pantalla(c, { x: 540, y: 1000, zoom: 1.02 + 0.05 * p.latido(t, SIETE + 0.05, 0.3) }, () => {
    e.fondo(c, { rayos: t * 5 }); e.objeto(c, (c) => { e.bola(c, cx, cy, R, "#ffffff", { grosor: 14 }); });
    for (let i = 1; i <= 12; i++) { const b = (i / 12) * Math.PI * 2, on = (i === 8 && t > OCHO && u < 0.5) || (i === 7 && u > 0.95); texto(c, cx + Math.sin(b) * R * 0.8, cy - Math.cos(b) * R * 0.8, String(i), on ? 128 : 82, { color: on ? "#ff3b4e" : "#1f1b3d", k: on ? 1 + 0.12 * Math.sin(t * 18) : 1 }); }
    c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 56], ["#3f8cff", 38]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(cx, cy); c.lineTo(mx, my); c.stroke(); } c.strokeStyle = e.color.contorno; c.lineWidth = 26; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, cy - R * 0.62); c.stroke(); e.bola(c, cx, cy, 34, "#ff3b4e");
    // Lola colgada de la aguja
    const bal = 0.22 * Math.sin(t * 6) * (0.4 + u); e.objeto(c, (c) => { c.save(); c.translate(mx - 10, my - 6); c.rotate(bal); p.persona(c, e, { x: 0, suelo: 520, alto: 500, quien: LOLA, pose: "arriba", cara: u > 0.95 ? "contento" : u > 0 ? "enfado" : "listo", mira: 0.6, t, manoI: [-40, 40], manoD: [40, 40] }); c.restore(); });
  });
  bocadillo(c, 720, 660, "Dinner at 7!", 90, { k: p.rebota(p.rango(t, SIETE, SIETE + 0.25)), mio: true, ang: -0.04 + 0.03 * Math.sin(t * 9) });
}
