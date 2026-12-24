// «Message three. Looking for parking. They don’t have a car.» Teo conduce dando vueltas y más vueltas; puf: el coche desaparece y está en la bañera, con un plato por volante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, ducha, mensaje, texto } from "../comun.js";
const f = voz.frase(8), g = voz.frase(9);
export const empieza = "message@8", VUELTAS = f.en("looking") - 0.1, PUF = g.en("don't");
export function pinta(c, t) {
  if (t < PUF) {
    c.fillStyle = "#6b7196"; c.fillRect(-500, -300, 2200, 2600); c.strokeStyle = "#fff"; c.lineWidth = 16; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-40 + i * 232, 560); c.lineTo(-40 + i * 232, 900); c.moveTo(-40 + i * 232, 1560); c.lineTo(-40 + i * 232, 1900); c.stroke(); }
    const color = ["#4cc9f0", "#63c132", "#a895ff", "#ffc93c", "#ff9ec4"]; const arriba = (x, y, ang, col, s = 1) => e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); for (const [a, b] of [[-70, -86], [-70, 70], [58, -86], [58, 70]]) e.caja(c, a - 14, b, 30, 50, 8, "#23233f", { plano: true, sinBorde: true }); e.caja(c, -80, -130, 160, 270, 48, col); e.caja(c, -58, -64, 116, 60, 20, "#bfe8ff", { plano: true, grosor: 6 }); e.caja(c, -54, 60, 108, 40, 14, "#bfe8ff", { plano: true, grosor: 6 }); c.restore(); });
    for (let i = 0; i < 5; i++) { arriba(76 + i * 232, 735, 0, color[i]); arriba(76 + i * 232, 1735, Math.PI, color[(i + 2) % 5]); }
    // la vuelta: un óvalo, cada vez más rápido
    const a = (t - f.desde) * 3.2 + 2.2 * Math.max(0, t - VUELTAS) ** 1.7, x = 540 + 360 * Math.cos(a), y = 1230 + 190 * Math.sin(a), dir = Math.atan2(190 * Math.cos(a), -360 * Math.sin(a));
    for (let i = 1; i < 14; i++) { const b = a - i * 0.09; c.save(); c.globalAlpha = 0.35 * (1 - i / 14); c.fillStyle = "#23233f"; p.circulo(c, 540 + 360 * Math.cos(b), 1230 + 190 * Math.sin(b), 24); c.fill(); c.restore(); }
    arriba(x, y, dir + Math.PI / 2, "#ff4d4d", 1.05); e.objeto(c, (c) => p.persona(c, e, { x, suelo: y + 90, alto: 260, quien: TEO, pose: "tiembla", cara: "enfado", mira: Math.sign(Math.cos(dir)), t }));
    texto(c, 540, 1240, "P?", 190, { color: "#fff", contorno: "#1f1b3d", ang: 0.12 * Math.sin(t * 6), k: p.rebota(p.rango(t, f.en("parking"), f.en("parking") + 0.25)) });
    mensaje(c, 3, p.rebota(p.rango(t, f.desde, f.desde + 0.25)) * (1 - p.rango(t, VUELTAS + 0.4, VUELTAS + 0.55)), { y: 620 });
  } else {
    p.pantalla(c, { x: 540, y: 1040, zoom: p.entre(t, PUF, g.hasta + 0.5, 1.16, 1.04, p.llega) }, () => {
      const gira = 0.5 * Math.sin(t * 5); ducha(c, t, { canta: false, movil: false, cara: t < g.en("car") ? "listo" : "feliz", mira: gira, vapor: 0.6, manoI: [380, 1240 + 40 * gira], manoD: [700, 1240 - 40 * gira] });
      e.objeto(c, (c) => { c.save(); c.translate(540, 1270); c.rotate(gira); e.bola(c, 0, 0, 186, "#ffffff"); e.bola(c, 0, 0, 128, "#e8eeff", { plano: true, grosor: 6 }); for (const s of [-1, 1]) e.pieza(c, (h) => p.corazon(h, s * 72, 0, 46), "#ff5c8a", { plano: true, sinBorde: true }); c.restore(); for (const [x, y] of [[372, 1250 + 80 * gira], [708, 1250 - 80 * gira]]) e.bola(c, x, y, 50, "#b97a50"); });
    });
    const u = p.rango(t, PUF, PUF + 0.35); if (u < 1) for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; c.save(); c.globalAlpha = 1 - u; c.fillStyle = "#fff"; p.circulo(c, 540 + Math.cos(a) * 620 * p.llega(u), 1100 + Math.sin(a) * 620 * p.llega(u), 210 * (1 - u * 0.6)); c.fill(); c.restore(); }
  }
}
