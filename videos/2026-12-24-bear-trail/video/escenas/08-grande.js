// «Look big. Pick up small children. And keep your backpack on.» Nora abre la chaqueta como un murciélago; el peque sube a hombros y ruge; la mochila se abrocha con un clic y levanta el pulgar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, PEQUE, bosque, estallido, mochila, rayas, sombra, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "look@8", GRANDE = f.en("big"), NINO = f.en("small"), MOCHILA = f.en("backpack");
export function pinta(c, t) {
  const g = p.rebota(p.rango(t, GRANDE - 0.1, GRANDE + 0.15)), s = p.rebota(p.rango(t, NINO - 0.15, NINO + 0.3)), m = p.rebota(p.rango(t, MOCHILA - 0.05, MOCHILA + 0.15)), w = Math.sin(t * 9), S = 1880, al = 760, x = 540, ab = t > GRANDE - 0.1, hs = S - al * 0.5, D = 190 + 20 * w;
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1.2], [GRANDE, 1.04], [NINO, 1], [MOCHILA, 1.06], [f.hasta + 0.5, 1.12]])(t) }, () => {
    bosque(c, t); c.save(); c.translate(x, 1300); c.rotate(t * 0.5); c.fillStyle = "rgba(255,246,184,0.45)"; if (ab) for (let i = 0; i < 12; i++) { c.rotate(0.5236); p.poligono(c, [[0, 0], [110, -1300], [-110, -1300]]); c.fill(); } c.restore(); sombra(c, x, S + 6, 230); const mq = 1 + 0.25 * p.latido(t, MOCHILA + 0.05, 0.3); mochila(c, x, S - 10, al * 1.22 * mq);
    if (ab) e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (h) => { const X = x + q * D * 1.55 * g, Y = hs - 190 * g + 20 * w * q; h.beginPath(); h.moveTo(x + q * 50, hs - 30); h.lineTo(X, Y); h.quadraticCurveTo(X - q * 10, Y + 160, X - q * 30, Y + 300 + 20 * w); h.quadraticCurveTo(x + q * 190, hs + 160, x + q * 130, hs + 250 + 14 * w); h.quadraticCurveTo(x + q * 90, hs + 160, x + q * 40, hs + 200); h.closePath(); }, "#ff5c5c"); });
    const r = {}; e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x, suelo: S, alto: al, quien: NORA, pose: "quieto", cara: ab ? "enfado" : "listo", mira: 0, giro: 0.02 * w, t, ...(ab ? { manoI: [x - 195, hs - 90 * g - 10 * w], manoD: [x + 195, hs - 90 * g + 10 * w] } : {}) }))); if (t > NINO - 0.15) { const [a, b] = r.cabeza, R = r.radio, y0 = p.mezcla(S + 100, b - R * 0.55, s); e.objeto(c, (c) => p.persona(c, e, { x: a, suelo: y0 + 70 - 10 * Math.abs(w), alto: 430, quien: PEQUE, pose: "arriba", cara: t > NINO + 0.4 ? "grito" : "contento", giro: 0.06 * w, t })); }
    estallido(c, x, hs, 620, p.rango(t, GRANDE - 0.1, GRANDE + 0.1), "#ffffff"); if (t > MOCHILA) { texto(c, 830, 1360, "CLICK", 96, { color: "#ffd23c", contorno: "#1f1b3d", k: m, ang: 0.14 }); }
  });
}
