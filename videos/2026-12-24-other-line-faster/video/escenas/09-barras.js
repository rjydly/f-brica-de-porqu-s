// «People tend to think they waited 36 percent more than they did.» Dos barras; la de «lo que crees» se dispara y se lleva a Nora hacia arriba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, estallido, texto, tiembla } from "../comun.js";
const f = voz.frase(9);
export const empieza = "people@9", REAL = f.en("think"), CRECE = f.en("36"), SELLO = f.en("percent");
export function pinta(c, t) {
  const H = 420, a = p.rebota(p.rango(t, f.desde + 0.1, REAL)), b = p.recorrido([[REAL - 0.1, 0], [REAL + 0.35, 1], [CRECE - 0.05, 1], [CRECE + 0.35, 1.42], [CRECE + 0.5, 1.36]])(t), [dx, dy] = tiembla(t, SELLO, 0.3, 14), y0 = 1660;
  p.pantalla(c, { x: 540 + dx, y: 1010 + dy, zoom: p.recorrido([[f.desde, 1.08], [CRECE, 1.02], [f.hasta + 0.3, 1.1]])(t) }, () => {
    e.fondo(c, { rayos: t * 5 }); c.fillStyle = "#4d3fb8"; c.fillRect(-500, y0, 2100, 900);
    const bar = (x, h, col, s) => { if (h < 8) return; e.objeto(c, (c) => { e.caja(c, x - 150, y0 - h, 300, h + 40, 26, col); }); texto(c, x, y0 + 86, s, 64, { color: "#fff", contorno: "#1f1b3d" }); };
    bar(290, H * a, "#3aa0ff", "REAL"); if (b > 0) bar(760, H * b, "#ff5c5c", "YOUR HEAD");
    if (b > 1) { c.save(); c.setLineDash([26, 20]); c.strokeStyle = "#fff"; c.lineWidth = 8; c.beginPath(); c.moveTo(140, y0 - H); c.lineTo(960, y0 - H); c.stroke(); c.restore(); e.caja(c, 610, y0 - H * b, 300, H * (b - 1), 20, "#ffc93c"); }
    const sube = p.rango(t, CRECE, CRECE + 0.35) * (1 - p.rango(t, CRECE + 0.4, CRECE + 0.6)); e.objeto(c, (c) => p.persona(c, e, { x: 760, suelo: y0 - H * b + 8 - 90 * p.latido(t, CRECE + 0.45, 0.35), alto: 520, quien: NORA, pose: sube > 0 ? "cae" : t > CRECE ? "cabeza" : "piensa", cara: sube > 0 ? "grito" : t > CRECE ? "ahogo" : "duda", mira: -0.6, miraY: 0.4, t }));
    texto(c, 290, 980, "+36%", 190, { color: "#ffe05c", contorno: "#1f1b3d", k: p.rebota(p.rango(t, SELLO - 0.12, SELLO + 0.14)), ang: -0.1 + 0.03 * Math.sin(t * 9) }); 
  });
}
