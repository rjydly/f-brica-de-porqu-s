// «Psychologists studying the matching hypothesis discovered that people» Una cinta de laboratorio: los seises se atraen y chocan en un abrazo; el diez pasa solo y todos se apartan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, SAMIR, TEO, corazones, letrero, sombra } from "../comun.js";
const f = voz.frase(5);
export const empieza = "psychologists@5", UNE = f.en("matching"), DIEZ = f.en("discovered");
const DOC = { ...p.GENTE.abuelo, ropa: "#ffffff", franja: null }, DOC2 = { ...p.GENTE.iris, ropa: "#ffffff", gafas: true };
export function pinta(c, t) {
  c.fillStyle = "#d9ecf7"; c.fillRect(-500, -300, 2100, 2500);
  c.fillStyle = "#c3def0"; for (let i = 0; i < 7; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) c.fillRect(i * 180 - 60, j * 180 - 60, 180, 180);
  // tubos y luces del laboratorio, con burbujas
  for (const [x, col, k] of [[120, "#4cc9f0", 1], [960, "#ff4d9e", 1.3]]) e.objeto(c, (c) => { e.caja(c, x - 70, 560, 140, 470, 60, "#f4fbff"); c.save(); p.rectRedondo(c, x - 70, 560, 140, 470, 60); c.clip(); c.fillStyle = p.alfa(col, 0.75); c.fillRect(x - 80, 690 + 14 * Math.sin(t * 3 * k), 160, 400); c.fillStyle = "rgba(255,255,255,0.8)"; for (let i = 0; i < 6; i++) { const u = (t * 0.8 * k + i / 6) % 1; p.circulo(c, x - 40 + ((i * 37) % 80), 1030 - u * 330, 8 + (i % 3) * 5); c.fill(); } c.restore(); });
  c.fillStyle = "#a9c4d8"; c.fillRect(-500, 1520, 2100, 900);
  const y = 1360, v = t - f.desde, corre = v * 330;
  // la gente que viaja en la cinta: dos seises que se buscan y un diez al que nadie se acerca
  const placa = (c, x, n, col, yy) => letrero(c, x, yy, n, 78, { fondo: col, color: "#fff" });
  const u = p.rango(t, UNE - 0.35, UNE + 0.1), cx = p.recorrido([[f.desde, 500], [DIEZ - 0.1, 470], [DIEZ + 0.5, -420]])(t), sep = p.mezcla(270, 112, p.parte(u)), choca = p.latido(t, UNE + 0.12, 0.3);
  if (cx > -400) for (const [s, q] of [[-1, SAMIR], [1, LOLA]]) { e.objeto(c, (c) => p.persona(c, e, { x: cx + s * sep, suelo: y - 40 * choca, alto: 700, quien: q, pose: u >= 1 ? "arriba" : u > 0 ? "corre" : "camina", cara: u >= 1 ? "contento" : "feliz", mira: -s, t })); placa(c, cx + s * (sep + 20), "6", "#21c063", 700 - 30 * choca); }
  if (t > UNE + 0.05 && cx > -300) corazones(c, cx, 900, t, { n: 8, ancho: 420, alto: 300, tam: 90, desde: UNE });
  const bx = p.recorrido([[DIEZ - 0.15, 1500], [DIEZ + 0.45, 560], [f.en("avoid"), 520]])(t);
  if (bx < 1400) { e.objeto(c, (c) => p.persona(c, e, { x: bx, suelo: y, alto: 760, quien: BRUNO, pose: "jarras", cara: "listo", mira: -1, t })); placa(c, bx, "10", "#ff3b4e", 650);
    for (const [k, q, d] of [[-1, TEO, 0], [1, IRIS, 0.08]]) { const a = p.rango(t, DIEZ + 0.35 + d, DIEZ + 0.75 + d); e.objeto(c, (c) => p.persona(c, e, { x: bx + k * (260 + 260 * p.llega(a)), suelo: y - 90 * Math.sin(Math.PI * a), alto: 620, quien: q, pose: a > 0 ? "cae" : "camina", cara: a > 0 ? "susto" : "normal", mira: a > 0 ? k : -1, t })); } }
  // la cinta
  e.objeto(c, (c) => { e.caja(c, -80, y - 6, 1240, 120, 56, "#3a3f58"); c.save(); p.rectRedondo(c, -80, y - 6, 1240, 120, 56); c.clip(); c.fillStyle = "#565c7d"; for (let i = -1; i < 14; i++) p.poligono(c, [[i * 100 - (corre % 100), y - 6], [i * 100 - (corre % 100) + 40, y - 6], [i * 100 - (corre % 100) + 20, y + 40], [i * 100 - (corre % 100) - 20, y + 40]]), c.fill(); c.restore(); for (let x = 20; x < 1100; x += 170) { e.bola(c, x, y + 74, 30, "metal", { grosor: 6 }); c.save(); c.translate(x, y + 74); c.rotate(-corre / 30); c.fillStyle = e.color.contorno; c.fillRect(-4, -22, 8, 44); c.restore(); } });
  // los psicólogos, delante, tomando notas a toda prisa
  for (const [x, q, m, k] of [[190, DOC, 1, 0], [900, DOC2, -1, 1.7]]) { const n = 12 * Math.sin(t * 24 + k); e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 2120, alto: 880, quien: q, pose: "quieto", cara: t > UNE && t < DIEZ ? "feliz" : t > DIEZ + 0.4 ? "susto" : "duda", mira: m, miraY: -0.4, t: t + k, manoD: [x + 90 + n, 1760], manoI: [x - 110, 1780] }); e.caja(c, x - 120, 1690, 220, 180, 14, "#c98a4b"); e.caja(c, x - 104, 1708, 188, 150, 6, "#ffffff", { plano: true, sinBorde: true }); c.strokeStyle = "#7b86ad"; c.lineWidth = 7; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - 90, 1732 + i * 30); c.lineTo(x - 90 + 150 * p.limita((t - f.desde) * 1.4 - i * 0.6), 1732 + i * 30); c.stroke(); } }); }
}
